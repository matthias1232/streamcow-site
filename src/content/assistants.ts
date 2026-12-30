/**
 * Einrichtung je KI-Assistent, in allen Sprachen gleich. Dieselben Formate wie auf der Seite MCP der
 * Oberfläche (Repo streamcow, web/src/routes/Mcp.tsx); bei Änderungen beide mitziehen.
 */
export const mcpUrl = "https://SERVER:8443/api/mcp";
const token = "scmcp_…";
const headers = { Authorization: `Bearer ${token}` };
const json = (value: unknown) => JSON.stringify(value, null, 2);

export interface Assistant {
  id: string;
  name: string;
  /** Datei für den Eintrag; leer = Befehl im Terminal */
  file: string;
  code: string;
}

export const assistants: Assistant[] = [
  { id: "claude", name: "Claude Code", file: "", code: `claude mcp add --transport http streamcow \\\n  ${mcpUrl} \\\n  --header "Authorization: Bearer ${token}"` },
  { id: "opencode", name: "OpenCode", file: "opencode.json", code: json({ mcp: { servers: { streamcow: { type: "remote", url: mcpUrl, oauth: false, headers } } } }) },
  { id: "codex", name: "Codex", file: "~/.codex/config.toml", code: `[mcp_servers.streamcow]\nurl = "${mcpUrl}"\nhttp_headers = { "Authorization" = "Bearer ${token}" }` },
  { id: "cursor", name: "Cursor", file: "~/.cursor/mcp.json", code: json({ mcpServers: { streamcow: { url: mcpUrl, headers } } }) },
  { id: "vscode", name: "VS Code", file: ".vscode/mcp.json", code: json({ servers: { streamcow: { type: "http", url: mcpUrl, headers } } }) },
];
