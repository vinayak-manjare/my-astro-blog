---
title: "Distributed Caching, Resilience Patterns, and Sagas"
description: "A practical guide to cache placement and failure modes, dependency isolation, backpressure, and compensating distributed workflows."
pubDate: '2026-12-03'
---

Distributed systems fail in ordinary ways: a cache node disappears, a dependency slows down, a queue grows faster than it drains, or one step in a multi-service transaction fails after earlier steps have committed. Good architecture limits the blast radius and makes recovery explicit.

## Distribute cache keys without reshuffling everything

With modulo hashing (`hash(key) % nodeCount`), adding a cache node changes the destination for most keys. Consistent hashing places nodes and keys on a ring so that adding or removing a node typically remaps only a portion of the keyspace. Virtual nodes improve balance when the physical cluster is small or uneven.

Choose a cache pattern based on the consistency and write requirements:

- **Cache-aside:** the application reads the cache, loads on a miss, and writes the result back. It is flexible, but the application must handle invalidation and concurrent misses.
- **Write-through:** update the cache as part of the write path to reduce stale reads, at the cost of coupling writes to the cache.
- **Write-behind:** buffer cache writes and persist them later; this can reduce write latency but raises durability and recovery concerns.

TTL limits how long stale entries remain, but it is not a substitute for a clear invalidation policy. For eviction, LRU favors recently used entries while LFU favors frequently used entries; neither is universally best.

## Prevent common cache failure modes

- A **stampede** occurs when many requests reload the same expired hot key. Use request coalescing, a short lock, or early refresh with jitter.
- **Cache penetration** happens when repeated lookups for nonexistent keys go to the database. A short-lived negative entry or a Bloom filter can reduce repeated misses.
- An **avalanche** occurs when many keys expire together. Add randomized TTL jitter and avoid synchronized mass refreshes.

Monitor hit rate, latency, evictions, memory pressure, and backend load together. A high hit rate can still hide a slow or overloaded cache.

## Isolate slow dependencies

A **circuit breaker** stops calls to a dependency that is consistently failing or too slow. It typically moves from closed, to open, then to a limited half-open probe state. It protects callers from waiting through repeated timeouts; it does not repair the downstream service.

A **bulkhead** reserves bounded concurrency for each dependency so one stalled integration cannot consume every worker. Choose a thread-pool bulkhead for work that needs its own execution capacity, or a semaphore when limiting concurrent calls on the existing execution path is sufficient.

A **rate limiter** controls how quickly work enters a system. **Backpressure** communicates that downstream capacity is constrained, so upstream producers slow down or queues remain bounded. Use both where needed; an unbounded queue only postpones overload until memory is exhausted.

## Use sagas for multi-service business transactions

When each service owns its database, a distributed two-phase commit can be a poor fit. A saga breaks a business workflow into local transactions and defines a compensating action for steps that may need to be undone.

For an order workflow, the orchestrator might reserve inventory, request payment, then confirm the order. If payment fails, it asks inventory to release the reservation. Compensation is a new business action, not a magical rollback: a refund may not erase the original charge, and a released reservation may no longer be available.

An orchestrated saga makes the sequence and recovery decisions explicit in one workflow component. Choreography lets services react to events without a central coordinator, but can make the complete process harder to inspect as the number of steps grows.

For either style:

1. Give each workflow a durable ID and persist its current state.
2. Make commands and consumers idempotent so retries do not duplicate effects.
3. Use an outbox or equivalent reliable publication mechanism for state changes and events.
4. Define timeouts, retry limits, compensation, and a manual recovery path.

Caching improves performance; resilience patterns contain failure; sagas coordinate recovery. They solve different problems, so combine them deliberately rather than treating one as a substitute for another.

## Cache topology, products, and read/write choices

Consistent hashing places physical nodes and virtual nodes on a hash ring. A key is assigned to the next node clockwise. Adding or removing one node then moves a subset of keys instead of remapping nearly the entire cache as modulo hashing does. Virtual nodes improve balance when there are few physical servers, but they do not prevent a hot key from overloading one shard.

A common high-availability layout pairs each shard's primary with one or more replicas. Replication improves availability after a node failure, but asynchronous replicas can be behind the primary. Clients need a failover policy and a clear answer about whether stale reads are acceptable.

Redis or Valkey provide rich data structures, scripting, and clustering; Redis Cluster distributes keys across 16,384 hash slots. Memcached is a lightweight multi-threaded key/value cache. Hazelcast and Apache Ignite can provide JVM-oriented data-grid and partition-local-compute models. Choose based on data model, operational fit, consistency needs, and measured workload—not product labels alone.

| Strategy | Read path | Write path | Useful when |
| --- | --- | --- | --- |
| Cache-aside | Application checks cache; on miss it loads the database and fills the cache | Application updates the source and invalidates or refreshes the cache | Only requested data should be cached; application can own invalidation |
| Read-through | Application reads through the cache provider | Provider or application maintains cache state | A shared cache loader can centralize data loading |
| Write-through | Reads come from cache | Cache synchronously writes through to the source before acknowledging | A read immediately after a write must see the latest value |
| Write-behind | Reads come from cache | Cache acknowledges first and flushes writes later or in batches | Very high write throughput is worth extra durability and recovery complexity |

Write-through does not make two independent systems an atomic transaction automatically. Write-behind can lose acknowledged data if the cache fails before its buffered writes become durable. Define the source of truth and failure behavior before selecting either.

## Eviction and cache breakdowns

- **LRU** evicts entries that have gone unused longest; it is a useful recency policy for many workloads.
- **LFU** uses access frequency to preserve repeatedly used entries during scans; practical implementations often approximate counts.
- **TTL** limits how long an entry can remain, even if an invalidation event is missed. Expiration can still make many hot keys miss together.
- **Stampede / thundering herd:** many requests reload the same expired hot key. Coalesce concurrent misses, use a short-lived distributed lock, or refresh before expiry with jitter.
- **Penetration:** repeated requests for absent keys bypass the cache. Cache negative results briefly or use a Bloom filter where its false-positive trade-off is acceptable.
- **Avalanche:** many keys share the same expiry time. Add randomized TTL jitter and avoid synchronized bulk refreshes.

## Circuit breakers, bulkheads, and rate limits

A circuit breaker watches recent calls and has three usual states: **closed** allows calls and records outcomes; **open** fails fast or uses a fallback; **half-open** permits a limited number of probes to check recovery. Thresholds should be based on the dependency's latency and error budget. For example, a payment integration might use a count-based window, open after a configured failure or slow-call percentage, wait briefly, and then allow a few trial calls. Those values are per-service tuning, not defaults.

A bulkhead bounds the resources one dependency can consume:

- A **thread-pool bulkhead** gives a dependency its own worker pool and bounded queue. If the payment provider hangs, the payment pool saturates without consuming every web request thread.
- A **semaphore bulkhead** limits concurrent calls with a counter on the current execution path. It can suit non-blocking clients and fast operations where a separate pool would add overhead.

If using Resilience4j decorators, verify their actual nesting. A local bulkhead rejection should not be misclassified as a remote service failure and count toward opening the downstream circuit breaker.

Rate-limiting algorithms trade precision and memory for burst behavior:

| Algorithm | State | Boundary behavior | Example fit |
| --- | --- | --- | --- |
| Token bucket | Token count and last-refill time | Allows bursts up to bucket capacity, then enforces the refill rate | Per-tenant APIs that allow short bursts |
| Sliding-window log | Timestamp for each request in the window | Accurate rolling limit, but state grows with request volume | Strict, low-volume actions such as OTP attempts |
| Sliding-window counter | Current and previous bucket counts | Estimates a rolling window with small bounded approximation | High-throughput distributed limits |

Return an explicit rate-limit response such as HTTP 429 when the caller can retry later; pair it with a useful retry policy rather than encouraging immediate retries.

## Backpressure is not another rate limiter

A rate limiter controls admission at an entry point. Backpressure communicates that downstream capacity is constrained so work does not accumulate without bound:

- Pull only as many Kafka records or reactive elements as the worker pool can process.
- Use bounded queues with explicit rejection, caller-runs, or retry behavior; unbounded queues can turn overload into heap exhaustion.
- Honor transport flow-control windows where available, such as HTTP/2 or gRPC.
- Monitor queue depth and age, not just request rate.

The right response depends on the work: reject, slow the producer, defer durable work to a queue, or shed low-priority traffic.

## Sagas: choreography versus orchestration

A saga replaces one long distributed transaction with a sequence of local transactions and compensating actions. If `T1` reserves stock and `T2` charges a card, a failure at `T2` can trigger `C1`, a release-stock command. Compensation is a new transaction with its own failure cases; it cannot erase history or guarantee the original resource is still available.

| Choice | Control flow | Strength | Risk |
| --- | --- | --- | --- |
| Choreography | Services publish domain events and react to them | No central coordinator; participants can remain loosely coupled | State and branches are distributed, making traces, timeouts, and cyclic flows harder to manage |
| Orchestration | A state machine sends commands and processes replies | Explicit sequence, durable status, timeout handling, and ordered compensation | Coordinator becomes an important component that needs its own availability and recovery plan |

In either design, use semantic states such as `PENDING`, processed-event IDs, idempotent commands, and a transactional outbox. Define timeout, retry, and manual-recovery behavior for every step.

## Procurement payment example

An orchestrated order flow can reserve stock before calling a payment provider. If stock cannot be reserved, the saga stops. If payment succeeds, the saga completes. If payment fails or times out, the orchestrator asks inventory to release the reservation.

Keep the payment call behind both a bulkhead and a circuit breaker. Pass the saga ID as the payment provider's idempotency key. A fallback should represent an explicit unavailable/failed result; it must not pretend that a charge succeeded.

Illustrative Resilience4j settings:

```properties
resilience4j.thread-pool-bulkhead.instances.paymentGateway.core-thread-pool-size=8
resilience4j.thread-pool-bulkhead.instances.paymentGateway.max-thread-pool-size=16
resilience4j.thread-pool-bulkhead.instances.paymentGateway.queue-capacity=32

resilience4j.circuitbreaker.instances.paymentGateway.sliding-window-type=COUNT_BASED
resilience4j.circuitbreaker.instances.paymentGateway.sliding-window-size=20
resilience4j.circuitbreaker.instances.paymentGateway.minimum-number-of-calls=10
resilience4j.circuitbreaker.instances.paymentGateway.failure-rate-threshold=50
resilience4j.circuitbreaker.instances.paymentGateway.slow-call-rate-threshold=50
resilience4j.circuitbreaker.instances.paymentGateway.slow-call-duration-threshold=2s
resilience4j.circuitbreaker.instances.paymentGateway.wait-duration-in-open-state=15s
resilience4j.circuitbreaker.instances.paymentGateway.permitted-number-of-calls-in-half-open-state=3
```

The exact settings and aspect order depend on the Resilience4j integration and the workload. Validate that the pool has a bounded queue and that timeout values fit the end-to-end request deadline.

An idempotent consumer should coordinate deduplication with its own database change:

```java
@KafkaListener(topics = "payment.commands", groupId = "payment-service")
@Transactional
public void handle(ProcessPaymentCommand command) {
    if (processedEvents.existsById(command.eventId())) {
        return;
    }

    GatewayResult result = paymentGateway.charge(
        command.sagaId(),
        command.amount(),
        command.sagaId()
    );
    processedEvents.save(new ProcessedEvent(command.eventId()));
    outbox.save(PaymentReply.from(command, result));
}
```

The outbox makes the consumer's local state and outgoing reply atomic. A relay or change-data-capture process publishes the reply afterward. Avoid directly assuming that a database transaction also covers a Kafka send.

For the orchestrator, persist each transition before issuing the next command:

```text
start:       create saga -> persist PENDING -> outbox ReserveInventory
inventory OK: persist AWAITING_PAYMENT -> outbox ProcessPayment
payment OK:   persist COMPLETED
payment fail: persist COMPENSATING_INVENTORY -> outbox ReleaseInventory
release OK:   persist COMPENSATED
```

This makes the workflow inspectable after a crash. A production implementation should also handle duplicate replies, payment timeouts with uncertain provider outcomes, failed compensation, and a manual operator queue.
