// Checks plugins/kapso-claude, the script-free copy submitted to Claude's
// plugin directory. Skill files that need no changes for the directory must
// stay identical to plugins/kapso, so the two copies cannot drift unnoticed.
import fs from "node:fs";
import path from "node:path";

const source = "plugins/kapso";
const target = "plugins/kapso-claude";
const maxBytes = 500 * 1024;
const errors = [];

// Files rewritten for the MCP tools. When the same file changes in
// plugins/kapso, carry the change over by hand.
const adapted = new Set([
  "integrate-whatsapp/SKILL.md",
  "integrate-whatsapp/references/detecting-whatsapp-connection.md",
  "integrate-whatsapp/references/getting-started.md",
  "integrate-whatsapp/references/platform-api-reference.md",
  "integrate-whatsapp/references/setup-links.md",
  "integrate-whatsapp/references/templates-reference.md",
  "integrate-whatsapp/references/webhooks-reference.md",
  "integrate-whatsapp/references/whatsapp-api-reference.md",
  "integrate-whatsapp/references/whatsapp-cloud-api-js.md",
  "automate-whatsapp/SKILL.md",
  "automate-whatsapp/references/agent-remote-sandbox.md",
  "automate-whatsapp/references/execution-context.md",
  "automate-whatsapp/references/functions-reference.md",
  "automate-whatsapp/references/graph-contract.md",
  "automate-whatsapp/references/local-workflow-source.md",
  "automate-whatsapp/references/node-types.md",
  "automate-whatsapp/references/triggers.md",
  "automate-whatsapp/references/workflow-reference.md",
  "observe-whatsapp/SKILL.md",
  "observe-whatsapp/references/findings-reference.md",
  "observe-whatsapp/references/log-search-reference.md"
]);

const forbiddenText = [
  [/\bnode scripts\/|\bscripts\/[\w-]+\.m?js\b/, "refers to a helper script"],
  [/process\.env|\$\{?KAPSO_API_KEY/, "reads a credential from the environment"],
  [/\bnpm (?:i|install)\b|\bnpx\b/, "installs or runs an npm package"],
  [/FILEMAP/, "contains a file map"]
];

function list(dir, base = dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? list(full, base) : [path.relative(base, full).split(path.sep).join("/")];
  });
}

const files = list(target);
let bytes = 0;
for (const file of files) {
  const isImage = /\.(png|jpe?g|gif|svg|webp)$/i.test(file);
  const full = path.join(target, file);
  if (/\.(m?js|cjs|ts|sh|py)$/.test(file)) errors.push(`${file}: the directory check refuses scripts`);
  if (/^(rules|hooks|scripts)\//.test(file)) errors.push(`${file}: the directory check refuses this folder`);
  if (path.basename(file) === "package.json") errors.push(`${file}: remove package.json`);
  if (isImage) continue;
  bytes += fs.statSync(full).size;
  const text = fs.readFileSync(full, "utf8");
  for (const [pattern, reason] of forbiddenText) {
    if (pattern.test(text)) errors.push(`${file}: ${reason}`);
  }
}
if (bytes >= maxBytes) errors.push(`${bytes} bytes without images; the limit is ${maxBytes}`);

const shared = list(`${source}/skills`).filter(
  (file) => /^[^/]+\/(SKILL\.md$|references\/|assets\/)/.test(file)
);
for (const file of shared) {
  const copy = `${target}/skills/${file}`;
  if (!fs.existsSync(copy)) errors.push(`skills/${file}: missing from ${target}`);
  else if (!adapted.has(file) && !fs.readFileSync(`${source}/skills/${file}`).equals(fs.readFileSync(copy))) {
    errors.push(`skills/${file}: differs from ${source}; copy it again or list it as adapted`);
  }
}
for (const file of files.filter((name) => name.startsWith("skills/"))) {
  const name = file.slice("skills/".length);
  if (!name.startsWith("kapso-safety/") && !shared.includes(name)) errors.push(`${file}: no longer in ${source}`);
}

const manifest = JSON.parse(fs.readFileSync(`${target}/.claude-plugin/plugin.json`, "utf8"));
if (manifest.name !== "kapso") errors.push("plugin.json: name must stay kapso");
for (const file of [".mcp.json", "LICENSE"]) {
  if (!fs.readFileSync(`${source}/${file}`).equals(fs.readFileSync(`${target}/${file}`))) {
    errors.push(`${file}: differs from ${source}`);
  }
}
for (const file of files.filter((name) => name.endsWith(".md"))) {
  const text = fs.readFileSync(path.join(target, file), "utf8");
  for (const [, link] of text.matchAll(/\]\(([^)#:\s]+\.md)(?:#[^)]*)?\)/g)) {
    if (link.startsWith("/")) continue;
    if (!fs.existsSync(path.join(target, path.dirname(file), link))) errors.push(`${file}: broken link ${link}`);
  }
}

if (errors.length > 0) {
  console.error(`Claude directory validation failed:\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`Claude directory plugin is valid: ${files.length} files, ${Math.round(bytes / 1024)} KiB without images.`);
