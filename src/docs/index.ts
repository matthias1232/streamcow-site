/**
 * Dokumentation: Markdown je Sprache in src/docs/<sprache>/<id>.md, beim Bauen zu HTML.
 * Regeln und Kurzformen stehen in der README, Abschnitt „Doku“.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { Marked, type Tokens } from "marked";
import type { Lang } from "../content/types";
import { released } from "../content/release";
import { installUrl } from "../installer";

export const docGroups = [
  { id: "begin", docs: ["index", "install", "proxmox", "compose", "unattended", "start", "access"] },
  { id: "sources", docs: ["providers", "telerising", "sources", "plex", "network"] },
  { id: "tv", docs: ["channels", "epg", "recordings"] },
  { id: "watch", docs: ["kodi", "browser", "apps", "users"] },
  { id: "run", docs: ["assistant", "maintenance", "trouble", "env", "internals"] },
] as const;
export type DocId = (typeof docGroups)[number]["docs"][number];
export const docIds: DocId[] = docGroups.flatMap((g) => [...g.docs]);

/** Wörter für die Liste der Umgebungsvariablen; $1 und $2 sind Zahlen, bei „range“ mit Einheit. */
interface EnvWords {
  initial: string;
  allowed: string;
  required: string;
  none: string;
  or: string;
  from: string;
  upTo: string;
  range: string;
  kinds: Record<EnvKind, string>;
  units: Record<string, string>;
}
const envKinds = ["bool", "number", "port", "path", "url", "host", "email", "zone", "list", "json", "secret", "text"] as const;
type EnvKind = (typeof envKinds)[number];

/** Name, Vorgabe („!“ = Pflicht, leer = keine), Werte, Einheit, dann der Text auf Deutsch, Englisch, Spanisch */
type EnvVar = [string, string, string, string, string, string, string];
const envVars = JSON.parse(readFileSync(resolve(__dirname, "env.json"), "utf8")) as Record<string, EnvVar[]>;

type GroupId = (typeof docGroups)[number]["id"];

export const docsUi: Record<
  Lang,
  {
    root: string;
    name: string;
    menu: string;
    toc: string;
    next: string;
    previous: string;
    home: string;
    copy: string;
    copied: string;
    zoom: string;
    soon: string;
    link: string;
    groups: Record<GroupId, string>;
    kinds: Record<"NOTE" | "TIP" | "WARNING", string>;
    env: EnvWords;
  }
> = {
  de: {
    root: "doku",
    name: "Doku",
    menu: "Alle Kapitel",
    toc: "Auf dieser Seite",
    next: "Weiter",
    previous: "Zurück",
    home: "Startseite",
    copy: "Kopieren",
    copied: "Kopiert",
    zoom: "Bild vergrößern",
    soon: "StreamCow ist noch nicht veröffentlicht. Der Befehl funktioniert erst ab der Veröffentlichung, du kannst dir hier aber schon alles ansehen.",
    link: "Link zu diesem Abschnitt",
    groups: { begin: "Loslegen", sources: "Quellen", tv: "Fernsehen", watch: "Zuschauen", run: "Betrieb" },
    kinds: { NOTE: "Hinweis", TIP: "Tipp", WARNING: "Achtung" },
    env: {
      initial: "Vorgabe",
      allowed: "Möglich",
      required: "keine, Pflichtangabe",
      none: "keine",
      or: "oder",
      from: "ab $1",
      upTo: "höchstens $1",
      range: "$1 bis $2",
      kinds: {
        bool: "0 (aus) oder 1 (an)",
        number: "Zahl über 0",
        port: "Portnummer",
        path: "Pfad",
        url: "Adresse",
        host: "Name oder IP",
        email: "E-Mail-Adresse",
        zone: "Zeitzone wie Europe/Vienna",
        list: "Liste, durch Komma getrennt",
        json: "Liste in eckigen Klammern",
        secret: "geheimer Wert",
        text: "Text",
      },
      units: { s: "Sekunden", ms: "Millisekunden", min: "Minuten", h: "Stunden", d: "Tage", B: "Byte", MB: "MB", GB: "GB", kbps: "kbit/s", px: "Pixel", "%": "%" },
    },
  },
  en: {
    root: "docs",
    name: "Docs",
    menu: "All chapters",
    toc: "On this page",
    next: "Next",
    previous: "Previous",
    home: "Home",
    copy: "Copy",
    copied: "Copied",
    zoom: "Enlarge image",
    soon: "StreamCow has not been released yet. The command only works once it is, but you can already read everything here.",
    link: "Link to this section",
    groups: { begin: "Getting started", sources: "Sources", tv: "TV", watch: "Watching", run: "Running it" },
    kinds: { NOTE: "Note", TIP: "Tip", WARNING: "Careful" },
    env: {
      initial: "Default",
      allowed: "Possible",
      required: "none, required",
      none: "none",
      or: "or",
      from: "$1 or more",
      upTo: "$1 at most",
      range: "$1 to $2",
      kinds: {
        bool: "0 (off) or 1 (on)",
        number: "number above 0",
        port: "port number",
        path: "path",
        url: "address",
        host: "name or IP",
        email: "email address",
        zone: "time zone such as Europe/Vienna",
        list: "list, separated by commas",
        json: "list in square brackets",
        secret: "secret value",
        text: "text",
      },
      units: { s: "seconds", ms: "milliseconds", min: "minutes", h: "hours", d: "days", B: "bytes", MB: "MB", GB: "GB", kbps: "kbit/s", px: "pixels", "%": "%" },
    },
  },
  es: {
    root: "docs",
    name: "Docs",
    menu: "Todos los capítulos",
    toc: "En esta página",
    next: "Siguiente",
    previous: "Anterior",
    home: "Inicio",
    copy: "Copiar",
    copied: "Copiado",
    zoom: "Ampliar imagen",
    soon: "StreamCow todavía no se ha publicado. El comando solo funcionará cuando se publique, pero ya puedes leerlo todo aquí.",
    link: "Enlace a este apartado",
    groups: { begin: "Primeros pasos", sources: "Fuentes", tv: "Televisión", watch: "Ver la tele", run: "Funcionamiento" },
    kinds: { NOTE: "Nota", TIP: "Consejo", WARNING: "Atención" },
    env: {
      initial: "Por defecto",
      allowed: "Posible",
      required: "ninguno, obligatorio",
      none: "ninguno",
      or: "o",
      from: "desde $1",
      upTo: "como máximo $1",
      range: "de $1 a $2",
      kinds: {
        bool: "0 (no) o 1 (sí)",
        number: "número mayor que 0",
        port: "número de puerto",
        path: "ruta",
        url: "dirección",
        host: "nombre o IP",
        email: "correo electrónico",
        zone: "zona horaria como Europe/Madrid",
        list: "lista separada por comas",
        json: "lista entre corchetes",
        secret: "valor secreto",
        text: "texto",
      },
      units: { s: "segundos", ms: "milisegundos", min: "minutos", h: "horas", d: "días", B: "bytes", MB: "MB", GB: "GB", kbps: "kbit/s", px: "píxeles", "%": "%" },
    },
  },
};

export interface Doc {
  id: DocId;
  /** Letzter Teil der Adresse, leer bei der Übersicht */
  slug: string;
  /** Name in der Navigation */
  nav: string;
  title: string;
  description: string;
  h1: string;
  markdown: string;
}

const cache = new Map<string, Doc>();

export function doc(lang: Lang, id: DocId): Doc {
  const key = `${lang}/${id}`;
  const known = cache.get(key);
  if (known) return known;
  const text = readFileSync(resolve(__dirname, `${key}.md`), "utf8");
  const parts = /^---\n([\s\S]*?)\n---\n+# (.+)\n([\s\S]*)$/.exec(text);
  if (!parts) throw new Error(`Doku ${key}: Kopf oder Überschrift fehlt`);
  const meta = Object.fromEntries(parts[1]!.split("\n").map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 1).trim()]));
  for (const k of ["nav", "title", "description"]) if (!meta[k]) throw new Error(`Doku ${key}: ${k} fehlt`);
  if (id !== "index" && !/^[a-z0-9-]+$/.test(meta.slug ?? "")) throw new Error(`Doku ${key}: slug fehlt`);
  const made: Doc = { id, slug: meta.slug ?? "", nav: meta.nav!, title: meta.title!, description: meta.description!, h1: parts[2]!, markdown: parts[3]! };
  cache.set(key, made);
  return made;
}

export function docPath(lang: Lang, id: DocId, base: string): string {
  const slug = doc(lang, id).slug;
  return `${base}${lang === "en" ? "" : `${lang}/`}${docsUi[lang].root}/${slug ? `${slug}/` : ""}`;
}

const esc = (t: string): string => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function anchor(text: string): string {
  const plain = text.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return plain.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export type Picture = (img: string, alt: string, caption: string) => string;

/** HTML einer Seite und ihre Zwischenüberschriften. */
export function renderDoc(lang: Lang, id: DocId, base: string, picture: Picture): { html: string; toc: { id: string; text: string }[] } {
  const u = docsUi[lang];
  const toc: { id: string; text: string }[] = [];
  const used = new Set<string>();
  const copyBox = (code: string, copy: boolean): string =>
    `<div class="code"><pre tabindex="0"><code>${esc(code)}</code></pre>${copy ? `<button class="copy" type="button" data-copy>${esc(u.copy)}</button>` : ""}</div>`;
  // ```env <gruppe>: Liste aus env.json, damit Namen und Vorgaben in allen Sprachen gleich sind.
  const envList = (group: string, inline: (text: string) => string): string => {
    const list = envVars[group];
    if (!list) throw new Error(`Doku ${lang}/${id}: unbekannte Variablengruppe ${group}`);
    const w = u.env;
    const code = (t: string) => `<code>${esc(t)}</code>`;
    const unit = (t: string) => (t ? ` ${w.units[t]!}` : "");
    const one = (v: string): string => {
      const span = /^([\d.]*?)\.\.([\d.]*)$/.exec(v);
      if (span) return (span[1] && span[2] ? w.range : span[1] ? w.from : w.upTo).replace("$1", span[1] || span[2]!).replace("$2", span[2]!);
      return envKinds.includes(v as EnvKind) ? w.kinds[v as EnvKind] : code(v);
    };
    const items = list.map(([name, initial, values, by, ...texts]) => {
      if (by && !w.units[by]) throw new Error(`env.json ${name}: Einheit ${by}`);
      const key = anchor(name);
      if (used.has(key)) throw new Error(`env.json: ${name} doppelt`);
      used.add(key);
      const preset = initial === "!" ? w.required : initial === "" ? w.none : `${code(initial)}${/^[\d.]+$/.test(initial) ? unit(by) : ""}`;
      return `<dt id="${key}"><code>${name}</code><a class="anchor" href="#${key}" aria-label="${esc(`${u.link}: ${name}`)}">#</a></dt><dd><p>${inline(texts[["de", "en", "es"].indexOf(lang)]!)}</p><p class="env-values"><span>${w.initial}: ${preset}</span> <span>${w.allowed}: ${values.split("|").map(one).join(` ${w.or} `)}</span></p></dd>`;
    });
    return `<dl class="env">${items.join("")}</dl>\n`;
  };
  const md: Marked = new Marked({
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        const html = this.parser.parseInline(tokens);
        const text = html.replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
        const name = anchor(text);
        if (used.has(name)) throw new Error(`Doku ${lang}/${id}: Überschrift doppelt: ${text}`);
        used.add(name);
        if (depth === 2) toc.push({ id: name, text });
        return `<h${depth} id="${name}">${html}<a class="anchor" href="#${name}" aria-label="${esc(`${u.link}: ${text}`)}">#</a></h${depth}>\n`;
      },
      code({ text, lang: kind }: Tokens.Code) {
        if (kind?.startsWith("env ")) return envList(kind.slice(4), (t) => md.parseInline(t, { async: false }) as string);
        // ```installer: nur die Optionen, der Rest ist überall gleich. Vor der Veröffentlichung nichts zum Kopieren.
        if (kind !== "installer") return copyBox(text, kind !== "text");
        const args = [text.trim(), lang === "de" && !text.includes("--reset") ? "--lang de" : ""].filter(Boolean).join(" ");
        const command = `curl -fsSL ${installUrl} | sudo sh${args ? ` -s -- ${args}` : ""}`;
        return `<div data-installer>${copyBox(command, released)}</div>`;
      },
      blockquote({ tokens }: Tokens.Blockquote) {
        const body = this.parser.parse(tokens);
        const kind = /^<p>\[!(NOTE|TIP|WARNING)\]\s*/.exec(body);
        if (!kind) throw new Error(`Doku ${lang}/${id}: Kasten ohne [!NOTE], [!TIP] oder [!WARNING]`);
        const name = kind[1] as "NOTE" | "TIP" | "WARNING";
        return `<aside class="hint hint-${name.toLowerCase()}"><p><strong>${esc(u.kinds[name])}:</strong> ${body.slice(kind[0].length)}</aside>\n`;
      },
      table({ header, rows }: Tokens.Table) {
        const cells = (list: Tokens.TableCell[], tag: string) => list.map((c) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`).join("");
        return `<div class="table" tabindex="0"><table>${header.some((h) => h.text) ? `<thead><tr>${cells(header, "th")}</tr></thead>` : ""}<tbody>${rows.map((r) => `<tr>${cells(r, "td")}</tr>`).join("")}</tbody></table></div>\n`;
      },
      link({ href, tokens }: Tokens.Link) {
        const html = this.parser.parseInline(tokens);
        const inside = /^doc:([a-z]+)(#[a-z0-9-]+)?$/.exec(href);
        if (inside) {
          if (!docIds.includes(inside[1] as DocId)) throw new Error(`Doku ${lang}/${id}: unbekanntes Kapitel ${href}`);
          return `<a href="${docPath(lang, inside[1] as DocId, base)}${inside[2] ?? ""}">${html}</a>`;
        }
        if (href.startsWith("home#")) return `<a href="${base}${lang === "en" ? "" : `${lang}/`}${href.slice(4)}">${html}</a>`;
        if (!/^(https:\/\/|#)/.test(href)) throw new Error(`Doku ${lang}/${id}: Link ${href}`);
        return `<a href="${esc(href)}"${href.startsWith("https") ? ' rel="noopener"' : ""}>${html}</a>`;
      },
      image({ href, title, text }: Tokens.Image) {
        if (!text || !title) throw new Error(`Doku ${lang}/${id}: Bild ${href} braucht Beschreibung und Unterschrift`);
        return picture(href, text, title);
      },
      html({ text }: Tokens.HTML | Tokens.Tag) {
        throw new Error(`Doku ${lang}/${id}: kein HTML erlaubt: ${text}`);
      },
    },
  });
  // Bilder stehen allein in ihrem Absatz: <figure> gehört nicht in <p>.
  let html = (md.parse(doc(lang, id).markdown, { async: false }) as string).replace(/<p>((?:\s*<figure[\s\S]*?<\/figure>)+)\s*<\/p>/g, (_m, figures: string) =>
    (figures.match(/<figure/g) ?? []).length > 1 ? `<div class="doc-pair">${figures}</div>` : figures,
  );
  if (!released && html.includes("data-installer"))
    html = html.replace("<div data-installer>", () => `<aside class="hint hint-soon"><p>${esc(u.soon)}</p></aside><div data-installer>`);
  return { html, toc };
}
