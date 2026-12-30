# Unified Log Search

Use `search_logs` before narrow list tools when the user gives an identifier or incident window. It searches project-scoped API calls, Meta webhook events, WhatsApp message events, workflow events, function invocations and logs, and outbound webhook deliveries.

## Sources

- `all`: every source
- `external_api_log`: customer or backend calls into the Kapso Platform API
- `whatsapp_webhook_event`: raw Meta webhook event projections
- `whatsapp_message_event`: normalized WhatsApp message lifecycle events
- `flow_event`: workflow execution and step events
- `functions`: function invocations and their console output
- `function_invocation_event`: function invocations only
- `function_log_event`: runtime function logs only
- `webhook_delivery`: Kapso webhook attempts to customer endpoints

## Good starting searches

Request or trace ID:

```json
{ "query": "req_123", "period": "24h", "problems_only": false }
```

WhatsApp message ID:

```json
{ "query": "wamid.ABC123", "period": "7d", "problems_only": false }
```

Failed API sends:

```json
{
  "source": "external_api_log",
  "query": "/messages",
  "problems_only": true,
  "filters": [{ "key": "response_status", "value": 500 }]
}
```

Workflow execution:

```json
{
  "source": "flow_event",
  "period": "7d",
  "problems_only": false,
  "filters": [{ "key": "flow_execution_id", "value": "exec_123" }]
}
```

## Filters

The tool's input schema lists every filter key. Common ones are `request_id`, `response_status`, `endpoint_contains`, `whatsapp_message_id`, `phone_number_id`, `flow_execution_id`, `event_type`, `webhook_id`, `status`, and `has_status_error`.

Use filters only when you know the indexed field. Start with `query` when the identifier could appear in more than one source.

## Results

- `period` is `24h`, `7d`, or `30d`, and a call returns at most 20 events. Pass the returned `cursor` for the next page.
- Broad searches return only likely problems by default. Set `problems_only: false` for a complete timeline.
- `available: false` means the search failed, not that there are no matching events. Report the limitation and use a narrower tool, such as `list_whatsapp_messages` or `list_whatsapp_webhook_deliveries`.
