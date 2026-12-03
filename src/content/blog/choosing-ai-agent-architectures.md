---
title: "Choosing an AI Agent Architecture for Production"
description: "Compare tool loops, plan-and-execute workflows, supervisor-worker teams, and checkpointed state graphs by latency, recovery, and operational complexity."
pubDate: '2026-12-03'
---

There is no single best architecture for every AI agent. A short interactive task and a multi-hour workflow that needs human approval have different requirements for latency, state, recovery, and auditability.

Choose the pattern by the cost of failure and the shape of the work—not by how many agents a diagram can fit.

## Four patterns and their trade-offs

### Tool loop

A single agent alternates between choosing an action, calling a tool, observing its result, and deciding what to do next. This is a good starting point for exploratory tasks where the next step depends on the previous result.

The loop is simple to build, but each tool round trip adds latency. Add explicit timeouts, step limits, and error handling; do not assume the loop will recover correctly from a failed tool call.

### Plan and execute

A planner creates a structured task list or dependency graph. Independent tasks run in parallel, and a synthesis step combines their results.

This can reduce latency when the work is predictable and parallelizable. It is less adaptable when results change the plan, so define how an executor reports failure and when the planner is allowed to revise the plan.

### Supervisor and workers

A supervisor delegates bounded tasks to workers with specialized tools or context. Workers return structured results for the supervisor to combine.

This helps when a single agent has too many unrelated capabilities or when domains need distinct permissions. It adds handoffs, token use, and orchestration latency. Keep worker contracts narrow and validate their outputs instead of relying on free-form messages.

### Stateful graph with checkpoints

A graph represents the workflow as nodes and conditional transitions over explicit state. Parallel branches can run in a superstep and merge through defined reducers. Checkpoints make it possible to resume after a failure or pause for a human decision.

This is useful for long-running, high-impact work where recovery and audit matter. It has higher design and operational cost: state schemas, checkpoint retention, migrations, and replay behavior must all be maintained.

## A simple selection guide

| Requirement | Good starting point |
| --- | --- |
| Small, exploratory task with a few tools | Tool loop |
| Predictable independent research or processing | Plan and execute |
| Many tools across distinct domains | Supervisor and workers |
| Long-running workflow, costly failure, or approval gate | Stateful graph with checkpoints |

These patterns can be composed. A graph may begin with a planner, dispatch workers in parallel, then wait at a durable approval checkpoint.

## Make recovery part of the design

Persist workflow state at meaningful boundaries. Record tool-call identifiers, validated tool results, model and prompt versions, and the decision inputs needed for an audit—subject to privacy and retention requirements.

Checkpoints let a workflow resume without rerunning every earlier step. They do not make a repeated external action safe by themselves. Put irreversible actions behind deterministic authorization checks and use idempotency keys when calling downstream systems.

When parallel branches update shared state, define how results are merged. A list append, last-write-wins update, and numeric aggregation have different semantics; implicit merging can create lost updates or nondeterministic outcomes.

For a human-in-the-loop step, persist the pending decision and release compute while waiting. Resume only after an authenticated approval or rejection arrives, and validate that the workflow has not expired or changed in the meantime.

## Build up gradually

Start with the smallest pattern that meets the product need. Add parallel execution when latency justifies it, delegation when tools or permissions need separation, and durable graph state when failures are expensive. This keeps early prototypes simple without leaving production recovery as an afterthought.

## The patterns in more detail

### Tool loop: ReAct-style interaction

The loop is **decide → act → observe → continue**. The agent calls a tool with structured arguments, receives its result, and uses that result to choose its next action. Log the action, arguments, result, duration, and call ID for audit and debugging; do not treat a model's private reasoning text as a reliable or necessary audit record.

This pattern is fast to prototype and handles open-ended exploration. Its main costs are sequential latency and weak recovery unless the application explicitly records state, bounds the number of steps, retries transient failures, and defines a safe stop condition.

### Plan then execute

The planner turns a goal into a task list or dependency graph. Independent tasks run concurrently; dependent tasks wait for their prerequisites; a final step combines validated outputs. A heavier model can plan while smaller, cheaper workers perform bounded subtasks, reducing cost when the plan is stable.

The trade-off is rigidity. If a branch fails or returns evidence that changes the plan, the system needs an explicit replanning rule. Persist the plan, task IDs, dependencies, and results so a restart does not silently launch duplicate work.

### Supervisor and workers

A supervisor routes bounded tasks to workers such as a researcher, writer, or coder, then validates and synthesizes their reports. Each worker should receive only the context and tools required for its task. This reduces tool-selection confusion and keeps permissions narrow, but every handoff adds latency, orchestration logic, and token cost.

Use typed result contracts rather than passing long free-form transcripts. Let the supervisor own the workflow state and make worker retries, timeouts, and partial completion explicit.

### Stateful graph, checkpoints, and human approval

A state graph represents tasks as nodes and transitions as edges. Conditional edges select the next step; fan-out launches independent branches; reducers combine their updates. In a Bulk Synchronous Parallel (BSP) model, work proceeds in supersteps: parallel tasks produce updates, a barrier waits for the active work in that superstep, reducers merge results, and the graph advances.

Checkpointing saves workflow state at node boundaries. If a later node fails, resume from the last compatible checkpoint instead of repeating all previous model and tool calls. A checkpoint can also be an approval boundary: persist a pending action, release compute, and wait for an authenticated human decision before continuing.

When several branches update shared state, define reducers for every shared field. For example, appending independent findings to a list differs from overwriting a single status field. Explicit reducers prevent race-dependent lost updates.

## Compare by production constraint

The most useful decision axes are latency budget, recovery cost, observability needs, and tolerance for implementation complexity:

| Pattern | Latency profile | Recovery and observability | Complexity |
| --- | --- | --- | --- |
| Tool loop | Sequential tool round trips | Requires explicit logging and retry state | Lowest |
| Plan and execute | Can be fast for independent parallel steps | Task-level status is visible; replanning must be designed | Moderate |
| Supervisor and workers | Handoffs add latency | Clear specialist boundaries; failures span multiple agents | Moderate to high |
| Stateful graph / BSP | Coordination barriers add overhead | Checkpoints, branch state, and resume points are explicit | Highest |

This is a spectrum, not a strict ranking. A graph may be slower to set up and run than a small tool loop while dramatically reducing recovery cost for a long financial workflow.

## A four-question architecture selector

1. **Is the task exploratory and simple?** Start with a tool loop.
2. **Is it predictable and parallelizable?** Use plan and execute.
3. **Are tools or domains sprawling and distinct?** Delegate through a supervisor and specialized workers.
4. **Are crashes expensive, runs long-lived, or approvals mandatory?** Use a stateful graph with durable checkpoints and human interrupts.

If none of the first three patterns fit and the workflow needs strict human sign-off or precise recovery, a stateful graph is usually the safer foundation.

## Example mappings

| Workflow | Starting pattern | Why |
| --- | --- | --- |
| Support triage and ticket routing | Tool loop | A short lookup can directly influence the next step |
| Competitive market briefing | Plan and execute | Independent sources can be researched in parallel and merged |
| Enterprise copilot across SQL, messaging, and code tools | Supervisor and workers | Specialists can have isolated context and least-privilege tools |
| Financial disbursement approval | Stateful graph | Durable checkpoints and human approval protect irreversible actions |
| Codebase migration | Graph plus planning | A plan can organize work while iterative test-and-fix cycles need durable state |

Patterns can be composed when each layer has a clear job. For example, a planner can generate tasks for a stateful graph, which fans out to isolated workers and pauses at approval gates.

## Operational guardrails

- Keep a stable workflow ID and idempotency key across retries.
- Bound tool calls, agent steps, worker concurrency, and total workflow duration.
- Record model and prompt versions, tool IDs/results, state transitions, and checkpoint IDs according to privacy policy.
- Validate worker outputs against schemas before merging or executing them.
- Make replay behavior explicit: replay recorded outputs for audit; fork from a checkpoint when testing a changed prompt or policy.
- Measure latency, token cost, tool failures, retries, checkpoint size, and human wait time separately.

Avoid over-engineering a prototype. Move toward more structured plans, isolation, and checkpoints as tool count, compliance requirements, or the cost of a failed run grows.
