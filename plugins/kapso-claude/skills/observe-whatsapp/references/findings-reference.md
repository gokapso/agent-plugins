# Findings Reference

Use these Kapso MCP tools for recurring Project Event patterns and the project
Findings inbox. Use Logs for operational records such as API calls, webhook
deliveries, Meta events, and workflow execution events. Use Project Events for
the underlying durable event records and event definitions.

## Tools

| Tool | Parameters | Purpose | Approval |
| --- | --- | --- | --- |
| `list_findings` | optional `limit`, `after`, `before` | List visible project Findings | No |
| `get_finding` | `finding_id` | Read one authoritative Finding | No |
| `read_finding_evidence` | `finding_id` | Read bounded evidence for one Finding | No |
| `start_finding_investigation` | `finding_id` | Start or retry the specialized investigation | Yes |
| `dismiss_finding` | `finding_id`, `reason`, `note` | Dismiss a Finding with an attributed explanation | Yes |
| `mark_finding_addressed` | `finding_id` | Start verification monitoring after the Finding is addressed | Yes |

`list_findings` returns at most 25 Findings per page. Use its cursors for more.

## Read workflow

For a new recurring-problem request:

1. List Findings with `list_findings`.
2. Use `get_finding` for the selected Finding instead of relying only on the compact list summary.
3. Use `read_finding_evidence` before stating a cause or recommending a workflow change.
4. Correlate the evidence with Logs, workflow executions, or Project Events when the Finding points to a specific operational incident.

Evidence is bounded and can include source events, affected and comparison
conversations, co-occurring evidence, coverage information, related Findings,
and links back to the project. It is evidence for investigation, not an
automatic causal conclusion.

## Lifecycle changes

Ask the user for approval before each of these.

### Start an investigation

Call `start_finding_investigation`. Follow the returned next step, or call
`get_finding` again, to inspect the result when it is available. If an
investigation is already running or cannot be retried, report that state instead
of creating duplicates.

### Dismiss a Finding

`dismiss_finding` needs a concrete reason and an explanatory note:

```json
{
  "finding_id": "finding-uuid",
  "reason": "expected_behavior",
  "note": "This pattern is intentional for the current support workflow."
}
```

Allowed reasons are `not_relevant`, `expected_behavior`, `already_fixed`,
`incorrect`, and `other`. The dismissal is attributed to the connected user.

### Mark a Finding addressed

Only call `mark_finding_addressed` after a completed investigation covers the
Finding's current evidence. It starts verification monitoring against future
evidence and does not resolve the Finding immediately. Report the returned
monitoring status and check the Finding again with `get_finding`.
