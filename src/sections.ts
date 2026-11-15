/**
 * Rendert die Landingpage zur Build-Zeit zu reinem HTML.
 * Wird nur vom Vite-Plugin (plugins/landing.ts) in Node ausgeführt.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { IconName, LandingContent, Lang } from "./content/types";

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

const icons: Record<IconName, string> = {
  pool: '<rect x="3" y="4" width="13" height="9" rx="2"/><path d="M8 17h11a2 2 0 0 0 2-2V8"/><path d="m15 20 2-3-2-3"/>',
  rewind: '<path d="M11 6 4 12l7 6z"/><path d="m20 6-7 6 7 6z"/>',
  guide: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v16M8 14h7"/>',
  record: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5" fill="currentColor"/>',
  lists: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2"/><circle cx="4.5" cy="12" r="1.2"/><circle cx="4.5" cy="18" r="1.2"/>',
  numbers: '<path d="M9 4 7 20M17 4l-2 16M4 9h16M3.5 15h16"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.6-4.5L4 8"/><path d="M4 3v5h5"/><path d="M4 13a8 8 0 0 0 14.6 4.5L20 16"/><path d="M20 21v-5h-5"/>',
  plex: '<rect x="3" y="5" width="18" height="13" rx="2"/><path d="m10 9 5 2.5-5 2.5z"/><path d="M8 21h8"/>',
  pair: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M9.5 9h1M13.5 9h1M9.5 13h1M13.5 13h1"/><path d="M10 18h4"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/><path d="M12 14.5v2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
};

function icon(name: IconName): string {
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}

const ui = {
  sun: '<svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path class="m1" d="M4 7h16"/><path class="m2" d="M4 12h16"/><path class="m3" d="M4 17h16"/></svg>',
  check: '<svg class="check" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
};

interface ImgOpts {
  src: string;
  alt: string;
  w: number;
  h: number;
  eager?: boolean;
  className?: string;
}

function img(o: ImgOpts): string {
  const loading = o.eager ? 'fetchpriority="high"' : 'loading="lazy"';
  return `<img class="${o.className ?? "illu"}" src="${o.src}" alt="${esc(o.alt)}" width="${o.w}" height="${o.h}" ${loading} decoding="async">`;
}

export function header(c: LandingContent, base: string, other: Lang, withNav = true): string {
  const n = c.nav;
  const home = pagePath(c.lang, base);
  const links: [string, string][] = [
    ["what", n.what],
    ["how", n.how],
    ["devices", n.devices],
    ["features", n.features],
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
  <div class="wrap hero-grid">
    <div class="hero-text">
      <p class="eyebrow">${esc(h.eyebrow)}</p>
      <h1 id="hero-title">${esc(h.title)}</h1>
      <p class="lead">${esc(h.lead)}</p>
      <div class="cta">
        <a class="btn btn-primary" href="#install">${esc(h.primary)}${ui.arrow}</a>
        <a class="btn btn-ghost" href="#how">${esc(h.secondary)}</a>
      </div>
      <ul class="ticks">${h.points.map((p) => `<li>${ui.check}${esc(p)}</li>`).join("")}</ul>
    </div>
    <div class="hero-art">
      ${img({ src: `${base}img/hero.svg`, alt: h.imageAlt, w: 640, h: 520, eager: true, className: "hero-img" })}
    </div>
  </div>
</section>`;
}

function sources(c: LandingContent): string {
  const s = c.sources;
  return `<section class="sources" aria-labelledby="sources-title">
  <div class="wrap">
    <h2 id="sources-title" class="sources-title">${esc(s.title)}</h2>
    <ul class="chips">
      ${s.providers.map((p) => `<li class="chip">${esc(p)}</li>`).join("")}
      ${s.extras.map((p) => `<li class="chip chip-extra">${esc(p)}</li>`).join("")}
    </ul>
    <p class="fine">${esc(s.note)}</p>
  </div>
</section>`;
}

function sectionHead(id: string, kicker: string, title: string, lead?: string): string {
  return `<header class="section-head">
      <p class="kicker">${esc(kicker)}</p>
      <h2 id="${id}-title">${esc(title)}</h2>
      ${lead ? `<p class="lead">${esc(lead)}</p>` : ""}
    </header>`;
}

function what(c: LandingContent, base: string): string {
  const w = c.what;
  return `<section id="what" class="section" aria-labelledby="what-title">
  <div class="wrap split">
    <div>
      ${sectionHead("what", w.kicker, w.title, w.lead)}
      <ul class="points">
        ${w.points.map((p) => `<li><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p></li>`).join("")}
      </ul>
    </div>
    <figure class="art">${img({ src: `${base}img/feature-one-list.svg`, alt: w.imageAlt, w: 480, h: 320 })}</figure>
  </div>
</section>`;
}

function how(c: LandingContent, base: string): string {
  const h = c.how;
  return `<section id="how" class="section section-tint" aria-labelledby="how-title">
  <div class="wrap">
    <div class="split split-rev">
      <div>
        ${sectionHead("how", h.kicker, h.title, h.lead)}
      </div>
      <figure class="art">${img({ src: `${base}img/feature-license.svg`, alt: h.imageAlt, w: 480, h: 320 })}</figure>
    </div>
    <ol class="steps">
      ${h.steps
        .map(
          (s, i) => `<li class="card step"><span class="step-no" aria-hidden="true">${i + 1}</span><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p></li>`,
        )
        .join("")}
    </ol>
    <ul class="facts">${h.facts.map((f) => `<li>${ui.check}<span>${esc(f)}</span></li>`).join("")}</ul>
    <p class="note">${esc(h.note)}</p>
  </div>
</section>`;
}

function devices(c: LandingContent, base: string): string {
  const d = c.devices;
  return `<section id="devices" class="section" aria-labelledby="devices-title">
  <div class="wrap">
    <div class="split">
      <div>${sectionHead("devices", d.kicker, d.title, d.lead)}</div>
      <figure class="art">${img({ src: `${base}img/feature-devices.svg`, alt: d.imageAlt, w: 480, h: 320 })}</figure>
    </div>
    <ul class="cards cards-3">
      ${d.items
        .map(
          (it) => `<li class="card device">
        <h3>${esc(it.title)}</h3>
        <p>${esc(it.body)}</p>
        <p class="badge badge-${it.tone}">${esc(it.badge)}</p>
      </li>`,
        )
        .join("")}
    </ul>
  </div>
</section>`;
}

function features(c: LandingContent): string {
  const f = c.features;
  return `<section id="features" class="section section-tint" aria-labelledby="features-title">
  <div class="wrap">
    ${sectionHead("features", f.kicker, f.title, f.lead)}
    <ul class="cards cards-feat">
      ${f.items
        .map(
          (it) => `<li class="card feat"><span class="feat-icon">${icon(it.icon)}</span><h3>${esc(it.title)}</h3><p>${esc(it.body)}</p></li>`,
        )
        .join("")}
    </ul>
  </div>
</section>`;
}

function stepList(steps: LandingContent["install"]["server"], copy: string, cls: string): string {
  return `<ol class="install-steps ${cls}">
    ${steps
      .map(
        (s) => `<li>
      <h4>${esc(s.title)}</h4>
      <p>${esc(s.body)}</p>
      ${
        s.code
          ? `<div class="code"><pre><code>${esc(s.code)}</code></pre><button class="copy" type="button" data-copy>${esc(copy)}</button></div>`
          : ""
      }
    </li>`,
      )
      .join("")}
  </ol>`;
}

function install(c: LandingContent, base: string): string {
  const i = c.install;
  return `<section id="install" class="section" aria-labelledby="install-title" data-copied="${esc(i.copied)}">
  <div class="wrap">
    <div class="split">
      <div>${sectionHead("install", i.kicker, i.title, i.lead)}</div>
      <figure class="art">${img({ src: `${base}img/feature-install.svg`, alt: i.imageAlt, w: 480, h: 320 })}</figure>
    </div>
    <div class="install-grid">
      <div class="card install-card">
        <h3>${esc(i.serverTitle)}</h3>
        ${stepList(i.server, i.copy, "server")}
      </div>
      <div class="install-side">
        <div class="card install-card">
          <h3>${esc(i.pluginTitle)}</h3>
          ${stepList(i.plugin, i.copy, "plugin")}
        </div>
        <div class="card install-card">
          <h3>${esc(i.portsTitle)}</h3>
          <dl class="ports">${i.ports.map((p) => `<div><dt>${esc(p.port)}</dt><dd>${esc(p.body)}</dd></div>`).join("")}</dl>
        </div>
      </div>
    </div>
    <p class="note">${esc(i.placeholderNote)}</p>
  </div>
</section>`;
}

function faq(c: LandingContent): string {
  const f = c.faq;
  return `<section id="faq" class="section section-tint" aria-labelledby="faq-title">
  <div class="wrap narrow">
    ${sectionHead("faq", f.kicker, f.title)}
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
${sources(c)}
${what(c, base)}
${how(c, base)}
${devices(c, base)}
${features(c)}
${install(c, base)}
${faq(c)}
</main>
${footer(c, base)}`;
}

export function notFoundPage(en: LandingContent, de: LandingContent, base: string): string {
  return `${header(en, base, "de", false)}
<main id="main" class="nf">
  <div class="wrap nf-inner">
    <img class="nf-cow" src="${base}img/mascot.svg" alt="" width="300" height="240">
    <h1>${esc(en.notFound.title)}</h1>
    <p class="lead">${esc(en.notFound.body)}</p>
    <p><a class="btn btn-primary" href="${pagePath("en", base)}">${esc(en.notFound.back)}</a></p>
    <p class="nf-de" lang="de">${esc(de.notFound.body)} <a href="${pagePath("de", base)}">${esc(de.notFound.back)}</a></p>
  </div>
</main>
${footer(en, base)}`;
}
