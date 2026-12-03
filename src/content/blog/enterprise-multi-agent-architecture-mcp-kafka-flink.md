---
title: "Enterprise Multi-Agent Systems: MCP at the Edge, Events Between Agents"
description: "How to combine synchronous tool calls with an asynchronous Kafka and Flink backbone, while keeping workflows observable, recoverable, and governed."
pubDate: '2026-12-03'
---

Multi-agent systems often start with one agent calling tools and grow into several specialized agents that work in parallel. Keeping every interaction as a blocking request can couple services to one another's availability and latency. Making every interaction asynchronous, on the other hand, adds coordination and recovery work.

A practical design uses both: synchronous calls at the boundary where an agent needs a tool result, and durable events between independently running agents.

## Use synchronous calls for tools; events for collaboration

The Model Context Protocol (MCP) gives an agent a structured way to invoke a tool and receive a result. The call is logically synchronous: the workflow needs the result before it can continue that branch. Put timeouts, authentication, input validation, and authorization at this boundary. Treat tool output as untrusted input and validate it before using it.

For long-running work or parallel specialists, publish events to a broker instead of holding a request open. A workflow might sanitize an incoming vendor quote, then ask pricing, compliance, and inventory agents to work independently. Each result is published with the same workflow correlation ID; a coordinator joins the results and decides whether to continue, retry, or request human review.

The attached event-driven topology diagram illustrates four useful shapes:

![Four event-driven agent topologies: choreography, scatter-gather, event-sourced workflows, and a reactive sentinel](./raw/Gemini_Generated_Image_5afn185afn185afn.png)

- **Choreography:** agents subscribe and publish without a central controller. It is loosely coupled, but the end-to-end flow can be harder to discover.
- **Scatter-gather:** a coordinator dispatches parallel tasks and joins their replies. Define deadlines and behavior for missing or duplicate replies.
- **Event-sourced workflow:** store state transitions as events and checkpoint long-running workflows so they can resume or pause for approval.
- **Reactive sentinel:** monitor dead-letter traffic and operational signals out of band; diagnostics should not interfere with the primary business path.

These are composable patterns, not mutually exclusive architectures.

## Give every event enough context to be useful

Use a versioned, validated envelope with fields such as:

- `event_id` for deduplication
- `type` and `schema_version` for routing and compatibility
- `correlation_id` for the workflow and partition key
- `causation_id` for tracing which event triggered this one
- `tenant_id` for access-control and data-isolation decisions
- `deadline` or `expires_at` for bounded work
- a small payload, with large files stored separately and referenced by an authorized URI

Kafka guarantees order within a partition, not across the whole cluster. Keying related workflow events by correlation ID can preserve per-workflow order, but it can also create hot partitions if a few workflows dominate traffic.

## Make state changes and event publication reliable

A service that updates its database and then separately publishes an event can fail between those operations. The **transactional outbox** addresses this dual-write problem: write the business change and an outbox record in the same local transaction, then publish the outbox record through a relay or change-data-capture pipeline.

Consumers should be idempotent. Persist the processed `event_id` alongside the business update, or make the update itself an idempotent upsert. Kafka delivery settings alone do not guarantee exactly-once effects across Kafka, a database, and external APIs.

For a long-running workflow, persist state and status transitions rather than keeping a process or thread alive while waiting. A human approval can become a durable `approval.requested` event; the workflow resumes when an authorized `approval.granted` or `approval.rejected` event arrives.

## Keep safety outside model instructions

Prompts can guide an agent, but they are not an authorization boundary. Enforce tenant scope, role permissions, spending thresholds, tool allow-lists, and approval requirements in deterministic services around the model. Validate structured outputs before they can trigger business actions.

Keep tenant and workflow state isolated, pass small schema-validated handoffs between agents, and store large artifacts outside event payloads. For audit, record the inputs and tool results needed to explain a decision, with appropriate privacy and retention controls. Replaying a recorded workflow should not silently repeat live payments, notifications, or other irreversible effects.

## Choosing the right amount of coordination

Use direct synchronous tool calls when a single step needs an immediate result. Use event-driven collaboration when tasks are independent, long-running, or need durable retries. Add a stateful coordinator when the workflow must join results, enforce deadlines, or pause for approval.

Start with the simplest topology that meets the reliability requirement. Every additional queue, coordinator, and state store creates operational responsibilities: schema evolution, duplicate handling, observability, and recovery procedures.

## MCP transport and failure boundaries

MCP messages use JSON-RPC. The common transport choices have different deployment boundaries:

| Transport | How it works | Useful for |
| --- | --- | --- |
| `stdio` | The host starts a local server process and exchanges newline-delimited messages over stdin/stdout. Server logs belong on stderr so they do not corrupt the protocol stream. | Local tools, command-line agents, and isolated developer environments |
| Streamable HTTP | A remote server exposes an HTTP MCP endpoint. Calls use HTTP requests, and a response can use an event stream for progress. | Shared services, remote tools, and horizontally scaled deployments |

The local `stdio` transport exchanges newline-delimited JSON-RPC over stdin and stdout; logs must go to stderr. Streamable HTTP uses a single MCP endpoint with HTTP requests and can stream progress or multiple messages. An SSE progress stream is still part of one logically blocking tool call; it does not let the agent make its next dependent decision before the final result.

An event-streaming response does not make the agent's decision asynchronous: the caller still waits for the final tool result before taking the next dependent step. In a graph runtime that issues several calls in one superstep, dependent graph state should not advance until the calls have returned, failed, timed out, or been cancelled.

Treat every MCP boundary as a production API:

| Failure mode | What can go wrong | Mitigation |
| --- | --- | --- |
| Slow tool | Caller threads or connections remain occupied until gateway timeouts | Set per-tool deadlines; use asynchronous job submission and polling for long tasks |
| Oversized result | Raw search results consume context and increase latency and cost | Filter, paginate, summarize, or return an authorized artifact reference |
| Retried mutation | A graph recovery or network retry creates a duplicate order or email | Supply a deterministic idempotency key and make the downstream operation idempotent |
| Tool exception | An unhandled validation or network error aborts the whole workflow | Return a structured error the agent can reason about, while keeping authorization failures explicit |

For remote HTTP servers, validate the request origin, use authentication and authorization, and bind local-only servers to loopback. Keep timeouts and retry policies bounded; retries should not turn a slow tool into a traffic amplification loop.

Set a per-tool execution timeout. A Java service can use virtual threads or an asynchronous client to manage blocking work, but long jobs—often tasks that take several seconds or more—are usually clearer as `start_job` followed by `check_status`. Return a compact summary or pagination cursor instead of a large raw result. For mutations, derive an idempotency key from stable workflow data such as `(correlation_id, step_id, tool_call_id)`. Return tool/domain failures in a structured result (for example, `isError: true` with an actionable message) so the workflow can choose a safe retry or fallback.

## Kafka and Flink as the collaboration backbone

Kafka supplies durable, partitioned, replayable logs. Flink can keep keyed workflow state, register timers, and join multiple replies without requiring every agent service to implement its own distributed coordinator.

| Coordination need | Kafka role | Flink role |
| --- | --- | --- |
| Scatter-gather | Delivers tasks to independent consumer groups and stores replies | Buffers replies by `correlation_id`; emits a completion event when the expected set arrives |
| Straggler deadline | Retains delayed messages | Registers a timer and emits a timeout or partial-result event |
| Dynamic routing | Carries incoming work | Applies versioned or broadcast routing rules to select a specialized agent |
| Loop prevention | Records each handoff | Tracks hop count and stops workflows that exceed a configured limit |

Key related events by workflow ID when per-workflow causal ordering is required. The guarantee remains per partition, not global. For wall-clock service-level deadlines, use processing-time timers; for event-time windows and historical semantics, use event-time timers and watermarks. Replays need an explicit policy because a processing-time timer may fire according to the replay machine's current clock, not the event's original time.

### Example versioned event envelope

This is an application envelope inspired by common event-envelope conventions; the exact schema and field names should be validated by your schema registry:

```json
{
  "event_id": "9f8b2c1a-4e3d-4b8a-9c1e-7d2a1f0b8c3e",
  "type": "a2a.pricing.completed",
  "schema_version": 1,
  "correlation_id": "po-req-2026-00884",
  "causation_id": "4a1c9e2b-1122-4455-8899-aabbccddeeff",
  "tenant_id": "tenant-mfg-west",
  "sender_agent": "pricing-agent-v2",
  "target_capability": "quote-barrier-coordinator",
  "hop_count": 2,
  "deadline_epoch_ms": 1796284890000,
  "claim_check_uri": "s3://a2a-artifacts/po-req-2026-00884/quote.pdf",
  "payload": {
    "status": "VARIANCE_DETECTED",
    "quoted_total_inr": 485000,
    "contracted_total_inr": 420000,
    "variance_pct": 15.48
  }
}
```

Keep the broker message small: the claim-check URI should point to an object whose access is independently authorized. Validate tenant ownership when the artifact is retrieved; a URI in a message is not itself permission to read the object.

## Deterministic replay versus a counterfactual fork

LLMs, live tools, and changing external data are not reliably reproducible. Separate those observations from the deterministic workflow transitions:

| Mode | Model and tool calls | Purpose |
| --- | --- | --- |
| Audit or crash-recovery replay | Use recorded model outputs and tool results; do not call live systems again | Reconstruct the state reached by a prior execution |
| Counterfactual fork | Replay to a checkpoint, then deliberately run forward with a changed prompt, policy, or tool result | Test a change or investigate a different outcome without altering the original run |

Record model responses, tool call IDs, tool results, step IDs, schema versions, and the checkpoint identity needed for the audit. Protect these logs: they may contain sensitive input or personal data. A deterministic reducer can replay recorded facts; that does not make a new live LLM call deterministic.

Keep agent workers stateless between invocations where practical: hydrate the workflow state, perform one bounded action, commit the result, and yield compute. Persisting state outside the worker allows a pod to restart or scale without depending on its in-memory session.

## Purchase-order workflow, end to end

The vendor quote example ties the transports together:

1. **Ingress:** Publish `quote.received` keyed by correlation ID. Validate the document, remove or quarantine suspicious instructions, and mask sensitive bank or tax identifiers before publishing a sanitized event.
2. **Parallel work:** Pricing, compliance, and inventory agents consume `quote.sanitized`. Each makes only the synchronous MCP calls it needs—for example, contract lookup, vendor blacklist lookup, or stock availability—and publishes a structured result using an outbox.
3. **Join:** A Flink keyed operator stores `price.checked`, `risk.checked`, and `stock.checked` results. A deadline timer defines what happens if one branch is late; duplicate replies are deduplicated by event ID.
4. **Policy decision:** Deterministic rules reject prohibited vendors, compare contract and quote values, and decide whether the workflow can continue or must pause for approval. Example thresholds such as a 2% variance or a fixed currency amount are business policy, not universal constants.
5. **Execution:** Only a validated, authorized decision can call `erp.create_purchase_order`. Use a stable idempotency key so recovery cannot create the order twice.
6. **Human approval:** Publish an approval request and persist the waiting state. Release worker capacity while waiting, then resume only when an authenticated decision arrives.

The business flow between agents is asynchronous Kafka messaging. The tool calls from an agent to its immediate backend, and the final ERP mutation, are synchronous MCP edges. Keeping those roles distinct makes the diagram and failure behavior easier to reason about.

## Architecture trade-offs and review questions

| Dimension | Synchronous MCP edge | Kafka/Flink A2A |
| --- | --- | --- |
| Strength | Simple request-response and immediate tool context | Burst buffering, durable retries, parallel fan-out, and long waits without holding a worker |
| Cost | Temporal coupling; slow tools can exhaust caller resources | More infrastructure: broker, processor, schemas, outbox, and monitoring |
| Recovery | Bounded retries and idempotency keys | Offset replay, state checkpoints, timers, and dead-letter handling |
| State | In-turn workflow state | Durable cross-agent state and event history |
| Good fit | A short lookup needed for the next decision | Long-running, cross-team, or parallel work that needs durable coordination |

Use these questions in a design review:

1. **Why key events by correlation ID?** It preserves per-workflow ordering within a partition and lets a keyed operator keep the join state locally.
2. **How can an audit replay be deterministic?** Replay the recorded LLM and tool outputs through deterministic state transitions instead of calling the live systems again.
3. **Why put tenant filters and spend limits outside the prompt?** A prompt is not an enforcement mechanism; authorization, tenancy, and quantitative limits belong in deterministic policy code.
4. **What does at-least-once delivery imply?** Consumers must tolerate duplicates. An outbox and idempotent state transition make retries safe; they do not create a distributed transaction across arbitrary external systems.
