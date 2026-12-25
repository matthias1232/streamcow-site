/**
 * Rendert die Landingpage zur Build-Zeit zu reinem HTML.
 * Wird nur vom Vite-Plugin (plugins/landing.ts) in Node ausgeführt.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Country, LandingContent, Lang, Shot, Step } from "./content/types";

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
  return lang === "en" ? base : `${base}de/`;
}

const ui = {
  sun: '<svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path class="m1" d="M4 7h16"/><path class="m2" d="M4 12h16"/><path class="m3" d="M4 17h16"/></svg>',
  check: '<svg class="check" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
};

/** Szenenbild 3:2 in zwei Größen. */
function scene(base: string, name: string, alt: string): string {
  return `<img class="scene" src="${base}img/${name}.webp" srcset="${base}img/${name}-640.webp 640w, ${base}img/${name}.webp 1200w" sizes="(max-width: 860px) 92vw, 600px" alt="${esc(alt)}" width="1200" height="800" loading="lazy" decoding="async">`;
}

/** Echtes Bildschirmfoto je Sprache; Klick vergrößert (ohne JavaScript öffnet sich die Datei). */
function shot(c: LandingContent, base: string, s: Shot, sizes = "(max-width: 860px) 92vw, 560px"): string {
  const file = `${base}img/s-${c.lang}-${s.img}`;
  const [w, h] = shotSize(c.lang, s.img);
  return `<figure class="shot"><a href="${file}.webp" data-zoom aria-label="${esc(`${c.zoom}: ${s.title}`)}"><img src="${file}.webp" srcset="${file}-720.webp 720w, ${file}.webp ${w}w" sizes="${sizes}" alt="${esc(s.alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"></a><figcaption><strong>${esc(s.title)}</strong> ${esc(s.body)}</figcaption></figure>`;
}

/** Breite und Höhe aus dem WebP-Kopf (verlustbehaftet, VP8), damit nichts springt. */
function shotSize(lang: Lang, name: string): [number, number] {
  const b = readFileSync(resolve(__dirname, `../public/img/s-${lang}-${name}.webp`));
  const at = b.indexOf(Buffer.from([0x9d, 0x01, 0x2a]));
  return [b.readUInt16LE(at + 3) & 0x3fff, b.readUInt16LE(at + 5) & 0x3fff];
}

export function header(c: LandingContent, base: string, other: Lang, withNav = true): string {
  const n = c.nav;
  const home = pagePath(c.lang, base);
  const links: [string, string][] = [
    ["compare", n.compare],
    ["demo", n.demo],
    ["providers", n.providers],
    ["plex", n.plex],
    ["kodi", n.kodi],
    ["pool", n.pool],
    ["recording", n.recording],
    ["install", n.install],
    ["faq", n.faq],
  ];
  const nav = withNav
    ? `<nav id="site-nav" class="nav" aria-label="${esc(n.menu)}">
        <ul>${links.map(([id, label]) => `<li><a href="#${id}">${esc(label)}</a></li>`).join("")}</ul>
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
      <a class="lang" href="${pagePath(other, base)}" hreflang="${other}" lang="${other}" title="${esc(n.otherLangLabel)}"><span aria-hidden="true">${esc(n.otherLang)}</span><span class="sr">${esc(n.otherLangLabel)}</span></a>
      <button class="icon-btn" type="button" data-theme-toggle aria-label="${esc(n.theme)}" aria-pressed="false">${ui.sun}${ui.moon}</button>
      ${menuButton}
    </div>
  </div>
</header>`;
}

function hero(c: LandingContent, base: string): string {
  const h = c.hero;
  return `<section class="hero" aria-labelledby="hero-title">
  <picture class="hero-pic">
    <source media="(max-width: 860px)" srcset="${base}img/hero-mobile.webp" width="900" height="825">
    <img src="${base}img/hero.webp" srcset="${base}img/hero-1280.webp 1280w, ${base}img/hero.webp 1920w" sizes="100vw" alt="${esc(h.imageAlt)}" width="1920" height="1280" fetchpriority="high">
  </picture>
  <div class="wrap hero-text">
    <h1 id="hero-title">${esc(h.title)}</h1>
    <p class="lead">${esc(h.lead)}</p>
    <div class="cta">
      <a class="btn btn-primary" href="#demo">${esc(h.primary)}${ui.arrow}</a>
      <a class="btn btn-ghost" href="#compare">${esc(h.secondary)}</a>
    </div>
    <p class="hero-status">${esc(h.status)}</p>
  </div>
</section>`;
}

/** Fernseher zum Ausprobieren. Ohne JavaScript bleibt das erste Sendungsbild stehen. */
function demo(c: LandingContent, base: string): string {
  const d = c.demo;
  const first = d.channels[0]!;
  const data = esc(JSON.stringify({ base, channels: d.channels, sources: d.sources, strings: d.strings }));
  const key = (n: number) => `<button type="button" class="key" data-digit="${n}" aria-label="${esc(d.digit)} ${n}">${n}</button>`;
  const tt = d.teletext;
  return `<section id="demo" class="section demo" aria-labelledby="demo-title" data-tv="${data}">
  <div class="wrap">
    ${sectionHead("demo", d.title, d.lead)}
    <div class="tv-grid">
      <div class="tv">
        <div class="screen" data-screen>
          <img data-pic src="${base}img/${first.img}.webp" alt="${esc(first.alt)}" width="1280" height="720" loading="lazy" decoding="async">
          <canvas class="noise" data-noise width="160" height="90" aria-hidden="true"></canvas>
          <div class="osd-big" data-big aria-hidden="true"></div>
          <div class="message" data-message hidden><strong></strong><span></span></div>
          <div class="teletext" data-teletext hidden>
            <p class="tt-head"><span>100</span><span>${esc(tt.title)}</span><span data-clock>20:00:00</span></p>
            <p class="tt-title">${esc(tt.title)}</p>
            <ul>${tt.lines.map(([t, n]) => `<li><span>${esc(t)}</span><span>${n}</span></li>`).join("")}</ul>
            <p class="tt-foot">${esc(tt.foot)}</p>
          </div>
          <div class="banner" data-banner>
            <span class="banner-no" data-no>1</span>
            <span class="banner-text"><strong data-name>${esc(first.name)}</strong><span data-show>${esc(first.show)}</span></span>
            <span class="banner-live" data-when>${esc(d.strings.live)}</span>
            <span class="bar-track" aria-hidden="true"><span data-progress></span></span>
          </div>
        </div>
      </div>
      <div class="plugs">
        <h3>${esc(d.sourcesTitle)}</h3>
        <p>${esc(d.sourcesHint)}</p>
        <ul>${d.sources
          .map(
            (s, i) => `<li><button type="button" role="switch" aria-checked="true" class="plug" data-source="${i}"><span class="plug-switch" aria-hidden="true"></span><span class="plug-name">${esc(s)}</span><span class="plug-state">${esc(i === 0 ? d.strings.playing : d.strings.connected)}</span></button></li>`,
          )
          .join("")}</ul>
        <p class="plug-log" role="status" data-log></p>
      </div>
      <div class="remote" role="group" aria-label="${esc(d.remote)}">
        <div class="remote-row">
          <button type="button" class="key key-wide" data-act="down" aria-label="CH − ${esc(d.channelDown)}">CH −</button>
          <button type="button" class="key key-wide" data-act="up" aria-label="CH + ${esc(d.channelUp)}">CH +</button>
        </div>
        <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(key).join("")}
          <button type="button" class="key key-txt" data-act="text" aria-pressed="false" aria-label="TXT ${esc(d.text)}">TXT</button>${key(0)}
          <button type="button" class="key" data-act="back" aria-label="−10 ${esc(d.back)}">−10</button>
        </div>
        <button type="button" class="key key-live" data-act="live">${esc(d.live)}</button>
      </div>
    </div>
    <p class="fine">${esc(d.tip)}</p>
  </div>
</section>`;
}

const flags: Record<Country, string> = {
  de: '<rect width="30" height="7" fill="#000"/><rect y="6.67" width="30" height="7" fill="#d00"/><rect y="13.33" width="30" height="6.67" fill="#ffce00"/>',
  at: '<rect width="30" height="20" fill="#c8102e"/><rect y="6.67" width="30" height="6.67" fill="#fff"/>',
  ch: '<rect width="30" height="20" fill="#da291c"/><path d="M13 4h4v4h4v4h-4v4h-4v-4H9V8h4z" fill="#fff"/>',
};

/** Flagge als SVG: Emoji-Flaggen fehlen unter Windows. */
function flag(code: Country, className: string): string {
  return `<svg class="${className}" viewBox="0 0 30 20" aria-hidden="true" focusable="false">${flags[code]}</svg>`;
}

function providers(c: LandingContent, base: string): string {
  const p = c.providers;
  return `<section id="providers" class="section section-tint" aria-labelledby="providers-title">
  <div class="wrap">
    ${sectionHead("providers", p.title, p.lead)}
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
          <p class="${it.open ? "is-open" : ""}">${esc(it.open ? p.open : p.widevine)}</p></div>
        </li>`,
          )
          .join("")}</ul>
      </div>`,
        )
        .join("")}
    </div>
    <p class="fine">${esc(p.note)}</p>
    <div class="beyond">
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

function plex(c: LandingContent, base: string): string {
  const p = c.plex;
  const st = p.station;
  const { channel, items, now, watch, leave, idle, running, stopped } = st;
  const data = esc(JSON.stringify({ channel, items, now, watch, leave, idle, running, stopped }));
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
    <div class="station" data-station="${data}">
      <div class="station-head"><h3>${esc(st.title)}</h3><p>${esc(st.lead)}</p></div>
      <div class="station-list">
        <h4>${esc(st.playlistTitle)}</h4>
        <ol>${items.map((x) => `<li><span>${esc(x.title)}</span><span>${x.minutes} min</span></li>`).join("")}</ol>
      </div>
      <div class="station-guide">
        <h4>${esc(st.guideTitle)}: ${esc(channel)}</h4>
        <ol data-guide></ol>
        <div class="station-tune">
          <button type="button" class="btn btn-primary" data-tune>${esc(watch)}</button>
          <p role="status" data-tune-state>${esc(idle)}</p>
        </div>
      </div>
      <p class="fine">${esc(st.note)}</p>
    </div>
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

/** Rundgang durch das Kodi-Add-on, je Kapitel ein Text und die passenden Bildschirmfotos. */
function kodi(c: LandingContent, base: string): string {
  const k = c.kodi;
  return `<section id="kodi" class="section section-night" aria-labelledby="kodi-title">
  <div class="wrap">
    ${sectionHead("kodi", k.title, k.lead)}
    ${k.chapters
      .map(
        (ch) => `<div class="chapter">
      <div class="chapter-text"><h3>${esc(ch.title)}</h3><p>${esc(ch.lead)}</p>${ch.points.length ? `<ul>${ch.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>
      <div class="shots shots-${ch.shots.length}">${ch.shots.map((x) => shot(c, base, x, ch.shots.length === 1 ? "(max-width: 860px) 92vw, 1100px" : undefined)).join("")}</div>
    </div>`,
      )
      .join("")}
    <p class="fine">${esc(k.note)}</p>
  </div>
</section>`;
}

function pool(c: LandingContent, base: string): string {
  const p = c.pool;
  return `<section id="pool" class="section" aria-labelledby="pool-title">
  <div class="wrap">
    <div class="split">
      <figure class="art">${scene(base, "barn", p.imageAlt)}</figure>
      <div>${sectionHead("pool", p.title, p.lead)}</div>
    </div>
    <ol class="relay" aria-label="${esc(p.relayTitle)}">
      ${p.relay.map((r) => `<li class="relay-${r.state}"><span class="relay-name">${esc(r.name)}</span><span class="relay-state">${esc(r.text)}</span></li>`).join("")}
    </ol>
    <ul class="plex-points">${p.points.map((x) => `<li><h3>${esc(x.title)}</h3><p>${esc(x.body)}</p></li>`).join("")}</ul>
    <div class="shots shots-2">${p.shots.map((x) => shot(c, base, x)).join("")}</div>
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
</section>`;
}

function stepList(steps: Step[], copy: string): string {
  return `<ol class="install-steps">
    ${steps
      .map(
        (s) => `<li>
      <h4>${esc(s.title)}</h4>
      <p>${esc(s.body)}</p>
      ${
        s.code
          ? `<div class="code"><pre tabindex="0"><code>${esc(s.code)}</code></pre><button class="copy" type="button" data-copy>${esc(copy)}</button></div>`
          : ""
      }
    </li>`,
      )
      .join("")}
  </ol>`;
}

function install(c: LandingContent): string {
  const i = c.install;
  return `<section id="install" class="section" aria-labelledby="install-title" data-copied="${esc(i.copied)}">
  <div class="wrap">
    ${sectionHead("install", i.title, i.lead)}
    <p class="note">${esc(i.status)}</p>
    <div class="install-grid">
      <div class="card">
        <h3>${esc(i.serverTitle)}</h3>
        ${stepList(i.server, i.copy)}
      </div>
      <div class="install-side">
        <div class="card">
          <h3>${esc(i.pluginTitle)}</h3>
          ${stepList(i.plugin, i.copy)}
        </div>
        <div class="card">
          <h3>${esc(i.portsTitle)}</h3>
          <dl class="ports">${i.ports.map((p) => `<div><dt>${esc(p.port)}</dt><dd>${esc(p.body)}</dd></div>`).join("")}</dl>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

function faq(c: LandingContent): string {
  const f = c.faq;
  return `<section id="faq" class="section section-tint" aria-labelledby="faq-title">
  <div class="wrap narrow">
    ${sectionHead("faq", f.title)}
    <div class="faq">
      ${f.items
        .map(
          (it, n) =>
            `<details${n === 0 ? " open" : ""}><summary><span>${esc(it.q)}</span><span class="plus" aria-hidden="true"></span></summary><p>${esc(it.a)}</p></details>`,
        )
        .join("")}
    </div>
  </div>
</section>`;
}

export function footer(c: LandingContent, base: string): string {
  const f = c.footer;
  const n = c.nav;
  return `<footer class="footer">
  <div class="wrap footer-grid">
    <div>
      <a class="brand" href="${pagePath(c.lang, base)}" aria-label="${esc(n.home)}">${cowMark("brand-mark")}<span class="wordmark">Stream<span>Cow</span></span></a>
      <p class="footer-tag">${esc(f.tagline)}</p>
    </div>
    <div class="footer-text">
      <p>${esc(f.disclaimer)}</p>
      <p>${esc(f.privacy)}</p>
      <p><a href="${pagePath("en", base)}" hreflang="en" lang="en">English</a> · <a href="${pagePath("de", base)}" hreflang="de" lang="de">Deutsch</a></p>
    </div>
  </div>
</footer>`;
}

export function page(c: LandingContent, base: string): string {
  const other: Lang = c.lang === "en" ? "de" : "en";
  return `${header(c, base, other)}
<main id="main">
${hero(c, base)}
${compare(c)}
${demo(c, base)}
${providers(c, base)}
${plex(c, base)}
${kodi(c, base)}
${pool(c, base)}
${recording(c, base)}
${network(c, base)}
${how(c)}
${features(c, base)}
${devices(c, base)}
${install(c)}
${faq(c)}
<dialog class="zoom" data-zoom-dialog aria-label="${esc(c.zoom)}"><form method="dialog"><button class="icon-btn" aria-label="${esc(c.close)}">✕</button></form><img alt=""></dialog>
</main>
${footer(c, base)}`;
}

export function notFoundPage(en: LandingContent, de: LandingContent, base: string): string {
  return `${header(en, base, "de", false)}
<main id="main" class="nf">
  <div class="wrap nf-inner">
    <img class="nf-cow" src="${base}img/noir.webp" alt="" width="1280" height="720">
    <h1>${esc(en.notFound.title)}</h1>
    <p class="lead">${esc(en.notFound.body)}</p>
    <p><a class="btn btn-primary" href="${pagePath("en", base)}">${esc(en.notFound.back)}</a></p>
    <p class="nf-de" lang="de">${esc(de.notFound.body)} <a href="${pagePath("de", base)}">${esc(de.notFound.back)}</a></p>
  </div>
</main>
${footer(en, base)}`;
}
