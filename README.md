# Kapso Agent Plugins

Use Kapso in ChatGPT to read WhatsApp conversations and review replies in the inbox. These plugins also give Codex, Cursor, and Claude Code focused skills for building, integrating, and operating WhatsApp automations and Project Event workflows on Kapso.

Missing an agent harness? Open an issue in this repository.

## ChatGPT

[Open Kapso in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6ac943a9699c8191afc7dcafdb55d285).

1. Connect your Kapso account, sign in, and choose a project and permissions.
2. Ask **Open Kapso** to open the inbox for your connected WhatsApp number.
3. Find unread conversations, summarize message history, or draft a reply. Review or edit the reply, then click **Send** in the inbox UI.

ChatGPT setup uses browser sign-in; no API key, terminal, or custom marketplace is needed.

## What It Includes

- `integrate-whatsapp`: connect WhatsApp to products, onboard customers, configure webhooks, send messages, manage templates, and work with WhatsApp Flows.
- `automate-whatsapp`: build workflows with WhatsApp and Project Event triggers, event emissions, functions, agents, app integrations, and database-backed automations.
- `observe-whatsapp`: investigate recurring Findings, search unified project logs, inspect delivery, webhook retries, API errors, workflow events, number health, templates, and operational incidents.
- Kapso MCP server configs for remote authenticated access to Kapso.
- Safety guidance, examples, and validation scripts for release checks.

## Cursor

```text
/add-plugin kapso
```

For local testing from this repository:

```text
/add-plugin /path/to/kapso-agent-plugins
```

## Claude Code

Add the custom marketplace:

```text
/plugin marketplace add gokapso/agent-plugins
```

Install the plugin:

```text
/plugin install kapso@kapso
```

## Codex

Add the custom marketplace:

```bash
codex plugin marketplace add gokapso/agent-plugins
```

Install the plugin:

```bash
codex plugin add app-69e50baf29a48191847ceec3bfd887a4@kapso
```

You can also browse and install plugins interactively from Codex after adding the marketplace.

For local testing, add this repository directory as the marketplace root:

```bash
codex plugin marketplace add /path/to/kapso-agent-plugins
codex plugin add app-69e50baf29a48191847ceec3bfd887a4@kapso
```

## Prerequisites

- Sign in or create a Kapso account during the host's Connect account flow, then approve project access.
- Node.js 20+ only if running the bundled helper scripts; it is not needed to use the ChatGPT plugin.
- Installing through the Codex UI requests account connection. No API key is needed.
For CLI-installed plugins that still need authentication, run:

```bash
codex mcp login kapso
```

Direct API fallback scripts, including unified log search, use:

```bash
export KAPSO_API_BASE_URL="https://api.kapso.ai"
export KAPSO_API_KEY="..."
```

## Validation

```bash
bun run validate
bun run test:integration
bun run check:syntax
```

CI runs these commands on every pull request and push to `main`. The integration tests use offline API fixtures and compare supported requests and outputs against the original agent-skills baseline.

CI also runs `claude plugin validate .` and `claude plugin validate plugins/kapso`. Run them locally when you change a manifest or MCP config (requires Claude Code).

`evals/kapso/` holds agent evals for the plugin: Claude Code runs against mocked Kapso MCP tools to check skill routing, tool use, and approval behavior. The suite lives outside the plugin folder, so it doesn't ship to users. See [evals/kapso/README.md](evals/kapso/README.md). CI runs it on pull requests to `main` and pushes to `main` that change the plugin, when the `ANTHROPIC_API_KEY` secret is set.

For OpenAI public-directory packaging and review, see [PUBLISHING.md](PUBLISHING.md). Build the submission ZIP with `python3 scripts/package-codex.py`.

## Safety

The plugin treats read-only inspection and local validation as safe defaults. Actions that send messages, emit Project Events, deploy functions, mutate workflows, create templates, update webhooks, create setup links, start or retry Finding investigations, dismiss Findings, mark Findings addressed, or delete resources should be confirmed explicitly by the user before running.

Release checks reject local filesystem paths, obvious secret files, invalid JSON, unsafe remote MCP URLs, and incomplete marketplace metadata.
