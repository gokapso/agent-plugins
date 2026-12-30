# Webhook Reference

## Scopes

- Config-level: attach to a specific WhatsApp phone number (use `phone_number_id`).
- Project-level: receive lifecycle/workflow events across all numbers.
- Use config-level for any `whatsapp.message.*` and `whatsapp.conversation.*` events.
- WhatsApp message/conversation events are **not** delivered via project webhooks.

## Signature verification

Kapso signs outbound webhook requests:

- Header: `X-Webhook-Signature`
- Value: `HMAC-SHA256(webhook_secret_key, raw_request_body)` as hex

Verify against the raw request body bytes before JSON parsing.

Use a constant-time comparison after checking the supplied signature is a 64-character hex string. Reject missing or invalid signatures before processing events, updating records, or sending messages. See the [Express connection-handler example](detecting-whatsapp-connection.md#handle-the-webhook).

## Credential handling

A webhook's secret key verifies its deliveries, so treat it as a credential. Have the user copy it from the webhook's settings in Kapso into their secret manager, and load it in the receiver from there. Do not print it in the conversation, write it into source files, or commit it.

## Event catalog

Message events (config-level):

- `whatsapp.message.received`
- `whatsapp.message.sent`
- `whatsapp.message.delivered`
- `whatsapp.message.read`
- `whatsapp.message.failed`

Conversation events:

- `whatsapp.conversation.created`
- `whatsapp.conversation.ended`
- `whatsapp.conversation.inactive`

Contact events:

- `whatsapp.contact.identity_changed`

Lifecycle events (project-level only):

- `whatsapp.config.created`
- `whatsapp.phone_number.created`
- `whatsapp.phone_number.deleted`
- `whatsapp.phone_number.offboarded`
- `whatsapp.phone_number.disconnected`
- `whatsapp.phone_number.reconnected`

`offboarded`, `disconnected`, and `reconnected` require `payload_version: v2`.

Workflow events:

- `workflow.execution.handoff`
- `workflow.execution.failed`

## Payload versions

- `v1`: legacy payloads with nested `whatsapp_config`.
- `v2`: modern payloads with `phone_number_id` at root (recommended).

## Buffering (message.received)

Use buffering to batch rapid inbound messages:

- `buffer_enabled`: true
- `buffer_window_seconds`: 1-60
- `max_buffer_size`: 1-100
