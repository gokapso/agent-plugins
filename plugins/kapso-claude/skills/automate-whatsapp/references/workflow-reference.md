# Reference

## Overview

This skill manages workflow graphs, triggers, executions, and functions with the Kapso MCP tools. The endpoints below are for code that calls the Platform API directly.

For the CLI source-sync workflow and `@kapso/workflows`, read `references/local-workflow-source.md`.

## Platform API endpoints

Endpoints:

- `GET /platform/v1/workflows`
- `POST /platform/v1/workflows`
- `GET /platform/v1/workflows/:id`
- `GET /platform/v1/workflows/:id/definition` (fetch graph definition)
- `PATCH /platform/v1/workflows/:id` (update settings/definition)
- `GET /platform/v1/workflows/:id/variables` (workflow variable discovery)
- `GET /platform/v1/workflows/:workflow_id/triggers`
- `POST /platform/v1/workflows/:workflow_id/triggers`
- `PATCH /platform/v1/triggers/:id`
- `DELETE /platform/v1/triggers/:id`
- `GET /platform/v1/workflows/:workflow_id/executions`
- `GET /platform/v1/workflow_executions/:id`
- `PATCH /platform/v1/workflow_executions/:id`
- `POST /platform/v1/workflow_executions/:id/resume`
- `GET /platform/v1/workflow_executions/:id/events`
- `GET /platform/v1/workflow_events/:id`
- `POST /platform/v1/events` (emit a Project Event)
- `GET /platform/v1/events` (list Project Events)
- `GET /platform/v1/provider_models`
- `GET /platform/v1/whatsapp/phone_numbers` (for inbound_message triggers)

The Platform API has no endpoints to create, update, or delete variables.

Workflow execution list endpoints use cursor pagination. Prefer `limit`, `after`, and `before`;
responses include a `paging` object. Do not use `page` / `per_page` for new workflow execution
or execution event queries.

## Workflow graphs: endpoints, shapes, and roundtrips

- `GET /platform/v1/workflows/:id` returns workflow metadata (including `lock_version`) but does NOT include `definition`.
- `GET /platform/v1/workflows/:id/definition` returns a workflow record that includes `definition` (nodes + edges).
- `PATCH /platform/v1/workflows/:id` accepts either `workflow: { ... }` or `flow: { ... }` envelopes.
  - To update the graph: send `workflow: { definition: <definition> }`.

Graph shapes:
- `get_workflow_definition` returns a ReactFlow-style definition that includes extra/computed fields (`node.type`, `data.display_name`, `edge.id`, `edge.type`).
- The API accepts a minimal editable definition (`nodes[].id/position/data.node_type/data.config` and `edges[].source/target/label`) and ignores/strips extra fields.

Source of truth: `references/graph-contract.md`.

## Project Events

Use Project Events for durable workflow outcomes, scores, labels, and business facts that Kapso should remember, trigger workflows from, or forward via `project.event` webhooks.

- Emit from API: `POST /platform/v1/events`
- List from API: `GET /platform/v1/events`
- Manage definitions with `GET/POST/PATCH /platform/v1/event-definitions`
- Trigger workflows with `trigger_type: project_event` and `triggerable_attributes: { event_name, property_key?, operator?, property_value? }`
- Emit inside workflows with an `emit_event` node, a Function node `project_events` response, or an Agent node `emit_event` default tool.
- Project-event-triggered workflows cannot emit Project Events.

## Phone number lookup for triggers

Use `list_whatsapp_numbers` to find `phone_number_id` for inbound_message triggers.
Do not use `/whatsapp_configs` (not a Platform API endpoint).

## Graph validation rules

Check these before every graph update:

- Exactly one start node with `id` = `start` and `data.node_type` = `start`.
- Unique node IDs and valid edge source/target IDs.
- Non-empty edge labels.
- Only `decide` nodes may branch; other nodes may have 0 or 1 outgoing `next` edge.
- Decide node condition labels must match outgoing edge labels.

Do not send unknown node types or extra decide edges.

## Assets

- `assets/workflow-linear.json` (simple linear example)
- `assets/workflow-decision.json` (wait + decide example)
