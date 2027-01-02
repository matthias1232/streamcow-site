/**
 * Rendert die Landingpage zur Build-Zeit zu reinem HTML.
 * Wird nur vom Vite-Plugin (plugins/landing.ts) in Node ausgeführt.
 */
import { about, developer, profiles, siteRepoUrl } from "./content/about";
import { assistants } from "./content/assistants";
import { partnerLinks, telerisingProviders, type TelerisingProvider } from "./content/partners";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { content, langNames, langs } from "./content";
import { guideKeys, guideNav, guides, type GuideKey } from "./content/guides";
import { mcpTools } from "./content/mcp-tools";
import { contact, legal } from "./content/legal";
import { proxmoxUrl, isoBase, isoReady, released, repoUrl, umamiId } from "./content/release";
import { diskDefault, freeProviders, proxmoxCommand, proxmoxSourceUrl, command, installUrl, portNames, sourceUrl, ports, type Choices } from "./installer";
import * as recipes from "./recipes";
import { mediaLang } from "./content/media";
import { providerText } from "./content/provider-text";
import { platformNames } from "./content/platforms";
import { doc, docGroups, docIds, docPath, docsUi, renderDoc, type DocId, type Picture } from "./docs";
import type { Clip, Country, OtherCountry, LandingContent, Lang, RelayStep, Recipe, Shot, Step, TextItem, Way } from "./content/types";

const brandDir = resolve(__dirname, "brand");

/** Kuhkopf inline; Breite/Höhe kommen aus CSS. */
let markCount = 0;
function cowMark(className: string): string {
  markCount += 1;
  return readFileSync(resolve(brandDir, "cow-mark.svg"), "utf8")
    .replaceAll("scm-h", `scm-h${markCount}`)
    .replace(/ width="128" height="128"/, "")
    .replace("<svg ", `<svg class="${className}" aria-hidden="true" focusable="false" `)
    .trim();
}

export function esc(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function pagePath(lang: Lang, base: string): string {
  return lang === "en" ? base : `${base}${lang}/`;
}

const ui = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path class="c-play" d="M8 5v14l11-7z"/><path class="c-pause" d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
  sun: '<svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path class="m1" d="M4 7h16"/><path class="m2" d="M4 12h16"/><path class="m3" d="M4 17h16"/></svg>',
  check: '<svg class="check" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  down: '<svg class="down" viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 4.5 3 3 3-3"/></svg>',
  cup: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 5V3M13 5V3"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
};

/** Szenenbild 3:2 in zwei Größen. */
function scene(base: string, name: string, alt: string): string {
  return `<img class="scene" src="${base}img/${name}.webp" srcset="${base}img/${name}-640.webp 640w, ${base}img/${name}.webp 1200w" sizes="(max-width: 860px) 92vw, 600px" alt="${esc(alt)}" width="1200" height="800" loading="lazy" decoding="async">`;
}

/** Echtes Bildschirmfoto je Sprache; Klick vergrößert (ohne JavaScript öffnet sich die Datei). */
function shot(c: LandingContent, base: string, s: Shot, sizes = "(max-width: 860px) 92vw, 560px"): string {
  const from = s.lang ?? mediaLang(c.lang, s.img);
  const file = `${base}img/s-${from}-${s.img}`;
  const [w, h] = shotSize(from, s.img);
  return `<figure class="shot"><a href="${file}.webp" data-zoom aria-label="${esc(`${c.zoom}: ${s.title}`)}"><img src="${file}.webp" srcset="${file}-720.webp 720w, ${file}.webp ${w}w" sizes="${sizes}" alt="${esc(s.alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"></a><figcaption><strong>${esc(s.title)}</strong> ${esc(s.body)}</figcaption></figure>`;
}

/** Breite und Höhe aus dem WebP-Kopf (verlustbehaftet, VP8), damit nichts springt. */
function shotSize(lang: Lang, name: string): [number, number] {
  const b = readFileSync(resolve(__dirname, `../public/img/s-${lang}-${name}.webp`));
  const at = b.indexOf(Buffer.from([0x9d, 0x01, 0x2a]));
  return [b.readUInt16LE(at + 3) & 0x3fff, b.readUInt16LE(at + 5) & 0x3fff];
}

/** Links auf alle Sprachfassungen, die aktuelle ist markiert. */
/** Adresse einer Themenseite */
export function guidePath(lang: Lang, key: GuideKey, base: string): string {
  return `${pagePath(lang, base)}${guides[key][lang].slug}/`;
}

/** Adresse der Seite über den Entwickler */
export function aboutPath(lang: Lang, base: string): string {
  return `${pagePath(lang, base)}${about[lang].slug}/`;
}

type PathOf = (lang: Lang) => string;

function langLinks(c: LandingContent, base: string, sep = "", path: PathOf = (l) => pagePath(l, base)): string {
  return langs
    .map((l) => `<a href="${path(l)}" hreflang="${l}" lang="${l}"${l === c.lang ? ' aria-current="true"' : ""}>${esc(langNames[l])}</a>`)
    .join(sep);
}

export function header(c: LandingContent, base: string, withNav = true, path?: PathOf): string {
  const n = c.nav;
  const home = pagePath(c.lang, base);
  const links: [string, string][] = [
    ["kodi", n.kodi],
    ["providers", n.providers],
    ["plex", n.plex],
    ["compare", n.compare],
    ["assistant", n.assistant],
    ["web", n.web],
    ["pool", n.pool],
    ["recording", n.recording],
    ["install", n.install],
    ["faq", n.faq],
  ];
  const nav = withNav
    ? `<nav id="site-nav" class="nav" aria-label="${esc(n.menu)}">
        <ul>${links.map(([id, label]) => `<li><a href="#${id}">${esc(label)}</a></li>`).join("")}<li class="nav-docs"><a href="${docPath(c.lang, "index", base)}">${esc(docsUi[c.lang].name)}</a></li><li class="nav-about"><a href="${aboutPath(c.lang, base)}">${esc(about[c.lang].label)}</a></li></ul>
      </nav>`
    : "";
  const menuButton = withNav
    ? `<button class="icon-btn menu-btn" type="button" data-nav-toggle aria-controls="site-nav" aria-expanded="false" aria-label="${esc(n.menu)}">${ui.menu}</button>`
    : "";
  return `<a class="skip" href="#main">${esc(n.skip)}</a>
<header class="topbar">
  <div class="wrap bar">
    <a class="brand" href="${home}" aria-label="${esc(n.home)}">${cowMark("brand-mark")}<span class="wordmark">Stream<span>Cow</span></span></a>
    ${nav}
    <div class="tools">
      <a class="docs-link" href="${docPath(c.lang, "index", base)}">${esc(docsUi[c.lang].name)}</a>
      <details class="lang-menu" data-lang-menu><summary class="lang" title="${esc(n.language)}"><span class="sr">${esc(n.language)}: ${esc(langNames[c.lang])}</span><span aria-hidden="true">${c.lang.toUpperCase()}</span>${ui.down}</summary><div>${langLinks(c, base, "", path)}</div></details>
      <button class="icon-btn" type="button" data-theme-toggle aria-label="${esc(n.theme)}" aria-pressed="false">${ui.sun}${ui.moon}</button>
      ${menuButton}
    </div>
  </div>
</header>`;
}

function hero(c: LandingContent, base: string): string {
  const h = c.hero;
  return `<section class="hero" aria-labelledby="hero-title">
  <div class="wrap hero-text">
    <h1 id="hero-title">${esc(h.title)}</h1>
    <p class="lead">${esc(h.lead)}</p>
    <div class="cta">
      <a class="btn btn-primary" href="#demo">${esc(h.primary)}${ui.arrow}</a>
      <a class="btn btn-ghost" href="#kodi">${esc(h.secondary)}</a>
      <a class="btn btn-ghost" href="#tvheadend">${esc(h.compare)}</a>
    </div>
    <ul class="hero-feats" aria-label="${esc(h.features.title)}">${h.features.items.map((x) => `<li><a href="#${x.to}">${esc(x.label)}</a></li>`).join("")}</ul>
    <p class="hero-status hero-new">${esc(h.assistant.text)} <a href="#assistant">${esc(h.assistant.link)}</a></p>
    <p class="hero-status">${esc(h.devices)}</p>
    <p class="hero-status">${esc(h.status)}${released ? ` <a href="${repoUrl}" rel="noopener">GitHub</a>` : ""} <a href="${docPath(c.lang, "index", base)}">${esc(c.docs.button)}</a></p>
    <p class="hero-status">${esc(about[c.lang].by)} <a href="${aboutPath(c.lang, base)}">${esc(developer)}</a> · <a href="${profiles.github}" rel="noopener">GitHub</a> · <a href="${profiles.coffee}" rel="noopener">${esc(about[c.lang].coffee.short)}</a></p>
  </div>
  <picture class="hero-pic">
    <source media="(max-width: 860px)" srcset="${base}img/hero-mobile.webp" width="900" height="825">
    <img src="${base}img/hero.webp" srcset="${base}img/hero-1280.webp 1280w, ${base}img/hero.webp 1920w" sizes="100vw" alt="${esc(h.imageAlt)}" width="1920" height="1280" fetchpriority="high">
  </picture>
</section>`;
}

/** Für alle, die Tvheadend kennen: was gleich bleibt, was dazukommt und was fehlt. */
function tvheadend(c: LandingContent, base: string): string {
  const t = c.tvheadend;
  return `<section id="tvheadend" class="section" aria-labelledby="tvheadend-title">
  <div class="wrap">
    ${sectionHead("tvheadend", t.title, t.lead)}
    <div class="switch">
      <div class="switch-known"><h3>${esc(t.knownTitle)}</h3><ul>${t.known.map((x) => `<li>${ui.check}<span>${esc(x)}</span></li>`).join("")}</ul></div>
      <div class="switch-new"><h3>${esc(t.newTitle)}</h3><ul>${t.items.map((x) => `<li><h4>${esc(x.title)}</h4><p>${esc(x.body)}</p></li>`).join("")}</ul></div>
    </div>
    <p class="switch-honest">${esc(t.honest)}</p>
    <p class="switch-links"><a href="#compare">${esc(t.links.compare)}</a> <a href="${guidePath(c.lang, "tvheadend", base)}">${esc(t.links.guide)}</a></p>
  </div>
</section>`;
}

/** Aufnahme aus Kodi. Startet per Skript, sobald sie sichtbar ist; ohne JavaScript mit Bedienleiste. */
function clip(c: LandingContent, base: string, v: Clip): string {
  const file = `${base}video/${mediaLang(c.lang, v.name)}-${v.name}`;
  return `<figure class="clip"><div class="tv"><video data-clip src="${file}.mp4" poster="${file}.webp" width="1280" height="720" preload="none" muted loop playsinline controls aria-label="${esc(v.alt)}"></video><button type="button" class="clip-btn" data-clip-toggle data-play="${esc(c.play)}" data-pause="${esc(c.pause)}" aria-label="${esc(c.play)}" hidden>${ui.play}</button></div><figcaption>${esc(v.caption)}</figcaption></figure>`;
}

function demo(c: LandingContent, base: string): string {
  const d = c.demo;
  return `<section id="demo" class="section demo" aria-labelledby="demo-title">
  <div class="wrap">
    ${sectionHead("demo", d.title, d.lead)}
    ${clip(c, base, d.video)}
    ${pointList(d.points, "points-3")}
    ${speed(d.speed)}
  </div>
</section>`;
}

/** Anfang und Länge je Schritt in Prozent: erst nacheinander, dann nebeneinander. Nur ein Schema, keine Messwerte. */
const race = [
  [[0, 22], [22, 24], [46, 30], [76, 24]],
  [[0, 22], [22, 24], [22, 30], [22, 24]],
] as const;

/** Warum das Umschalten schnell ist. */
function speed(s: LandingContent["demo"]["speed"]): string {
  return `<div id="speed" class="speed">
      <div class="high-head"><h3>${esc(s.title)}</h3><p>${esc(s.lead)}</p></div>
      <figure class="race">
        <div class="race-lanes">${race
          .map(
            (steps, lane) => `<div class="${lane ? "race-ours" : ""}"><h4>${esc(s.lanes[lane]!)}</h4><ol>${steps
              .map(([at, len], n) => `<li><span>${esc(s.rows[n]!)}</span><i aria-hidden="true"><b style="left:${at}%;width:${len}%"></b></i></li>`)
              .join("")}</ol></div>`,
          )
          .join("")}</div>
        <figcaption>${esc(s.caption)}</figcaption>
      </figure>
      ${pointList(s.points)}
    </div>`;
}

/** KI-Assistent über MCP: was man sagen kann, Einrichtung je Assistent, was er alles darf. */
function assistant(c: LandingContent, base: string): string {
  const a = c.assistant;
  const s = a.setup;
  return `<section id="assistant" class="section" aria-labelledby="assistant-title">
  <div class="wrap">
    ${sectionHead("assistant", a.title, a.lead)}
    <ul class="talks">${a.talks.map((t) => `<li><p class="say">${esc(t.say)}</p><p class="does">${ui.check}<span>${esc(t.does)}</span></p></li>`).join("")}</ul>
    ${pointList(a.points)}
    <div class="connect">
      <div class="card">
        <h3>${esc(s.title)}</h3>
        <ol class="install-steps">${s.steps.map((x, n) => `<li><h4>${esc(x.title)}</h4><p>${esc(x.body)}</p>${n === 1 ? assistantTabs(c) : ""}</li>`).join("")}</ol>
        <p class="fine">${esc(s.note)}</p>
      </div>
      <div>
        ${shot(c, base, a.shot)}
        <div class="safe"><h3>${esc(a.safeTitle)}</h3><ul>${a.safe.map((x) => `<li>${ui.check}<span>${esc(x)}</span></li>`).join("")}</ul></div>
        <p class="safe-links"><a href="${guidePath(c.lang, "assistant", base)}">${esc(a.guide)}</a><a href="${docPath(c.lang, "assistant", base)}">${esc(a.docs)}</a></p>
      </div>
    </div>
  </div>
</section>`;
}

/** Eintrag je Assistent; umgeschaltet wird allein per CSS (:has), ohne :has stehen alle da. */
function assistantTabs(c: LandingContent): string {
  const s = c.assistant.setup;
  return `<fieldset class="tabs">
      <legend class="sr">${esc(s.client)}</legend>
      ${assistants.map((x, n) => `<label><input type="radio" name="assistant" value="${x.id}" autocomplete="off"${n === 0 ? " checked" : ""}><span>${esc(x.name)}</span></label>`).join("")}
      ${assistants.map((x) => `<div class="tab" data-for="${x.id}"><p>${esc(x.file ? s.file.replace("{file}", x.file) : s.terminal)}</p>${codeBox(x.code, c.install.copy)}</div>`).join("")}
    </fieldset>`;
}

function pointList(points: TextItem[], extra = ""): string {
  return `<ul class="plex-points ${extra}">${points.map((x) => `<li><h3>${esc(x.title)}</h3><p>${esc(x.body)}</p></li>`).join("")}</ul>`;
}

const flags: Record<Country | OtherCountry, string> = {
  de: '<rect width="30" height="7" fill="#000"/><rect y="6.67" width="30" height="7" fill="#d00"/><rect y="13.33" width="30" height="6.67" fill="#ffce00"/>',
  at: '<rect width="30" height="20" fill="#c8102e"/><rect y="6.67" width="30" height="6.67" fill="#fff"/>',
  ch: '<rect width="30" height="20" fill="#da291c"/><path d="M13 4h4v4h4v4h-4v4h-4v-4H9V8h4z" fill="#fff"/>',
  lu: '<rect width="30" height="20" fill="#fff"/><rect width="30" height="6.67" fill="#ef3340"/><rect y="13.33" width="30" height="6.67" fill="#00a3e0"/>',
  nl: '<rect width="30" height="20" fill="#fff"/><rect width="30" height="6.67" fill="#ae1c28"/><rect y="13.33" width="30" height="6.67" fill="#21468b"/>',
  ie: '<rect width="30" height="20" fill="#fff"/><rect width="10" height="20" fill="#169b62"/><rect x="20" width="10" height="20" fill="#ff883e"/>',
  mc: '<rect width="30" height="20" fill="#fff"/><rect width="30" height="10" fill="#ce1126"/>',
  mt: '<rect width="30" height="20" fill="#cf142b"/><rect width="15" height="20" fill="#fff"/><path d="M4 2h2v2h2v2H6v2H4V6H2V4h2z" fill="#96918b"/>',
  cy: '<rect width="30" height="20" fill="#fff"/><path d="M8 9c2-1 4 0 6-2 2 0 4-1 7-3-1 2-2 3-3 4 0 2-3 3-5 3-2 1-5 0-5-2z" fill="#d57800"/><path d="M9 14c3 2 9 2 12 0" stroke="#4e5b31" stroke-width="1.4" fill="none"/>',
  us: '<rect width="30" height="20" fill="#fff"/><path d="M0 .8h30M0 3.8h30M0 6.9h30M0 10h30M0 13.1h30M0 16.2h30M0 19.2h30" stroke="#b22234" stroke-width="1.54"/><rect width="12" height="10.8" fill="#3c3b6e"/>',
};

/** Flagge als SVG: Emoji-Flaggen fehlen unter Windows. */
function flag(code: Country | OtherCountry, className: string): string {
  return `<svg class="${className}" viewBox="0 0 30 20" aria-hidden="true" focusable="false">${flags[code]}</svg>`;
}

/** Drei kurze Zeilen je Anbieter: Untertitel, Videotext und Werbemarken mit dem Kodi-Plugin. */
function textLines(c: LandingContent, name: string): string {
  const x = c.providers.text;
  const has = providerText[name];
  if (!has) throw new Error(`Untertitel/Videotext/Werbemarken fehlen in provider-text.ts: ${name}`);
  const line = (mark: string, label: string, value: string) =>
    `<li><span class="mark" aria-hidden="true">${mark}</span><span>${esc(label)}: ${esc(value)}</span></li>`;
  return `<p class="in-kodi">${esc(x.inKodi)}</p><ul class="text-lines">${line("CC", x.subtitles, has.subtitles === "tracks" ? x.depends : x.fromTeletext)}${line("TXT", x.teletext, x.depends)}${line("AD", x.ads, x.adsState[has.ads])}</ul>`;
}

/** Anbieter, die über das mitgelieferte Telerising dazukommen: Logo, Name, Hinweis. */
function viaTelerising(c: LandingContent, base: string, pick: (x: TelerisingProvider) => boolean): string {
  const p = c.providers;
  const names: Partial<Record<string, string>> = p.others.names;
  return `<ul class="via">${telerisingProviders
    .filter(pick)
    .map(
      (x) => `<li>
          <span class="logo"><img src="${base}img/logo-tr-${x.logo}.webp" alt="" width="144" height="144" loading="lazy" decoding="async">${flag(x.country, "flag flag-small")}</span>
          <div><h4>${esc(x.name)}</h4><p>${names[x.country] ? `${esc(names[x.country] ?? "")} ` : ""}(${esc(p.viaTelerising)})</p></div>
        </li>`,
    )
    .join("")}</ul>`;
}

function providers(c: LandingContent, base: string): string {
  const p = c.providers;
  return `<section id="providers" class="section section-tint" aria-labelledby="providers-title">
  <div class="wrap">
    ${sectionHead("providers", p.title, p.lead)}
    ${pointList(p.points, "provider-points")}
    <p class="text-note"><strong>${esc(p.text.title)}</strong> ${esc(p.text.body)}</p>
    <div class="countries">
      ${p.countries
        .map(
          (land) => `<div>
        <h3>${flag(land.code, "flag")}${esc(land.name)}</h3>
        <ul>${land.items
          .map(
            (it) => `<li>
          <span class="logo"><img src="${base}img/logo-${it.logo}.webp" alt="" width="144" height="144" loading="lazy" decoding="async">${flag(land.code, "flag flag-small")}</span>
          <div><h4>${esc(it.name)}</h4>
          <p>${esc(p.rewind)} ${esc(it.rewind)}</p>${it.extra ? `<p>${esc(it.extra)}</p>` : ""}
          <p class="${it.open ? "is-open" : ""}">${esc(it.open ? p.open : p.widevine)}</p>
          ${textLines(c, it.name)}</div>
        </li>`,
          )
          .join("")}</ul>
        ${viaTelerising(c, base, (x) => x.country === land.code)}
      </div>`,
        )
        .join("")}
    </div>
    <div class="other-countries">
      <h3>${esc(p.others.title)}</h3>
      ${viaTelerising(c, base, (x) => x.country in p.others.names)}
    </div>
    <p class="fine">${esc(p.note)}</p>
    ${partners(c, base)}
    <div id="own-sources" class="beyond">
      <div class="split split-wide-art">
        <div><h3>${esc(p.extrasTitle)}</h3><p class="lead">${esc(p.extrasLead)}</p></div>
        <figure class="art">${scene(base, "patch", p.extrasAlt)}</figure>
      </div>
      <ul class="extras">${p.extras.map((e) => `<li><h4>${esc(e.title)}</h4><p>${esc(e.body)}</p></li>`).join("")}</ul>
      <div class="shots shots-2">${p.shots.map((x) => shot(c, base, x)).join("")}</div>
    </div>
  </div>
</section>`;
}

/** Telerising und easyEPG: im Image vorinstalliert, mit Dank und Links an die Projekte. */
function partners(c: LandingContent, base: string): string {
  const p = c.providers.partners;
  const link = (href: string, label: string) => `<a href="${href}" rel="noopener">${esc(label)}</a>`;
  return `<div class="beyond" id="telerising">
      <h3>${esc(p.title)}</h3>
      <p class="lead">${esc(p.lead)}</p>
      <div class="partners">${p.items
        .map((it, n) => {
          const l = partnerLinks[n];
          return `<div class="card">
          <h4>${esc(it.title)}</h4>
          <p>${esc(it.body)}</p>
          <ul>${it.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          ${shot(c, base, it.shot)}
          <p class="partner-links">${link(l.builds, "GitHub")}${link(l.original, p.original)}${link(l.forum, p.forum)}</p>
        </div>`;
        })
        .join("")}</div>
      <div class="shots shots-2">${p.shots.map((x) => shot(c, base, x)).join("")}</div>
      <div class="partner-extra"><h4>${esc(p.extend.title)}</h4><p>${esc(p.extend.body)}</p><p>${esc(p.thanks)}</p></div>
    </div>`;
}

function plex(c: LandingContent, base: string): string {
  const p = c.plex;
  return `<section id="plex" class="section" aria-labelledby="plex-title">
  <div class="wrap">
    <div class="split split-wide-art plex-head">
      <div>
        <img class="plex-logo" src="${base}img/logo-plex.webp" alt="Plex" width="144" height="144" loading="lazy" decoding="async">
        ${sectionHead("plex", p.title, p.lead)}
      </div>
      <figure class="art">${scene(base, "plex", p.imageAlt)}</figure>
    </div>
    <div class="build">
      <h3>${esc(p.buildTitle)}</h3>
      <ol class="build-steps">${p.build.map((x) => `<li><h4>${esc(x.title)}</h4><p>${esc(x.body)}</p></li>`).join("")}</ol>
    </div>
    <div class="shots shots-2">${p.shots.map((x) => shot(c, base, x)).join("")}</div>
    <ul class="plex-points">${p.points.map((x) => `<li><h3>${esc(x.title)}</h3><p>${esc(x.body)}</p></li>`).join("")}</ul>
    <div class="saving"><h3>${esc(p.savingTitle)}</h3><p>${esc(p.saving)}</p></div>
  </div>
</section>`;
}

function sectionHead(id: string, title: string, lead?: string): string {
  return `<header class="section-head">
      <h2 id="${id}-title">${esc(title)}</h2>
      ${lead ? `<p class="lead">${esc(lead)}</p>` : ""}
    </header>`;
}

function features(c: LandingContent, base: string): string {
  const f = c.features;
  return `<section id="features" class="section" aria-labelledby="features-title">
  <div class="wrap">
    ${sectionHead("features", f.title, f.lead)}
    ${f.groups
      .map(
        (g) => `<div class="feat-group">
      <div class="feat-head"><h3>${esc(g.title)}</h3><p>${esc(g.lead)}</p></div>
      <ul class="feat-list">${g.items.map((it) => `<li><h4>${esc(it.title)}</h4><p>${esc(it.body)}</p></li>`).join("")}</ul>
    </div>`,
      )
      .join("")}
    <div class="shots shots-2 feat-shots">${f.shots.map((x) => shot(c, base, x)).join("")}</div>
  </div>
</section>`;
}

const mark = {
  yes: '<svg class="m m-yes" viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10.5 4 4 8-9"/></svg>',
  part: '<svg class="m m-part" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12"/></svg>',
  no: '<svg class="m m-no" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>',
};

function compare(c: LandingContent): string {
  const v = c.compare;
  const cell = (col: string, [tone, text]: [keyof typeof mark, string]) =>
    `<td data-col="${col}" class="is-${tone}">${mark[tone]}<span><span class="sr">${esc(v.tones[tone])}${text ? ": " : ""}</span>${esc(text)}</span></td>`;
  return `<section id="compare" class="section section-tint" aria-labelledby="compare-title">
  <div class="wrap">
    ${sectionHead("compare", v.title, v.lead)}
    <div class="versus-cols" aria-hidden="true"><span></span><span>Tvheadend</span><span>StreamCow</span></div>
    ${v.groups
      .map(
        (g) => `<details class="versus-group" open><summary><h3>${esc(g.title)}</h3><span class="plus" aria-hidden="true"></span></summary>
      <table class="versus">
        <thead class="sr"><tr><td></td><th scope="col">Tvheadend</th><th scope="col">StreamCow</th></tr></thead>
        <tbody>${g.rows.map(([k, x, y]) => `<tr><th scope="row">${esc(k)}</th>${cell("Tvheadend", x)}${cell("StreamCow", y)}</tr>`).join("")}</tbody>
      </table></details>`,
      )
      .join("")}
    <p class="verdict"><span>${esc(v.pickOther)}</span> <strong>${esc(v.pickUs)}</strong></p>
    <p class="fine">${esc(v.note)}</p>
  </div>
</section>`;
}

/** Dieselben Zeichen wie im Programm von Kodi: grüner und blauer Punkt, rotes Schloss. */
const archiveMark = {
  watch: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="#22b14c"/></svg>',
  record: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="#2b8fe0"/></svg>',
  locked: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#ff6b62" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2" fill="#ff6b62"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
};

/** Die Aushängeschilder des Add-ons: Rewind-Leiste, Archiv im Programm, Videotext und Untertitel, Verbindungstest, Anzeige rechts oben, Limit-Hinweis. */
function highlights(c: LandingContent, base: string): string {
  const { rewind: r, archive: a, teletext: x, audio, formats, test: t, corner: o, limit: l, live } = c.kodi.highlights;
  const list = (items: string[]) => `<ul class="dots">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const keys = (title: string, items: [string, string][]) => `<div><h4>${esc(title)}</h4>
        <dl class="keys">${items.map(([k, does]) => `<div><dt>${k.split(" ").map((y) => `<kbd>${esc(y)}</kbd>`).join("")}</dt><dd>${esc(does)}</dd></div>`).join("")}</dl></div>`;
  const head = (title: string, lead: string) => `<div class="high-head"><h3>${esc(title)}</h3><p>${esc(lead)}</p></div>`;
  return `<div id="rewind" class="high">
      ${head(r.title, r.lead)}
      <div class="high-main">
        ${clip(c, base, r.video)}
        ${keys(r.keysTitle, r.keys)}
      </div>
      <div class="strips">${r.shots.map((x) => shot(c, base, x, "(max-width: 760px) 92vw, 860px")).join("")}</div>
      ${list(r.points)}
      <div id="ad-breaks" class="ad-breaks">
        <h4>${esc(r.ads.title)}</h4>
        <p>${esc(r.ads.lead)}</p>
        <div class="strips">${r.ads.shots.map((x) => shot(c, base, x, "(max-width: 760px) 92vw, 860px")).join("")}</div>
        ${list(r.ads.points)}
        <p class="ad-links"><a href="#providers">${esc(r.ads.links.providers)}</a> <a href="${guidePath(c.lang, "timeshift", base)}">${esc(r.ads.links.guide)}</a></p>
      </div>
    </div>
    <div id="archive" class="high">
      ${head(a.title, a.lead)}
      <ul class="legend">${a.legend.map((x) => `<li class="legend-${x.kind}">${archiveMark[x.kind]}<div><h4>${esc(x.title)}</h4><p>${esc(x.body)}</p></div></li>`).join("")}</ul>
      <div class="shots shots-2">${a.shots.map((x) => shot(c, base, x)).join("")}</div>
      ${list(a.points)}
    </div>
    <div id="teletext" class="high">
      ${head(x.title, x.lead)}
      <div class="high-main">
        ${clip(c, base, x.video)}
        ${keys(x.keysTitle, x.keys)}
      </div>
      ${list(x.points)}
      <div id="subtitles" class="subs">
        <div><h4>${esc(x.subs.title)}</h4><p>${esc(x.subs.lead)}</p>${list(x.subs.points)}</div>
        ${shot(c, base, x.shot, "(max-width: 960px) 92vw, 660px")}
      </div>
    </div>
    <div id="audio" class="high high-text">
      ${head(audio.title, audio.lead)}
      ${list(audio.points)}
    </div>
    <div id="formats" class="high">
      ${head(formats.title, formats.lead)}
      <dl class="tunes tunes-3">${formats.items.map((x) => `<div><dt>${esc(x.title)}</dt><dd>${esc(x.body)}</dd></div>`).join("")}</dl>
    </div>
    <div id="connection" class="high">
      ${head(t.title, t.lead)}
      <ol class="test-steps">${t.steps.map((x) => `<li><h4>${esc(x.title)}</h4><p>${esc(x.body)}</p></li>`).join("")}</ol>
      <div class="shots shots-2">${t.shots.map((x) => shot(c, base, x)).join("")}</div>
      <dl class="tunes">${t.settings.map(([k, x]) => `<div><dt>${esc(k)}</dt><dd>${esc(x)}</dd></div>`).join("")}</dl>
    </div>
    <div id="source" class="high high-corner">
      <div>${head(o.title, o.lead)}${list(o.points)}</div>
      <div class="corner"><p class="corner-line" aria-hidden="true"><span>3h 0m</span><i>·</i><span>Zattoo AT</span></p>
        <ol>${o.labels.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
        ${shot(c, base, o.shot)}</div>
    </div>
    <div id="limit" class="high">
      ${head(l.title, l.lead)}
      <div class="notice">${shot(c, base, l.shot, "(max-width: 1200px) 92vw, 1100px")}</div>
      ${list(l.points)}
      <div id="live" class="aside"><h4>${esc(live.title)}</h4><p>${esc(live.lead)}</p></div>
    </div>`;
}

/** Rundgang durch das Kodi-Add-on, je Kapitel ein Text und die passenden Bildschirmfotos. */
function kodi(c: LandingContent, base: string): string {
  const k = c.kodi;
  return `<section id="kodi" class="section section-night" aria-labelledby="kodi-title">
  <div class="wrap">
    ${sectionHead("kodi", k.title, k.lead)}
    <div class="inside">
      <h3>${esc(k.overview.title)}</h3>
      <div class="inside-groups">${k.overview.groups
        .map((g) => `<div><h4>${esc(g.title)}</h4><ul>${g.items.map((x) => `<li><h5><a href="#${x.to}">${esc(x.title)}</a></h5><p>${esc(x.body)}</p></li>`).join("")}</ul></div>`)
        .join("")}</div>
    </div>
    ${highlights(c, base)}
    ${k.chapters
      .map(
        (ch) => `<div id="${ch.id}" class="chapter">
      <div class="chapter-text"><h3>${esc(ch.title)}</h3><p>${esc(ch.lead)}</p>${ch.points.length ? `<ul>${ch.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>
      <div class="shots shots-${ch.shots.length}">${ch.shots.map((x) => shot(c, base, x, ch.shots.length === 1 ? "(max-width: 860px) 92vw, 1100px" : undefined)).join("")}</div>
    </div>`,
      )
      .join("")}
    <p class="speaks"><strong>${esc(k.languages.title)}</strong> ${esc(k.languages.body)}</p>
    <div class="shots shots-3 tongues">${k.languages.shots.map((x) => shot(c, base, x, "(max-width: 860px) 92vw, 370px")).join("")}</div>
    <p class="fine">${esc(k.note)}</p>
  </div>
</section>`;
}

/** Seite für Zuschauer: Webplayer am Rechner und am Handy, dazu Programm, Geräte und Downloads. */
function web(c: LandingContent, base: string): string {
  const w = c.web;
  return `<section id="web" class="section section-tint" aria-labelledby="web-title">
  <div class="wrap">
    ${sectionHead("web", w.title, w.lead)}
    <div class="web-main">${shot(c, base, w.main, "(max-width: 1200px) 92vw, 1160px")}</div>
    <div class="shots shots-2">${w.player.map((x) => shot(c, base, x)).join("")}</div>
    <ul class="plex-points web-points">${w.points.map((x) => `<li><h3>${esc(x.title)}</h3><p>${esc(x.body)}</p></li>`).join("")}</ul>
    <div class="phones">
      <div><h3>${esc(w.phoneTitle)}</h3><p>${esc(w.phoneLead)}</p></div>
      <div class="phone-shots">${w.phone.map((x) => shot(c, base, x, "(max-width: 760px) 70vw, 260px")).join("")}</div>
    </div>
    <h3 class="web-more">${esc(w.moreTitle)}</h3>
    <div class="shots shots-3">${w.more.map((x) => shot(c, base, x, "(max-width: 760px) 92vw, 370px")).join("")}</div>
    <p class="fine">${esc(w.note)}</p>
  </div>
</section>`;
}

/** Offene Schnittstelle: Swagger UI zum Ausprobieren, ReDoc zum Nachlesen, beide auf dem eigenen Server. */
function api(c: LandingContent, base: string): string {
  const a = c.api;
  return `<section id="api" class="section" aria-labelledby="api-title">
  <div class="wrap">
    ${sectionHead("api", a.title, a.lead)}
    <div class="shots shots-2">${a.shots.map((x) => shot(c, base, x)).join("")}</div>
    <ul class="plex-points">${a.points.map((x) => `<li><h3>${esc(x.title)}</h3><p>${esc(x.body)}</p></li>`).join("")}</ul>
    <p class="fine"><a href="${docPath(c.lang, "internals", base)}">${esc(a.docs)}</a></p>
  </div>
</section>`;
}

/** Ablauf eines Wechsels als Kette mit Pfeilen. */
function relay(steps: RelayStep[], label: string, extra = ""): string {
  return `<ol class="relay ${extra}" aria-label="${esc(label)}">${steps.map((r) => `<li class="relay-${r.state}"><span class="relay-name">${esc(r.name)}</span><span class="relay-state">${esc(r.text)}</span></li>`).join("")}</ol>`;
}

function pool(c: LandingContent, base: string): string {
  const p = c.pool;
  const h = p.hdcp;
  return `<section id="pool" class="section" aria-labelledby="pool-title">
  <div class="wrap">
    <div class="split">
      <figure class="art">${scene(base, "barn", p.imageAlt)}</figure>
      <div>${sectionHead("pool", p.title, p.lead)}</div>
    </div>
    ${relay(p.relay, p.relayTitle)}
    <ul class="plex-points">${p.points.map((x) => `<li><h3>${esc(x.title)}</h3><p>${esc(x.body)}</p></li>`).join("")}</ul>
    <div class="shots shots-2">${p.shots.map((x) => shot(c, base, x)).join("")}</div>
    <div id="hdcp" class="hdcp">
      <h3>${esc(h.title)}</h3>
      <p class="lead">${esc(h.lead)}</p>
      ${relay(h.steps, h.stepsTitle, "relay-3")}
      <ul class="dots">${h.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <p>${esc(h.honest)} <a href="#connection">${esc(h.link)}</a></p>
    </div>
  </div>
</section>`;
}

function recording(c: LandingContent, base: string): string {
  const r = c.recording;
  return `<section id="recording" class="section section-tint" aria-labelledby="recording-title">
  <div class="wrap">
    ${sectionHead("recording", r.title, r.lead)}
    <table class="can">
      <caption class="sr">${esc(r.caption)}</caption>
      <thead><tr><td></td>${r.cols.map((x) => `<th scope="col">${esc(x)}</th>`).join("")}</tr></thead>
      <tbody>${r.rows
        .map(
          ([k, ...cells]) =>
            `<tr><th scope="row">${esc(k)}</th>${cells.map(([tone, text], i) => `<td data-col="${esc(r.cols[i]!)}" class="is-${tone}">${mark[tone]}<span>${esc(text)}</span></td>`).join("")}</tr>`,
        )
        .join("")}</tbody>
    </table>
    <div class="shots shots-3">${r.shots.map((x) => shot(c, base, x, "(max-width: 860px) 92vw, 370px")).join("")}</div>
    <p class="fine">${esc(r.note)}</p>
  </div>
</section>`;
}

function network(c: LandingContent, base: string): string {
  const n = c.network;
  return `<section id="network" class="section" aria-labelledby="network-title">
  <div class="wrap">
    ${sectionHead("network", n.title, n.lead)}
    <dl class="routes">${n.routes.map((r) => `<div><dt>${esc(r.title)}</dt><dd>${esc(r.body)}</dd><dd class="via">${esc(r.via)}</dd></div>`).join("")}</dl>
    <div class="shots shots-2">${n.shots.map((x) => shot(c, base, x)).join("")}</div>
    <ul class="plex-points">${n.points.map((x) => `<li><h3>${esc(x.title)}</h3><p>${esc(x.body)}</p></li>`).join("")}</ul>
  </div>
</section>`;
}

/** Lizenzweg als Ablauf mit drei Spuren: Gerät, StreamCow, Anbieter. */
function how(c: LandingContent): string {
  const h = c.how;
  return `<section id="how" class="section section-tint" aria-labelledby="how-title">
  <div class="wrap">
    ${sectionHead("how", h.title, h.lead)}
    <div class="flow">
      <div class="flow-lanes" aria-hidden="true">${h.lanes.map((l) => `<span>${esc(l)}</span>`).join("")}</div>
      <ol>${h.steps
        .map(
          (s) => `<li class="f-${s.from}-${s.to}"><div class="flow-arrow" aria-hidden="true"></div><div class="flow-text"><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p></div></li>`,
        )
        .join("")}</ol>
    </div>
    <ul class="flow-facts">${h.facts.map((x) => `<li>${ui.check}<span>${esc(x)}</span></li>`).join("")}</ul>
    <p class="note">${esc(h.note)}</p>
  </div>
</section>`;
}

/** Geräteliste in zwei Stufen; leere Stufen fallen weg. Daten: content/platforms.ts */
function platformLists(c: LandingContent): string {
  const p = c.devices.platforms;
  const card = (status: "used" | "likely") => {
    const names = platformNames(status, c.lang);
    return names.length
      ? `<div class="card platform-${status}"><h4>${esc(p[status].title)}</h4><p>${esc(p[status].body)}</p><ul>${names.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`
      : "";
  };
  return `<div id="platforms" class="wrap platforms">
    <h3>${esc(p.title)}</h3>
    <p class="lead">${esc(p.lead)}</p>
    <div class="platform-grid">${card("used")}${card("likely")}</div>
    <p class="platform-never">${esc(p.never)}</p>
    <p class="fine">${esc(p.note)}</p>
  </div>`;
}

function devices(c: LandingContent, base: string): string {
  const d = c.devices;
  return `<section id="devices" class="section section-tint" aria-labelledby="devices-title">
  <div class="wrap split split-wide-art">
    <div>
      ${sectionHead("devices", d.title, d.lead)}
      <ul class="device-list">
        ${d.items
          .map(
            (it) => `<li><h3>${esc(it.title)}</h3><p>${esc(it.body)}</p><p class="badge badge-${it.tone}">${it.tone === "yes" ? ui.check : ""}${esc(it.badge)}</p></li>`,
          )
          .join("")}
      </ul>
    </div>
    <figure class="art">${scene(base, "living", d.imageAlt)}</figure>
  </div>
  ${platformLists(c)}
</section>`;
}

function codeBox(code: string, copy: string, attrs = ""): string {
  return `<div class="code"${attrs}><pre tabindex="0"><code>${esc(code)}</code></pre><button class="copy" type="button" data-copy>${esc(copy)}</button></div>`;
}

/** Formular für Befehl und ISO; main.ts baut den Befehl bei jeder Eingabe neu, vm.ts das ISO. */
const plain = 'autocomplete="off" autocapitalize="none" spellcheck="false"';
const vmShown = !released || isoReady;

function builderForm(c: LandingContent): string {
  const b = c.install.builder;
  const v = b.vm;
  const u = b.setup;
  const k = b.compose;
  const field = (name: string, label: string, attrs = "", hint = "", box = "", way = "") => `<label class="${box}"${way && ` data-way="${way}"`}>${esc(label)}
      <input name="${name}" type="text" ${plain} ${attrs} aria-describedby="${hint ? `${name}-hint ` : ""}builder-problem">
      ${hint ? `<small id="${name}-hint">${esc(hint)}</small>` : ""}
    </label>`;
  const hours = Array.from({ length: 24 }, (_, h) => {
    const at = (n: number) => `${String(n % 24).padStart(2, "0")}:00`;
    return `<option value="${h}"${h === 3 ? " selected" : ""}>${at(h)} – ${at(h + 2)}</option>`;
  }).join("");
  // Dieselben Felder für VM und Container, die Texte unterscheiden sich an wenigen Stellen.
  const both = (vmText: string, lxcText: string, autoText: string) =>
    `<span data-way="vm">${esc(vmText)}</span><span data-way="lxc">${esc(lxcText)}</span><span data-way="auto">${esc(autoText)}</span>`;
  const select = (name: string, label: string, options: Record<string, string>, way = "", box = "") => `<label class="${box}"${way && ` data-way="${way}"`}>${esc(label)}
        <select name="${name}" autocomplete="off">${Object.entries(options)
          .map(([value, text], n) => `<option value="${esc(value)}"${n ? "" : " selected"}>${esc(text)}</option>`)
          .join("")}</select>
      </label>`;
  const d = recipes.composeDefaults;
  const vm = `<div class="wide group" data-way="vm lxc auto">
      <p class="fine wide">${both(v.needs, b.lxc.needs, u.needs)}</p>
      ${select("system", u.system, u.systems, "auto", "wide")}
      ${field("hostname", v.hostname, 'value="streamcow"', "", "wide")}
      <label class="wide">${esc(v.network)}
        <select name="network" autocomplete="off">
          <option value="dhcp" selected>${esc(v.dhcp)}</option>
          <option value="fixed">${esc(v.fixed)}</option>
        </select>
      </label>
      <div class="wide group" data-fixed hidden>
        ${field("address", v.address, 'placeholder="192.168.1.50/24"')}
        ${field("gateway", v.gateway, 'placeholder="192.168.1.1"')}
      </div>
      ${field("dns", v.dns, 'placeholder="192.168.1.1, 9.9.9.9"', v.dnsHint)}
      ${field("ntp", v.ntp, 'placeholder="ptbtime1.ptb.de"', v.ntpHint, "", "vm")}
      ${field("disk", b.lxc.disk, `inputmode="numeric" maxlength="5" value="${diskDefault}"`, "", "", "lxc")}
      ${select("keyboard", u.keyboard, u.keyboards, "auto")}
      <label data-way="vm lxc">${esc(v.hour)}
        <select name="updateHour" autocomplete="off" aria-describedby="hour-hint">${hours}</select>
      </label>
      <p class="fine wide" id="hour-hint" data-way="vm lxc">${esc(v.hourHint)}</p>
      ${field("user", u.user, 'value="streamcow"', "", "", "auto")}
      ${field("password", u.password, "", u.passwordHint, "", "auto")}
      <div class="wide">
        <label>${both(v.keys, b.lxc.keys, u.keys)}
          <textarea name="keys" rows="3" wrap="off" ${plain} placeholder="ssh-ed25519 AAAA…" aria-describedby="keys-hint builder-problem"></textarea>
        </label>
        <small id="keys-hint">${esc(v.keysHint)}</small>
        <label class="file">${esc(v.keysFile)}<input type="file" accept=".pub,text/plain" multiple data-keys-file></label>
        <p class="fine" data-no-key>${both(v.noKey, b.lxc.noKey, u.noKey)}</p>
      </div>
    </div>`;
  const compose = `<div class="wide group" data-way="compose">
      <p class="fine wide">${esc(k.needs)}</p>
      ${field("dir", k.dir, `value="${d.dir}"`, "", "wide")}
      ${select("storage", k.storage, { volumes: k.volumes, folder: k.folder }, "", "wide")}
      ${field("data", k.data, `value="${d.dir}/data" disabled`, "", "wide data-folder")}
      ${field("recordings", k.recordings, 'placeholder="/mnt/tv"', k.recordingsHint, "wide")}
      ${select("secrets", k.secrets, { file: k.file, inline: k.inline }, "", "wide")}
      ${field("envFile", k.envFile, `value="${d.envFile}"`, "", "wide")}
    </div>`;
  const problems = { ...b.problems, ...v.problems };
  return `<form class="builder" data-builder data-problems="${esc(JSON.stringify(problems))}" novalidate>
    ${vm}${compose}
    ${select("engine", b.engine, b.engines, "linux auto compose", "wide")}
    <label class="wide" data-way="vm lxc auto compose">${esc(v.timezone)}
      <select name="timezone" autocomplete="off"><option selected>Europe/Berlin</option></select>
    </label>
    <label class="wide">${esc(b.host)}
      <input name="host" type="text" ${plain} inputmode="url" placeholder="tv.example.org" aria-describedby="host-hint builder-problem">
      <small id="host-hint"><span data-way="linux vm lxc auto">${esc(b.hostHint)}</span><span data-way="compose">${esc(k.hostHint)}</span></small>
    </label>
    <label class="wide">${esc(b.tls)}
      <select name="tls" autocomplete="off" aria-describedby="tls-hint">
        <option value="selfsigned" selected>${esc(b.selfsigned)}</option>
        <option value="letsencrypt">${esc(b.letsencrypt)}</option>
      </select>
    </label>
    <div class="wide" data-letsencrypt hidden>
      <p class="fine" id="tls-hint">${esc(b.letsencryptHint)}</p>
      <label>${esc(b.email)}
        <input name="email" type="email" ${plain} aria-describedby="builder-problem">
      </label>
    </div>
    <fieldset class="wide">
      <legend>${esc(b.ports)}</legend>
      ${portNames
        .map(
          (name) => `<label>${esc(b.port[name])}
        <input name="${name}" type="text" inputmode="numeric" maxlength="5" value="${ports[name]}" autocomplete="off" aria-describedby="builder-problem">
      </label>`,
        )
        .join("")}
    </fieldset>
    <fieldset class="wide providers">
      <legend>${esc(b.providers)}</legend>
      ${Object.entries(freeProviders)
        .map(([key, name]) => `<label><input type="checkbox" name="providers" value="${key}" autocomplete="off">${esc(name)}</label>`)
        .join("")}
      <small>${esc(b.providersHint)}</small>
    </fieldset>
    <p class="problem wide" id="builder-problem" role="alert" hidden></p>
    <p class="fine wide">${esc(b.local)}</p>
  </form>`;
}

const locked = (c: LandingContent): string =>
  `<button class="btn btn-primary locked" type="button" disabled>${esc(c.install.builder.locked)}</button>`;

function commandBox(c: LandingContent): string {
  const b = c.install.builder;
  const from = installUrl;
  const code = command(null, c.lang, from);
  // Vor der Veröffentlichung nur zum Ansehen: Der Befehl und die Links liefen ins Leere.
  if (!released) return `<div class="code" data-command="${from}"><pre tabindex="0"><code>${esc(code)}</code></pre></div>${locked(c)}`;
  return `${codeBox(code, c.install.copy, ` data-command="${from}"`)}
    <p class="fine"><a href="${sourceUrl}" rel="noopener">${esc(b.source)}</a> · <a href="${repoUrl}#readme" rel="noopener">${esc(b.docs)}</a></p>`;
}

/** Adresse einer Datei im Release. Vor der Veröffentlichung nur zum Ansehen, wie der Befehl. */
function fileUrl(c: LandingContent, file: string, label: string): string {
  const url = `${isoBase}/${file}`;
  const box = released && isoReady ? codeBox(url, c.install.copy) : `<div class="code"><pre tabindex="0"><code>${esc(url)}</code></pre></div>`;
  return `<div data-file="${file}"><strong>${esc(label)}</strong>${box}</div>`;
}

/** Befehl für die Shell des Proxmox-Hosts, mit denselben Angaben wie die VM. */
function proxmoxBox(c: LandingContent): string {
  const code = proxmoxCommand(null, null, c.lang, proxmoxUrl);
  if (!released || !isoReady) return `<div class="code" data-proxmox="${proxmoxUrl}"><pre tabindex="0"><code>${esc(code)}</code></pre></div>${locked(c)}`;
  return `${codeBox(code, c.install.copy, ` data-proxmox="${proxmoxUrl}"`)}
    <p class="fine"><a href="${proxmoxSourceUrl}" rel="noopener">${esc(c.install.builder.source)}</a></p>`;
}

/** Das ISO von GitHub, dahinter liegt immer die neueste Fassung. */
function originalBox(c: LandingContent): string {
  const v = c.install.builder.vm;
  if (!released || !isoReady) return `<div class="file-urls">${fileUrl(c, "streamcow-vm.iso", v.x86)}${fileUrl(c, "streamcow-vm-arm.iso", v.arm)}</div>${locked(c)}`;
  const link = (file: string, label: string) => `<a class="btn btn-primary" href="${isoBase}/${file}.iso" rel="noopener" data-original="${file}">${esc(label)}</a>`;
  return `<p class="originals">${link("streamcow-vm", v.x86)}${link("streamcow-vm-arm", v.arm)}</p>`;
}

/** Heruntergeladenes ISO wählen und mit den Angaben neu speichern: GitHub lässt andere Websites Dateien nicht laden. */
function isoBox(c: LandingContent): string {
  const v = c.install.builder.vm;
  if (!released || !isoReady) return `${locked(c)}<p class="fine">${esc(v.about)}</p>`;
  const say = { chosen: v.chosen, ready: v.ready, wrong: v.wrong, short: v.short, failed: v.failed };
  return `<label class="file">${esc(v.choose)}<input type="file" accept=".iso" data-iso-file aria-describedby="iso-status"></label>
    <p class="fine" role="status" id="iso-status" data-iso-status>${esc(v.about)}</p>
    <button class="btn btn-primary" type="button" data-iso data-say="${esc(JSON.stringify(say))}" disabled>${esc(v.download)}</button>`;
}

/** Adressen des Proxmox-Templates. Sie bleiben gleich, dahinter liegt immer die neueste Fassung. */
function templateBox(c: LandingContent): string {
  const t = c.install.builder.template;
  const urls = fileUrl(c, "streamcow-proxmox.tar.zst", t.x86) + fileUrl(c, "streamcow-proxmox-arm.tar.zst", t.arm);
  return `<div class="file-urls">${urls}</div>${released && isoReady ? "" : locked(c)}`;
}

/** Beispiel ohne Skript; im Browser ersetzt main.ts es bei jeder Eingabe. */
const sample: Choices = {
  host: recipes.sampleHost, tls: "selfsigned", email: "", ports: Object.fromEntries(portNames.map((n) => [n, String(ports[n])])) as Choices["ports"],
};

/** Ausgabe eines Formulars mit Kopierknopf, vor der Veröffentlichung nur zum Ansehen. */
function outputBox(c: LandingContent, name: string, code: string): string {
  const attrs = ` data-out="${name}"`;
  return released ? codeBox(code, c.install.copy, attrs) : `<div class="code"${attrs}><pre tabindex="0"><code>${esc(code)}</code></pre></div>`;
}

const saveButton = (what: string, label: string): string => `<button class="btn btn-primary" type="button" data-save="${what}" disabled>${esc(label)}</button>`;

function recipeBox(c: LandingContent, what: Recipe): string {
  const o = recipes.composeDefaults;
  const s = recipes.sampleSecrets;
  const k = c.install.builder.compose;
  const text = {
    compose: () => recipes.composeFile(sample, o, s, []),
    env: () => recipes.envText(s),
    start: () => recipes.startCommands(o),
    update: () => recipes.updateCommands(o),
    backup: () => recipes.backupCommands(o),
    restore: () => recipes.restoreCommands(o),
  }[what]();
  const more = what === "compose" ? (released ? saveButton("compose", k.download) : locked(c)) : what === "env" && released ? `<button class="btn btn-ghost" type="button" data-renew>${esc(k.renew)}</button>` : "";
  return outputBox(c, what, text) + more;
}

/** Datei für das unbeaufsichtigte Linux, als Text und als kleines ISO */
function setupBox(c: LandingContent): string {
  const u = c.install.builder.setup;
  return `${outputBox(c, "setup", "…")}${released ? saveButton("setup", u.download) : locked(c)}<p class="fine">${esc(u.about)}</p>`;
}

/** Auswahl zwischen den Wegen; umgeschaltet wird allein per CSS (:has). */
function wayChoice(c: LandingContent): string {
  const w = c.install.builder.ways;
  const shown: Way[] = vmShown ? ["linux", "vm", "lxc", "auto", "compose"] : ["linux", "auto", "compose"];
  const way = (value: Way) => `<label>
      <input type="radio" name="way" value="${value}" form="none" autocomplete="off"${value === "linux" ? " checked" : ""}>
      <span><strong>${esc(w[value].title)}</strong><small>${esc(w[value].body)}</small></span>
    </label>`;
  return `<fieldset class="ways" data-ways>
    <legend>${esc(w.label)}</legend>
    ${shown.map(way).join("")}
  </fieldset>`;
}

function stepList(steps: Step[], c: LandingContent, base: string): string {
  const { copy } = c.install;
  const slots = { form: builderForm, command: commandBox, original: originalBox, iso: isoBox, proxmox: proxmoxBox, template: templateBox, setup: setupBox };
  const slot = (s: NonNullable<Step["slot"]>) => (s in slots ? slots[s as keyof typeof slots](c) : recipeBox(c, s as Recipe));
  const code = (text: string) =>
    `<div class="commands">${text
      .split("\n\n")
      .map((t) => (released ? codeBox(t, copy) : `<div class="code"><pre tabindex="0"><code>${esc(t)}</code></pre></div>`))
      .join("")}</div>`;
  return `<ol class="install-steps">
    ${steps
      .filter((s) => vmShown || (s.way !== "vm" && s.way !== "lxc"))
      .map(
        (s) => `<li${s.way ? ` data-way="${s.way}"` : ""}${s.slot === "env" ? " data-env-step" : ""}>
      <h4>${esc(s.title)}</h4>
      <p>${esc(s.body)}</p>
      ${s.code ? code(s.code) : ""}${s.slot ? slot(s.slot) : ""}${s.guide ? `<p class="step-guide"><a href="${docPath(c.lang, s.guide, base)}">${esc(c.install.builder.guides[s.guide])}</a></p>` : ""}
    </li>`,
      )
      .join("")}
  </ol>`;
}

function install(c: LandingContent, base: string): string {
  const i = c.install;
  return `<section id="install" class="section" aria-labelledby="install-title" data-copied="${esc(i.copied)}">
  <div class="wrap">
    ${sectionHead("install", i.title, i.lead)}
    <p class="note${released ? "" : " note-soon"}">${released ? "" : `<strong>${esc(i.builder.soon)}</strong> `}${esc(i.status)}</p>
    <div class="install-grid">
      <div class="card install-main">
        <h3>${esc(i.serverTitle)}</h3>
        ${wayChoice(c)}
        ${stepList(i.server, c, base)}
      </div>
      <div class="install-side">
        <div class="card">
          <h3>${esc(i.pluginTitle)}</h3>
          ${stepList(i.plugin, c, base)}
          <p class="fine">${esc(i.pluginNote)}</p>
        </div>
        <div class="card install-docs">
          <h3>${esc(c.docs.title)}</h3>
          <p>${esc(c.docs.body)}</p>
          <ul>${docLinks(c.lang, base, ["install", "start", "access", "providers", "kodi", "trouble"])}</ul>
          <p><a class="btn btn-ghost" href="${docPath(c.lang, "index", base)}">${esc(c.docs.button)}</a></p>
        </div>
        <div class="card">
          <h3>${esc(i.portsTitle)}</h3>
          <dl class="ports">${i.ports.map((p) => `<div><dt>${esc(p.port)}</dt><dd>${esc(p.body)}</dd></div>`).join("")}</dl>
        </div>
        <div class="card coffee">${coffee(c.lang)}</div>
      </div>
    </div>
  </div>
</section>`;
}

function faqList(items: { q: string; a: string }[]): string {
  return `<div class="faq">${items
    .map(
      (it, n) =>
        `<details${n === 0 ? " open" : ""}><summary><span>${esc(it.q)}</span><span class="plus" aria-hidden="true"></span></summary><p>${esc(it.a)}</p></details>`,
    )
    .join("")}</div>`;
}

function faq(c: LandingContent): string {
  const f = c.faq;
  return `<section id="faq" class="section section-tint" aria-labelledby="faq-title">
  <div class="wrap narrow">
    ${sectionHead("faq", f.title)}
    ${faqList(f.items)}
  </div>
</section>`;
}

function guideLinks(c: LandingContent, base: string, except?: GuideKey): string {
  return guideKeys
    .filter((k) => k !== except)
    .map((k) => `<li><a href="${guidePath(c.lang, k, base)}">${esc(guides[k][c.lang].label)}</a></li>`)
    .join("");
}

function docLinks(lang: Lang, base: string, ids: readonly DocId[]): string {
  return ids.map((id) => `<li><a href="${docPath(lang, id, base)}">${esc(doc(lang, id).nav)}</a></li>`).join("");
}

/** Bitte um Unterstützung: nur ein Link, nichts wird von dort geladen. */
function coffee(lang: Lang, level: "h2" | "h3" = "h3"): string {
  const x = about[lang].coffee;
  return `<${level}>${esc(x.title)}</${level}>
          <p>${esc(x.body)}</p>
          <p><a class="btn btn-coffee" href="${profiles.coffee}" rel="noopener">${ui.cup}${esc(x.button)}</a></p>`;
}

/** Seite über den Entwickler */
export function aboutPage(c: LandingContent, base: string): string {
  const a = about[c.lang];
  const home = pagePath(c.lang, base);
  const found: [string, string][] = [
    [profiles.github, a.find.github],
    [profiles.linkedin, a.find.linkedin],
    [profiles.x, a.find.x],
    ...(released ? [[repoUrl, "StreamCow"] as [string, string]] : []),
    [siteRepoUrl, a.find.site],
  ];
  return `${header(c, base, false, (l) => aboutPath(l, base))}
<main id="main" class="guide about">
  <article class="wrap">
    <p class="crumbs"><a href="${home}">${esc(guideNav[c.lang].home)}</a> › ${esc(a.label)}</p>
    <h1>${esc(a.h1)}</h1>
    <p class="lead">${esc(a.lead)}</p>
    <section><h2>${esc(a.work.title)}</h2>
      ${a.work.items.map((x) => `<h3>${esc(x.title)}</h3><p>${esc(x.body)}${x.link ? ` <a href="${x.link.url}" rel="noopener">${esc(x.link.text)}</a>` : ""}</p>`).join("")}</section>
    <section><h2>${esc(a.find.title)}</h2>
      <p>${esc(a.find.body)}</p>
      <ul class="about-links">${found
        .filter(([url]) => url)
        .map(([url, text]) => `<li><a href="${url}" rel="me noopener"><strong>${esc(text)}</strong><span>${esc(url.replace(/^https:\/\/(www\.)?|\/$/g, ""))}</span></a></li>`)
        .join("")}</ul></section>
    <section class="card coffee">${coffee(c.lang, "h2")}</section>
    <section><h2>${esc(a.thanks.title)}</h2><p>${esc(a.thanks.body)}</p></section>
  </article>
</main>
${footer(c, base, (l) => aboutPath(l, base))}`;
}

export function footer(c: LandingContent, base: string, path?: PathOf): string {
  const f = c.footer;
  const n = c.nav;
  return `<footer class="footer">
  <div class="wrap footer-grid">
    <div>
      <a class="brand" href="${pagePath(c.lang, base)}" aria-label="${esc(n.home)}">${cowMark("brand-mark")}<span class="wordmark">Stream<span>Cow</span></span></a>
      <p class="footer-tag">${esc(f.tagline)}</p>
      <nav class="footer-guides" aria-label="${esc(guideNav[c.lang].title)}"><strong>${esc(guideNav[c.lang].title)}</strong><ul>${guideLinks(c, base)}</ul></nav>
      <nav class="footer-guides footer-docs" aria-label="${esc(docsUi[c.lang].name)}"><strong>${esc(docsUi[c.lang].name)}</strong><ul>${docLinks(c.lang, base, ["index", "install", "kodi", "trouble"])}</ul></nav>
    </div>
    <div class="footer-text">
      <p class="footer-me"><a href="${aboutPath(c.lang, base)}">${esc(about[c.lang].label)}: ${esc(developer)}</a>${[
        [profiles.github, "GitHub"],
        [profiles.linkedin, "LinkedIn"],
        [profiles.x, "X"],
        [profiles.coffee, about[c.lang].coffee.short],
      ]
        .filter(([url]) => url)
        .map(([url, text]) => ` · <a href="${url}" rel="noopener">${esc(text!)}</a>`)
        .join("")}</p>
      <p>${esc(f.disclaimer)}</p>
      <p>${esc(f.privacy)}</p>
      <p class="footer-legal">${legalLinks(c, base)}</p>
      <p>${langLinks(c, base, " · ", path)}</p>
    </div>
  </div>
</footer>${umamiId ? consent(c, base) : ""}`;
}

function legalLinks(c: LandingContent, base: string): string {
  const l = legal[c.lang];
  const page = legalPath(c.lang, base);
  return [
    `<a href="${page}#${l.who.id}">${esc(l.who.title)}</a>`,
    `<a href="${page}">${esc(l.privacy)}</a>`,
    ...(umamiId ? [`<button class="link" type="button" data-consent-open hidden>${esc(l.consent.settings)}</button>`] : []),
  ].join(" · ");
}

/** Einwilligung in die Statistik; src/stats.ts zeigt sie und sendet erst danach. Ohne JavaScript bleibt beides aus. */
function consent(c: LandingContent, base: string): string {
  const t = legal[c.lang].consent;
  return `
<section class="consent" data-consent="${umamiId}" aria-labelledby="consent-title" tabindex="-1" hidden>
  <h2 id="consent-title">${esc(t.title)}</h2>
  <p>${esc(t.body)} <a href="${legalPath(c.lang, base)}">${esc(legal[c.lang].privacy)}</a></p>
  <div>
    <button class="btn btn-ghost" type="button" data-choice="no">${esc(t.no)}</button>
    <button class="btn btn-ghost" type="button" data-choice="yes">${esc(t.yes)}</button>
  </div>
</section>`;
}

export const legalPath = (lang: Lang, base: string): string => `${pagePath(lang, base)}${legal[lang].slug}/`;

/** Kontakt oder Impressum, und Datenschutz */
export function legalPage(c: LandingContent, base: string): string {
  const l = legal[c.lang];
  const lines = [contact.name, ...contact.address].map(esc).join("<br>");
  const found = [[profiles.linkedin, "LinkedIn"], [profiles.github, "GitHub"], [profiles.x, "X (Twitter)"]]
    .filter(([url]) => url)
    .map(([url, text]) => `<a href="${url}" rel="me noopener">${text}</a>`)
    .join(" · ");
  const who = `<p>${lines}</p><p>${esc(l.email)}: <a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a></p><p>${found}</p>`;
  return `${header(c, base, false, (x) => legalPath(x, base))}
<main id="main" class="guide legal">
  <article class="wrap">
    <p class="crumbs"><a href="${pagePath(c.lang, base)}">${esc(guideNav[c.lang].home)}</a> › ${esc(l.h1)}</p>
    <h1>${esc(l.h1)}</h1>
    <section id="${l.who.id}"><h2>${esc(l.who.title)}</h2><p>${esc(l.who.body)}</p>${who}</section>
    <section><h2>${esc(l.privacy)}</h2><p>${esc(l.controller)}</p></section>
    ${l.sections
      .map(
        (s) => `<section><h2>${esc(s.title)}</h2>${s.body.map((x) => `<p>${esc(x)}</p>`).join("")}
      ${s.settings ? `<p><button class="btn btn-ghost" type="button" data-consent-open hidden>${esc(l.consent.settings)}</button></p>` : ""}
      ${
          s.links ? `<ul class="guide-points">${s.links.map((x) => `<li><a href="${x.url}" rel="noopener">${esc(x.text)}</a></li>`).join("")}</ul>` : ""
        }</section>`,
      )
      .join("\n    ")}
  </article>
</main>
${footer(c, base, (x) => legalPath(x, base))}`;
}

export function page(c: LandingContent, base: string): string {
  return `${header(c, base)}
<main id="main">
${hero(c, base)}
${tvheadend(c, base)}
${demo(c, base)}
${kodi(c, base)}
${providers(c, base)}
${plex(c, base)}
${compare(c)}
${assistant(c, base)}
${api(c, base)}
${web(c, base)}
${pool(c, base)}
${recording(c, base)}
${network(c, base)}
${how(c)}
${features(c, base)}
${devices(c, base)}
${install(c, base)}
${faq(c)}
<dialog class="zoom" data-zoom-dialog aria-label="${esc(c.zoom)}"><form method="dialog"><button class="icon-btn" aria-label="${esc(c.close)}">✕</button></form><img alt=""></dialog>
</main>
${footer(c, base)}`;
}

/** Bildschirmfoto der Startseite mit seinen Texten, gesucht nach Dateiname. */
function findShot(node: unknown, img: string): Shot | undefined {
  if (!node || typeof node !== "object") return undefined;
  if ((node as Shot).img === img && (node as Shot).alt) return node as Shot;
  for (const value of Object.values(node)) {
    const hit = findShot(value, img);
    if (hit) return hit;
  }
  return undefined;
}

/** Themenseite */
export function guidePage(c: LandingContent, key: GuideKey, base: string): string {
  const g = guides[key][c.lang];
  const nav = guideNav[c.lang];
  const home = pagePath(c.lang, base);
  const path: PathOf = (l) => guidePath(l, key, base);
  const picture = (img: string): string => {
    const s = findShot(c, img);
    if (!s) throw new Error(`Themenseite ${c.lang}/${key}: Bild ${img} fehlt`);
    return shot(c, base, s, "(max-width: 860px) 92vw, 760px");
  };
  const jumps = [...g.sections.flatMap((s) => (s.id && s.nav ? [{ id: s.id, nav: s.nav }] : [])), ...(g.faq ? [{ id: "faq", nav: "FAQ" }] : [])];
  const toolNames = (names: string[]) => names.map((x) => `<code>${esc(x)}</code>`).join(" ");
  return `${header(c, base, false, path)}
<main id="main" class="guide" data-copied="${esc(c.install.copied)}">
  <article class="wrap">
    <p class="crumbs"><a href="${home}">${esc(nav.home)}</a> › ${esc(g.label)}</p>
    <h1>${esc(g.h1)}</h1>
    <p class="lead">${esc(g.lead)}</p>
    ${g.toc ? `<nav class="guide-toc" aria-label="${esc(g.toc)}"><p>${esc(g.toc)}</p><ul>${jumps.map((x) => `<li><a href="#${x.id}">${esc(x.nav)}</a></li>`).join("")}</ul></nav>` : ""}
    ${g.sections
      .map(
        (s) => `<section${s.id ? ` id="${s.id}"` : ""}>
      <h2>${esc(s.title)}</h2>
      ${s.body.map((x) => `<p>${esc(x)}</p>`).join("")}
      ${s.setup ? assistantTabs(c) : ""}
      ${s.points ? `<ul class="guide-points">${s.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${(s.prompts ?? []).map((x) => `<div class="prompt"><h3>${esc(x.title)}</h3>${codeBox(x.text, c.install.copy)}</div>`).join("")}
      ${s.steps ? `<h3>${esc(s.stepsTitle ?? "")}</h3><ol class="guide-steps">${s.steps.map((x) => `<li>${esc(x.text)}<span>${toolNames(x.tools)}</span></li>`).join("")}</ol>` : ""}
      ${s.tools ? `<dl class="guide-tools">${mcpTools.map((x) => `<div><dt>${esc(x.label[c.lang])}</dt><dd>${toolNames(x.tools)}</dd></div>`).join("")}</dl>` : ""}
      ${s.after ? `<p class="fine">${esc(s.after)}</p>` : ""}
      ${s.shot ? picture(s.shot) : ""}
    </section>`,
      )
      .join("\n    ")}
    ${g.faq ? `<section id="faq"><h2>${esc(g.faq.title)}</h2>${faqList(g.faq.items)}</section>` : ""}
    <div class="cta">
      <a class="btn btn-primary" href="${home}#install">${esc(nav.install)}${ui.arrow}</a>
      <a class="btn btn-ghost" href="${home}#${g.more.anchor}">${esc(g.more.label)}</a>
    </div>
    <p class="fine">${esc(c.hero.status)}</p>
    <nav aria-label="${esc(nav.title)}"><h2>${esc(nav.title)}</h2><ul class="guide-points">${guideLinks(c, base, key)}</ul></nav>
  </article>
  <dialog class="zoom" data-zoom-dialog aria-label="${esc(c.zoom)}"><form method="dialog"><button class="icon-btn" aria-label="${esc(c.close)}">✕</button></form><img alt=""></dialog>
</main>
${footer(c, base, path)}`;
}

/** Bild in der Doku. Fenster (Dialoge) und Handy-Bilder nicht größer als in echt. */
function docPicture(c: LandingContent, base: string): Picture {
  return (img, alt, caption) => {
    // Die Oberflächen von Telerising und easyEPG gibt es nur auf Englisch als Bild.
    const from = img === "telerising" || img === "easyepg" ? "en" : mediaLang(c.lang, img);
    const file = `${base}img/s-${from}-${img}`;
    const [w, h] = shotSize(from, img);
    const width = img.startsWith("m-") ? 280 : /^[dp]-/.test(img) && w < 1500 ? Math.round(w / 1.6) : 0;
    const small = Math.min(720, w);
    return `<figure class="shot"${width ? ` style="max-width:${width}px"` : ""}><a href="${file}.webp" data-zoom aria-label="${esc(`${c.zoom}: ${caption}`)}"><img src="${file}.webp" srcset="${file}-720.webp ${small}w${w > small ? `, ${file}.webp ${w}w` : ""}" sizes="${width ? `(max-width: ${width + 40}px) 92vw, ${width}px` : "(max-width: 860px) 92vw, 760px"}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"></a><figcaption>${esc(caption)}</figcaption></figure>`;
  };
}

/** Seite der Dokumentation: Kapitel links, Text, Abschnitte rechts. */
export function docPage(c: LandingContent, id: DocId, base: string): string {
  const lang = c.lang;
  const u = docsUi[lang];
  const d = doc(lang, id);
  const { html, toc } = renderDoc(lang, id, base, docPicture(c, base));
  const at = docIds.indexOf(id);
  const step = (to: DocId | undefined, label: string, rel: string) =>
    to ? `<a class="step step-${rel}" rel="${rel}" href="${docPath(lang, to, base)}"><small>${esc(label)}</small>${esc(doc(lang, to).nav)}</a>` : "";
  const chapters = docGroups
    .map(
      (g) => `<p>${esc(u.groups[g.id])}</p><ul>${g.docs
        .map((x) => `<li><a href="${docPath(lang, x, base)}"${x === id ? ' aria-current="page"' : ""}>${esc(doc(lang, x).nav)}</a></li>`)
        .join("")}</ul>`,
    )
    .join("");
  const crumbs = [`<a href="${pagePath(lang, base)}">${esc(u.home)}</a>`, id === "index" ? esc(u.name) : `<a href="${docPath(lang, "index", base)}">${esc(u.name)}</a> › ${esc(d.nav)}`];
  return `${header(c, base, false, (l) => docPath(l, id, base))}
<main id="main" class="docs" data-copied="${esc(u.copied)}">
  <div class="wrap docs-grid">
    <details class="docs-menu" data-docs-menu open><summary>${esc(u.menu)}${ui.down}</summary><nav aria-label="${esc(u.menu)}">${chapters}</nav></details>
    <article class="docs-text">
      <p class="crumbs">${crumbs.join(" › ")}</p>
      <h1>${esc(d.h1)}</h1>
      ${html}
      <nav class="steps-nav" aria-label="${esc(`${u.previous}/${u.next}`)}">${step(docIds[at - 1], u.previous, "prev")}${step(docIds[at + 1], u.next, "next")}</nav>
    </article>
    ${toc.length > 1 ? `<nav class="docs-toc" aria-label="${esc(u.toc)}"><p>${esc(u.toc)}</p><ul>${toc.map((t) => `<li><a href="#${t.id}">${esc(t.text)}</a></li>`).join("")}</ul></nav>` : ""}
  </div>
  <dialog class="zoom" data-zoom-dialog aria-label="${esc(c.zoom)}"><form method="dialog"><button class="icon-btn" aria-label="${esc(c.close)}">✕</button></form><img alt=""></dialog>
</main>
${footer(c, base, (l) => docPath(l, id, base))}`;
}

export function notFoundPage(base: string): string {
  const en = content.en;
  return `${header(en, base, false)}
<main id="main" class="nf">
  <div class="wrap nf-inner">
    <img class="nf-cow" src="${base}img/noir.webp" alt="" width="1280" height="720">
    <h1>${esc(en.notFound.title)}</h1>
    <p class="lead">${esc(en.notFound.body)}</p>
    <p><a class="btn btn-primary" href="${pagePath("en", base)}">${esc(en.notFound.back)}</a></p>
    ${langs
      .filter((l) => l !== "en")
      .map((l) => `<p class="nf-other" lang="${l}">${esc(content[l].notFound.body)} <a href="${pagePath(l, base)}">${esc(content[l].notFound.back)}</a></p>`)
      .join("")}
  </div>
</main>
${footer(en, base)}`;
}
