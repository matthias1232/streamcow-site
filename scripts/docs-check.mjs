#!/usr/bin/env node
/**
 * Prüft die Doku gegen den Quellcode: Jeder fett gedruckte Begriff muss als Beschriftung in der
 * Oberfläche oder im Kodi-Plugin stehen. Spanisch nennt die englischen Namen der Web-Oberfläche.
 * Dazu src/docs/env.json: Es müssen genau die Umgebungsvariablen drinstehen, die der Code liest, und
 * jede Vorgabe, die sich aus dem Code ablesen lässt, muss stimmen.
 *
 *   npm run check:docs          (STREAMCOW zeigt auf das Repo streamcow, Standard ../streamcow)
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const repo = resolve(process.env.STREAMCOW ?? "../streamcow");
if (!existsSync(repo)) throw new Error(`Repo streamcow fehlt: ${repo}`);
const values = (o) => (typeof o === "string" ? [o] : Object.values(o).flatMap(values));
const web = (l) => values(JSON.parse(readFileSync(`${repo}/web/src/i18n/${l}.json`, "utf8")));
const kodi = (l) => [...readFileSync(`${repo}/kodi/pvr.streamcow/resources/language/resource.language.${l}/strings.po`, "utf8").matchAll(/^msg(?:id|str) "(.*)"$/gm)].map((m) => m[1]);
const known = { de: [...web("de"), ...kodi("de_de")], en: [...web("en"), ...kodi("en_gb")], es: [...web("en"), ...kodi("es_es")] };

let bad = 0;
const ids = (l) => readdirSync(`src/docs/${l}`).sort().join();
for (const lang of ["de", "en", "es"]) {
  if (ids(lang) !== ids("de")) throw new Error(`src/docs/${lang}: Kapitel fehlen`);
  const labels = new Set(known[lang].map((x) => x.trim()));
  for (const file of readdirSync(`src/docs/${lang}`)) {
    const text = readFileSync(`src/docs/${lang}/${file}`, "utf8").replace(/```[\s\S]*?```/g, "");
    for (const [, word] of text.matchAll(/\*\*(.+?)\*\*/g))
      // Mit Doppelpunkt am Ende: Hervorhebung am Zeilenanfang, keine Beschriftung.
      if (!word.endsWith(":") && !labels.has(word)) {
        bad++;
        console.log(`src/docs/${lang}/${file}: „${word}“ gibt es in der Oberfläche nicht`);
      }
  }
}

/** Werden eingelesen, haben aber keine Wirkung (Stand: Kodi-Plugin 1.4.5). Nicht dokumentieren. */
const unused = new Set([
  "STREAMCOW_DEBUG", "STREAMCOW_STREAM_PORT", "STREAMCOW_LICENSE_PROBE_TIMEOUT_S", "STREAMCOW_P247_WINDOW_HOURS",
  "STREAMCOW_P247_WINDOW_SEGMENTS", "STREAMCOW_P247_EXTRA_WINDOW_SEGMENTS",
  "GW_HLS_WINDOW_S", "GW_MANIFEST_IDLE_SEC", "GW_PREWARM", "GW_REPLAY_WINDOW_S",
]);
/** Nur Platzhalter in den Codebeispielen der API-Seite */
unused.add("STREAMCOW_FIRST_PROVIDERS_MARKER").add("STREAMCOW_TOKEN").add("STREAMCOW_PORTAL");
const read = (f) => readFileSync(join(repo, f), "utf8");
const python = readdirSync(join(repo, "backend/src"), { recursive: true }).filter((f) => f.endsWith(".py")).map((f) => read(`backend/src/${f}`)).join("\n");
const shell = ["deploy/backend-entrypoint.sh", "docker-compose.yml", "install.sh"].map(read).join("\n");
const name = "(?:(?:STREAMCOW|GW)_[A-Z0-9_]*[A-Z0-9]|M3U_DIR|ORFON_PROXY|TZ)";
const inCode = new Set([
  ...[...python.matchAll(new RegExp(`["'](${name})["']`, "g"))].map((m) => m[1]),
  ...[...shell.matchAll(new RegExp(`\\$\\{(${name})`, "g"))].map((m) => m[1]),
]);
/** Name -> Vorgaben laut Code; was sich nicht ablesen lässt, fehlt */
const presets = new Map();
const preset = (key, raw) => {
  const text = raw.trim().replace(/^["']|["']$/g, "");
  const value = /^[\d_.]+(\s*\*\s*[\d_.]+)*$/.test(text) ? String(text.split("*").reduce((n, x) => n * Number(x.trim().replaceAll("_", "")), 1)) : { False: "0", True: "1" }[text] ?? text;
  if (/^\d|^["']/.test(raw.trim()) || value !== text) presets.set(key, [...(presets.get(key) ?? []), value]);
};
for (const [, field, value] of read("backend/src/streamcow/core/config.py").matchAll(/^ {4}([a-z_]+): [a-z][\w[\] |]* = (.+?)(?: +#.*)?$/gm)) {
  inCode.add(`STREAMCOW_${field.toUpperCase()}`);
  preset(`STREAMCOW_${field.toUpperCase()}`, value);
}
inCode.add("STREAMCOW_WEB_DIST");
for (const [, key, value] of python.matchAll(new RegExp(`"(${name})"(?:, "")?\\)?\\s*(?:,|or)\\s*("[^"]*"|\\d[\\d_.]*(?: \\* \\d[\\d_.]*)*)`, "g"))) preset(key, value);
for (const [, key, value] of shell.matchAll(new RegExp(`\\$\\{(${name}):-([^}$]+)\\}`, "g"))) preset(key, `"${value}"`);

const listed = Object.values(JSON.parse(readFileSync("src/docs/env.json", "utf8"))).flat();
const documented = new Set(listed.map(([key]) => key));
const complain = (text) => (bad++, console.log(`src/docs/env.json: ${text}`));
for (const key of inCode) if (!documented.has(key) && !unused.has(key)) complain(`${key} fehlt`);
for (const key of [...documented, ...unused]) if (!inCode.has(key)) complain(`${key} gibt es im Code nicht (mehr)`);
let compared = 0;
/** Bewusst anders: vom Compose-Stack gesetzt oder im Image vorhanden */
const other = new Set(["STREAMCOW_DATABASE_URL", "STREAMCOW_SECRET_KEY", "STREAMCOW_COOKIE_SECURE", "STREAMCOW_DVR_IN_WEB"]);
for (const [key, value] of listed) {
  // Ein leerer Text im Code heißt nur „nicht gesetzt“, die eigentliche Vorgabe steht dann woanders.
  const found = presets.get(key)?.filter(Boolean);
  if (!found?.length || other.has(key)) continue;
  compared++;
  const same = (x) => x === value || (x !== "" && value !== "" && Number(x) === Number(value));
  if (!found.some(same)) complain(`${key}: Vorgabe ${value || "leer"}, im Code ${found.join(", ")}`);
}

/** Werkzeuge des MCP-Servers: Liste und Abläufe der Themenseite gegen den Server */
const server = read("backend/src/streamcow/mcp/tools.py");
const offered = new Set([...server.matchAll(/^ {4}\("(\w+)", "(?:GET|POST|PUT|PATCH|DELETE) |_tool\("(\w+)"/gm)].map((m) => m[1] ?? m[2]));
const quoted = (f) => [...readFileSync(f, "utf8").matchAll(/tools: \[([^\]]*)\]/g)].flatMap((m) => [...m[1].matchAll(/"(\w+)"/g)].map((x) => x[1]));
const shownTools = quoted("src/content/mcp-tools.ts");
const usedTools = quoted("src/content/guide-assistant.ts");
const wrong = (text) => (bad++, console.log(`src/content: ${text}`));
if (!usedTools.length) wrong("keine Werkzeuge in guide-assistant.ts gefunden");
for (const tool of offered) if (!shownTools.includes(tool)) wrong(`Werkzeug ${tool} fehlt in mcp-tools.ts`);
for (const tool of [...shownTools, ...usedTools]) if (!offered.has(tool)) wrong(`Werkzeug ${tool} gibt es nicht (mehr)`);
if (shownTools.length !== new Set(shownTools).size) wrong("Werkzeug doppelt in mcp-tools.ts");

if (bad) process.exit(1);
console.log(`ok: alle Beschriftungen der Doku stimmen, ${listed.length} Umgebungsvariablen vollständig, ${compared} Vorgaben mit dem Code verglichen, ${offered.size} MCP-Werkzeuge vollständig`);
