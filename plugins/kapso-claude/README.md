# Kapso

## Description

Kapso connects Claude to WhatsApp. Find unread conversations, summarize message history, and review replies in the inbox. Developers can also build, integrate, and debug WhatsApp automations with the included skills, examples, and remote MCP connection.

You need a Kapso account, which you can create when you connect.

## Features

- Manage your WhatsApp inbox: find conversations, read and summarize messages, and review or edit replies before sending them from the inbox UI.
- Connect WhatsApp to products with setup links, connection detection, webhooks, sends, templates, media, and WhatsApp Flows.
- Build Kapso workflows with WhatsApp and Project Event triggers, Project Event emissions, AI steps, functions, and execution controls.
- Observe production issues with Findings and unified project log search across API calls, Meta events, workflow events, and webhook deliveries.
- Keep risky operations behind explicit user approval.

## Prerequisites

Connect the plugin and sign in to Kapso, or create an account. Then choose a project and approve access. No API key or other software is needed.

Start with **Open Kapso**. The plugin checks the connected project and opens the inbox when a WhatsApp number exists, or the setup screen when the first number still needs connecting. In Claude Code, run `/mcp`, select the `kapso` server, and authenticate in the browser. Claude Code shows results as text; the inbox and setup screens need an app that can display them.

## Components

- `integrate-whatsapp`: connect WhatsApp to products, onboard customers, configure webhooks, send messages, manage templates, and work with WhatsApp Flows.
- `automate-whatsapp`: build workflows with WhatsApp and Project Event triggers, event emissions, functions, and agents.
- `observe-whatsapp`: investigate recurring Findings, search project logs, and inspect delivery, webhook retries, API errors, and number health.
- `kapso-safety`: which operations are read-only and which need your approval first.

## MCP

The plugin connects to one remote server, `https://api.kapso.ai/mcp`, with the access you approve when you sign in.

## What the Plugin Runs and Sends

- **Kapso MCP server:** requests can include WhatsApp messages, contact details, and project configuration, depending on what you ask for.
- **Nothing runs on your computer:** the plugin has no scripts, hooks, or background processes, and installs no packages.

Kapso delivers messages through Meta's WhatsApp Business Platform. See the privacy policy below for how Kapso handles data.

## Examples

### Catch up on conversations

"Show my unread WhatsApp conversations and summarize what each customer needs."

Claude lists the unread threads, reads them, and summarizes each one. It sends nothing.

### Build a support workflow

"Build a WhatsApp support intake workflow that asks for an order ID, classifies the issue, and routes urgent cases."

Claude drafts the workflow, checks its graph, and asks before publishing it.

### Debug a failed message

"Why did this WhatsApp message fail, and did the webhook retry?"

Claude searches the project logs, reads the message and webhook deliveries, and explains the cause with next steps.

## Safety

Reading and searching are safe defaults. Sends, Project Event emissions, publishes, deploys, deletes, and changes to webhooks, templates, triggers, workflows, setup links, or Findings need your explicit approval.

## Privacy Policy

See: https://kapso.com/privacy

## Support

- Documentation: https://docs.kapso.ai
- Issues and plugin requests: https://github.com/gokapso/agent-plugins/issues
