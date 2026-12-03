---
title: "Event-Driven System Design: Kafka, Flink, CQRS, and Replay"
description: "A practical guide to event-time stream processing, replayable projections, late data, and safe stateful telemetry pipelines."
pubDate: '2026-12-03'
---

An event-driven system is more than a collection of services publishing messages. Its reliability depends on clear event contracts, ordering boundaries, state recovery, and a deliberate policy for replaying old data.

This guide connects those concerns through a common design: Kafka as a durable event log, Flink as a stateful stream processor, and CQRS projections as read models that can be rebuilt without interrupting the live service.

## One stream or separate batch and speed paths?

Lambda architecture combines a batch pipeline for complete, accurate results with a separate speed pipeline for low-latency updates. The serving layer then merges their outputs. The drawback is operational: business rules often need to be implemented and maintained twice.

Kappa architecture uses an append-only event log as the source for both live processing and historical recomputation. A new consumer or processor version can read the retained events and build a replacement view. This simplifies the processing model, but it does not remove the need to plan for retention, replay duration, schema evolution, and a safe cutover.

Kafka ordering is per partition, not global. Choose a record key that matches the entity whose events must remain ordered, such as `deviceId` or `orderId`. That choice also determines how work is distributed and where hot partitions may arise.

## Event time, windows, and late records

Stream processors can group records by **processing time** (when the server handles them) or **event time** (when the event occurred). Use event time when the business question is about when something happened; use processing time for operational deadlines and latency measurements.

Windows make an unbounded stream queryable in bounded periods:

- **Tumbling windows** divide time into fixed, non-overlapping intervals.
- **Sliding windows** calculate overlapping intervals at a chosen step.
- **Session windows** group activity separated by less than an inactivity gap.

Because records can arrive late or out of order, event-time windows rely on **watermarks**: progress estimates that tell the processor when it can evaluate a window. A watermark is not proof that no earlier event will ever arrive. Pick an allowed-lateness policy based on the product requirement: emit corrections for a grace period, or route records that are too late to an auditable side output or dead-letter topic.

Idle input partitions also matter. If they hold back watermark progress, configure idleness handling and monitor watermark lag alongside consumer lag.

## Rebuild CQRS projections without taking them offline

Event sourcing stores state changes as an ordered event history. CQRS separates writes from read-optimized projections, so one event stream can support several query models.

When a projection needs a new shape or a bug fix, avoid rewriting the live table in place:

1. Create a versioned projection, such as `orders_view_v2`.
2. Start a new consumer group at the required historical offset and build the projection while v1 continues serving traffic.
3. Track replay progress and validate the new view against expected counts and business invariants.
4. Catch up to the live head, then switch reads to v2 and retire v1 after a rollback window.

The handoff between historical catch-up and live consumption must use durable offsets or another explicit boundary. Otherwise a record can be missed or applied twice during the transition.

Snapshots help when rebuilding one aggregate requires replaying a long history. Load the latest compatible snapshot and apply only later events; the remaining replay cost depends on how many events follow that snapshot, not a constant-time guarantee. Keep snapshots versioned and rebuildable from the event log.

## Recover state without repeating external side effects

Stateful stream jobs checkpoint both source positions and operator state. After a failure, a processor can restore a consistent checkpoint and resume from the corresponding input positions. RocksDB is one option for large keyed state, not a requirement for every Flink job.

Checkpointing alone does not make every external action exactly once. A replay may evaluate an alert or write again, so design sinks explicitly:

- Use idempotency keys or deterministic upserts for database writes.
- Separate historical recomputation from live notifications; do not page people simply because old data is replayed.
- Route malformed or exceptionally late events to a monitored recovery path rather than silently dropping them.
- Record enough metadata to distinguish normal processing, backfills, and corrected results.

## A useful production checklist

- Choose partition keys around the ordering and parallelism requirements.
- Use event time only where business semantics require it, and define lateness behavior.
- Build replacement projections beside the live version and validate before switching.
- Checkpoint state and offsets together, and test restore and replay procedures.
- Make outputs idempotent and suppress unintended side effects during backfills.

Replay is a powerful operational tool, but it is safe only when state, offsets, and downstream effects have explicit boundaries.

## Event payload design: notification, state transfer, or domain event?

An event's payload determines how much knowledge a consumer needs about the producer:

| Pattern | Example payload | Benefit | Cost |
| --- | --- | --- | --- |
| Event notification | `orderId`, `eventType`, timestamp | Small message; consumer fetches only what it needs | Consumer must call the source service, adding temporal coupling |
| Event-carried state transfer | Order ID, items, shipping address, total | Consumer can process autonomously without a callback | Larger messages and stronger schema-evolution requirements |
| Event sourcing | `ItemAdded`, `DiscountApplied`, `OrderPaid` | Auditable state transitions and time-travel reconstruction | Current state must be materialized by replay or snapshots |

Whichever pattern you choose, give events stable IDs, explicit schema versions, timestamps, and a key that matches the required ordering boundary. Do not put sensitive data into a broadly retained log without a retention and access-control plan.

Lambda and Kappa are also operational choices rather than guarantees. Lambda separates batch truth from a fast approximate path, then merges both results in a serving layer. Kappa keeps one processing implementation and replays retained events through it. Kappa works well when the log retention and replay capacity are sufficient; very large historical rebuilds may still need a separate batch environment.

## A Flink event-time window in practice

The following Java sketch uses a bounded-out-of-orderness watermark, a keyed five-minute tumbling window, a two-minute allowed-lateness interval, and a side output for records that arrive later. The source, aggregate function, and sinks are application-specific:

```java
WatermarkStrategy<TelemetryEvent> timestamps =
    WatermarkStrategy.<TelemetryEvent>forBoundedOutOfOrderness(Duration.ofSeconds(30))
        .withTimestampAssigner((event, previousTimestamp) -> event.eventTimestampMs())
        .withIdleness(Duration.ofMinutes(1));

OutputTag<TelemetryEvent> veryLate =
    new OutputTag<>("late-telemetry-dlq") {};

SingleOutputStreamOperator<DeviceMetricSummary> summaries =
    events.assignTimestampsAndWatermarks(timestamps)
        .keyBy(TelemetryEvent::deviceId)
        .window(TumblingEventTimeWindows.of(Time.minutes(5)))
        .allowedLateness(Time.minutes(2))
        .sideOutputLateData(veryLate)
        .aggregate(new CpuMetricsAggregateFunction());

summaries.sinkTo(primaryMetricsSink);
summaries.getSideOutput(veryLate).sinkTo(lateEventAuditSink);
```

The 30-second out-of-order bound and two-minute allowed lateness are examples, not defaults to copy blindly. Increasing either can improve completeness but retains more state and delays final results. Decide whether a correction should update an earlier aggregate, be emitted as a retraction, or be sent to a separate audit path.

## Rebuilding projections and hydrating aggregates

For a projection rebuild, run v1 and v2 side by side. Start v2 at the beginning of the required history, validate its results, then catch up to the live head before switching reads. The cutover must use a durable position so the handoff does not skip or duplicate records.

For an event-sourced aggregate, a snapshot bounds how much history must be replayed during a load:

```java
OrderAggregate load(String orderId) {
    Snapshot<OrderAggregate> snapshot = snapshots.latest(orderId).orElse(null);
    OrderAggregate order = snapshot == null
        ? OrderAggregate.empty(orderId)
        : snapshot.state();
    long version = snapshot == null ? 0 : snapshot.version();

    for (DomainEvent event : events.loadAfter(orderId, version)) {
        order.apply(event);
    }
    return order;
}
```

Persist snapshots at a chosen event-count or size boundary. Save the aggregate version with the snapshot, use optimistic concurrency when appending, and keep the event log as the source from which a snapshot can be rebuilt. A snapshot reduces replay work to the delta after that snapshot; it does not make aggregate loading literally O(1).

Snapshot writes should use the aggregate version for optimistic concurrency and should be made only after the event append succeeds:

```java
void appendAndMaybeSnapshot(OrderAggregate aggregate, List<DomainEvent> newEvents) {
    long expectedVersion = aggregate.version();
    eventStore.append(aggregate.id(), expectedVersion, newEvents);

    long newVersion = expectedVersion + newEvents.size();
    if (newVersion / SNAPSHOT_INTERVAL > expectedVersion / SNAPSHOT_INTERVAL) {
        snapshots.save(aggregate.id(), newVersion, aggregate.copy());
    }
}
```

In a real implementation, snapshot persistence and event append need an explicit failure policy. A failed snapshot can usually be regenerated from the event log; a failed event append must not advance the aggregate version.

## Replay-safe telemetry and anomaly scoring

A typical telemetry path is: device or edge producer → schema-validated Kafka topic keyed by `deviceId` → Flink event-time windows and keyed state → metrics store and alert topic. Checkpoints persist source offsets with operator state; a recovery then resumes from a consistent point.

For a rolling baseline, an exponentially weighted moving average (EWMA) gives recent observations more influence:

```text
newMean     = alpha * value + (1 - alpha) * oldMean
newVariance = (1 - alpha) * (oldVariance + alpha * (value - oldMean)^2)
zScore      = abs(value - oldMean) / max(oldStdDev, minimumStdDev)
```

The source example uses `alpha = 0.15`, a `zScore` threshold of `3.5`, a minimum of 20 baseline observations, and a standard-deviation floor of `0.5`. Those are illustrative tuning values, not universal anomaly thresholds. Initialize the baseline from the first observation, avoid division by zero for a flat signal, then update the baseline after evaluating the current value.

A deterministic alert key such as `(deviceId, eventTimestamp)` lets an alert store use an idempotent upsert. Keep external notifications on a distinct sink: a historical backfill may update the stored score without paging an on-call engineer. Prefer an explicit replay/backfill mode over guessing that a record is a replay only because its event timestamp is old; legitimate offline devices also send old events.

Checkpoint barriers align source offsets with state snapshots. A deployment can take a savepoint, start a replacement job from a chosen offset or savepoint, rebuild a new projection, and route output to idempotent sinks. Exactly-once state recovery does not guarantee exactly-once behavior from an arbitrary HTTP endpoint: external notifications still need deduplication or suppression.

## Choosing Flink active state

Flink's heap-backed state backend can be appropriate when total keyed state is modest and low access latency matters. RocksDB-backed state is useful when state is too large for the JVM heap or when incremental checkpointing reduces remote checkpoint I/O. It trades serialization and local disk access for a larger state capacity and less heap pressure; benchmark with realistic keys, windows, and checkpoint intervals.

| Consideration | Heap-backed state | RocksDB-backed state |
| --- | --- | --- |
| Storage | JVM heap | Native/off-heap cache plus local disk |
| Access | Lower per-access overhead for small state | Serialization and native calls add overhead |
| Capacity | Bounded by available heap | Can spill beyond heap, bounded by local disk |
| Checkpointing | Often snapshots more state each time | Can support incremental checkpoints |
| Main risk | GC pressure as state grows | Disk I/O, compaction, and local-disk capacity |

For either backend, checkpoint to durable remote storage, set a timeout and minimum pause, retain savepoints for planned upgrades, and test restore on the actual deployment platform. A checkpoint is useful only if it can be restored and the sinks tolerate the resulting replay.

An illustrative checkpoint policy might checkpoint every 30 seconds, require at least 10 seconds between checkpoints, and time out a checkpoint after two minutes. Configure a durable remote checkpoint and savepoint location, and retain externalized checkpoints on cancellation when the recovery plan requires them. Use the configuration options supported by your Flink release; state-backend property names and APIs can vary by version.
