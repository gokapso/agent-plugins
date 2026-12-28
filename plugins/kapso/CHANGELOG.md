# Changelog

## 0.1.5

- The inbox guidance and review test cases use the new Kapso Inbox views: `inbox_open` for Open Kapso and drafts the user reviews, `inbox_show_threads` for thread cards, and `inbox_list_threads` / `inbox_get_thread` for reading.
- The classic inbox (`kapso_inbox_*`) opens only when the user asks for the classic or old inbox, or when the server does not list `inbox_open`, as with API-key connections.
- The unread-conversations starter prompt and review case now ask for the threads assigned to the user: the Kapso Inbox tools do not filter by unread yet.

## 0.1.4

- Separated sending from reviewing in the inbox guidance: a reply in a Kapso Inbox thread sends with `inbox_reply`, other WhatsApp sends use `send_whatsapp_message`; `kapso_inbox_open` is for drafts the user reviews and sends.

## ChatGPT publication — Nov 10, 2026

- Kapso is now available in the [ChatGPT plugin directory](https://chatgpt.com/plugins/plugin_asdk_app_6ac943a9699c8191afc7dcafdb55d285).
- Connect a Kapso project through browser sign-in to find unread WhatsApp conversations, summarize messages, and draft replies for review and sending in the inbox UI.
- Added public installation guidance alongside the existing Codex, Cursor, and Claude Code instructions. This documentation update does not change the package version.

## 0.1.3

- Added OAuth-first account creation, project approval, and original-request continuation guidance.
- Added native signup path, conversation-card, and reviewed inbox reply instructions.
- Kept app-only mutations in the user-operated UI and retained hardened direct API scripts.
- Updated Codex listing metadata, review scenarios, and UI installation guidance.

## 0.1.2

- Synced the integration skill from agent-skills commit `6685971`, retaining the plugin's MCP guidance.
- Verified raw-body webhook signatures and confirmed onboarding redirects against the authenticated customer and project API.
- Clarified Flow transport authentication, customer authorization, and unsigned synthetic preview behavior.
- Required HTTPS by default, rejected authenticated redirects, and redacted recognized credentials while allowing private capture of one-time secrets.
- Preserved ordinary Bearer text and shared credential redaction across nested JSON diagnostics.
- Added offline integration regression tests to CI.
- Matched the Codex manifest and marketplace entry to the existing public submission identifier and removed pricing copy from listing metadata.

## 0.1.1

- Added Kapso Findings MCP guidance, evidence workflows, and approval rules for investigation and verification actions.
- Added unified project log search guidance and fallback scripts.

- Updated message/function log sources, MCP setup, and sandbox repository authentication.
- Prepared public-directory listing metadata and review scenarios.

## 0.1.0

- Added skills for integrating WhatsApp, automating WhatsApp workflows, and observing WhatsApp delivery or webhook issues.
- Added Kapso MCP server configuration, safety rules, examples, and helper scripts.
