---
title: "Kafka in Production: Ten Patterns for Reliable Event Processing"
description: "A practical tour of Kafka partitions, rebalances, offsets, replication, delivery semantics, outboxes, dead letters, and schema evolution."
pubDate: '2026-12-03'
---

Kafka gives applications a durable, partitioned event log. Reliability still depends on how producers choose keys, consumers commit progress, and services handle retries and schema changes. These ten patterns are useful starting points for production design.

## 1. Choose partition keys for ordering

Kafka preserves order within a partition, not across a topic. Key related records by the entity that needs ordered processing, such as an order ID. More partitions can increase parallelism, but changing partition counts or using a hot key can affect distribution and ordering assumptions.

With a stable key, the producer's partitioner routes records for that key to the same partition, preserving their order there. Unkeyed records may use sticky batching so a producer fills a batch on one partition before switching. A custom partitioner can encode routing needs such as tenant placement, but a custom rule must not accidentally break ordering for keys that depend on it.

## 2. Expect consumer-group rebalances

When consumers join, leave, or fail, partitions are reassigned. Rebalances temporarily affect processing, and the strategy determines how much work is paused or moved. Use cooperative assignment where supported and appropriate, keep poll intervals and processing time aligned, and monitor rebalance frequency.

An eager rebalance revokes assignments broadly before giving partitions back, which can create a stop-the-world pause for the group. Cooperative sticky assignment moves only the partitions that need to change, so unaffected consumers can continue. It reduces disruption but does not eliminate the need to finish or safely abandon work during a revoke. Ensure processing does not exceed the consumer's poll and session limits, and handle partition revocation and assignment callbacks.

## 3. Commit offsets after durable work

If a consumer commits before its database update succeeds, a crash can skip that record on restart. If it commits afterward, a crash between the update and the commit can cause the record to be processed again. Commit only after work succeeds, and make downstream effects idempotent or coordinate the state and offset transaction where the platform supports it.

Automatic periodic commits can advance the stored position while work is still in flight. A manual-commit flow is easier to reason about:

```text
poll records
process record and durably commit its effect
commit the next offset only after the effect succeeds
```

In a batch, commit only the highest contiguous offset whose prior records all completed. Committing past a failed lower offset can lose that record; committing too early can replay work. Kafka consumer offsets are stored in the internal `__consumer_offsets` topic.

## 4. Configure replication with the failure model in mind

Producer acknowledgements, in-sync replica settings, replication factor, and leader-election policy work together. `acks=all` waits for the current in-sync replicas, but the minimum in-sync replica setting determines when writes are rejected rather than accepted with too few replicas. Validate the settings against the durability and availability trade-off you actually need.

For example, a topic with replication factor three and `min.insync.replicas=2`, paired with `acks=all`, can reject writes when fewer than two replicas are in sync rather than silently accepting a less-replicated write. Monitor replica lag and ISR membership. The right settings depend on the tolerated write outage and the risk of losing acknowledged records; no single setting guarantees durability under every broker, disk, and operator failure.

## 5. Treat delivery semantics as an end-to-end property

At-most-once processing may lose records; at-least-once processing may repeat them. Kafka transactions can provide exactly-once processing for supported Kafka read-process-write flows, but they do not automatically include an external database, payment API, or email service. Use idempotency and coordinated persistence at those boundaries.

In at-most-once processing, advancing the offset before work can prevent duplicates but risks losing work after a crash. In at-least-once processing, committing after work avoids that skip but permits re-delivery if the process crashes before the commit. For Kafka-to-Kafka flows, idempotent producers and transactions can atomically publish output records and consumed offsets when configured and used correctly. The application still needs an end-to-end strategy for external side effects.

## 6. Consider zero-copy only when it matters

Kafka can use operating-system mechanisms such as `sendfile` to reduce copying when serving log data. This can improve throughput, but it is an implementation optimization—not a substitute for correct batching, sizing, or measurement. Profile the real workload before tuning for it.

In a conventional path, data may be copied from disk into the kernel page cache, into application memory, then into a socket buffer before reaching the network interface. A zero-copy path can let the operating system transfer data from its page cache toward the network interface without an extra copy into JVM user space. Kafka's exact path depends on the platform and feature in use; treat the diagram's “number of copies” as an explanatory model, then benchmark the actual deployment.

## 7. Use an outbox for database-to-Kafka events

Writing a database row and publishing a Kafka event are two separate operations unless explicitly coordinated. The transactional outbox stores the business update and event record in one local database transaction; a relay or change-data-capture process publishes the event later.

For example, update an `orders` row and insert an `outbox_events` row in the same ACID transaction. A Debezium connector or polling relay reads the database log/table and publishes the event. The relay can publish more than once, so consumers still need deduplication. The outbox removes the database-versus-broker dual-write gap without requiring a distributed transaction between them.

## 8. Make consumers idempotent

Attach a stable event ID. Record processed IDs with the business update, or use an idempotent upsert keyed by the event's business identity. This turns redelivery into a safe no-op rather than a duplicate charge or state transition.

Keep the deduplication record and the business update in the same local transaction. Otherwise a crash can record the event as processed without applying the state change, or apply the change without recording the ID. A common pattern is a `processed_events` table whose primary key is `event_id`; an insert conflict means the delivery has already been handled.

## 9. Route poison messages to a dead-letter flow

After bounded retries, a message that cannot be processed should not block healthy records indefinitely. Send it to a dead-letter topic with the original payload, source topic and partition, offset, failure reason, and trace context. Alert on DLQ growth and define a reviewed replay procedure.

Use bounded retries with backoff for transient failures; a malformed “poison pill” is unlikely to become valid by retrying forever. Preserve the source offset and error reason so an operator can inspect, correct, and replay the record deliberately. Avoid moving a failed record aside without tracking its relationship to the original partition progress.

## 10. Evolve schemas compatibly

Use a schema registry or equivalent validation to control changes. Prefer additive changes with safe defaults, and verify compatibility against the producers and consumers that will coexist during rollout. A schema being syntactically valid does not guarantee that older consumers interpret it correctly.

**Backward compatibility** generally means a new consumer can read older data; **forward compatibility** means an older consumer can read data from a newer producer; **full compatibility** aims to support both directions. The registry's exact rules depend on the schema format and compatibility mode. For an additive field, consumers should tolerate absence and producers should supply a safe default where the format requires one.

Plan deployment order around the chosen compatibility direction. For example, when a new consumer needs a new field, deploy consumers that tolerate both versions before producers begin sending the field. Keep old schema versions available for retained records and replay.

## Put the guarantees together

Partitioning defines ordering; replication protects stored records; offsets track consumer progress; idempotency handles repeat work; and schema rules keep independent deployments interoperable. Test failure paths—crashes between commit steps, rebalance during processing, unavailable dependencies, and DLQ replay—rather than relying only on a successful happy-path demo.
