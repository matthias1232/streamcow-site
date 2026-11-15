import type { LandingContent } from "./content/types";
import { diagram } from "./diagram";
import { logo } from "./logo";

const esc = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const githubUrl = "https://github.com/matthias1232/streamcow-open";

function icon(name: "github" | "sun" | "moon" | "menu" | "check" | "arrow"): string {
  const paths: Record<string, string> = {
    github:
      '<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/>',
    sun:
      '<circle cx="8" cy="8" r="3.2"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.05 3.05l1.42 1.42M11.53 11.53l1.42 1.42M12.95 3.05l-1.42 1.42M4.47 11.53l-1.42 1.42" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>',
    moon:
      '<path d="M13.4 9.7A5.8 5.8 0 0 1 6.3 2.6a6 6 0 1 0 7.1 7.1Z"/>',
    menu:
      '<path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>',
    check:
      '<path d="M2.5 8.5 6 12l7.5-8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    arrow:
      '<path d="M3 8h10M9 3.5 13.5 8 9 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  };
  return `<svg class="sf-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">${paths[name]}</svg>`;
}

function external(label: string, href: string, className = ""): string {
  return `<a class="${className}" href="${esc(href)}" rel="noopener">${esc(label)}</a>`;
}

function navLinks(c: LandingContent): string {
  const links = [
    ["#funktionen", c.nav.features],
    ["#so-funktioniert-es", c.nav.how],
    ["#rechtshinweis", c.nav.legal],
    ["#vergleich", c.nav.compare],
    ["#installation", c.nav.install],
    ["#fragen", c.nav.faq],
  ];
  return links
    .map(([href, label]) => `<a href="${href}">${esc(label)}</a>`)
    .join("");
}

function topbar(c: LandingContent, base: string): string {
  const otherHref = c.lang === "de" ? `${base}en/` : base;
  const otherLabel = c.lang === "de" ? "EN" : "DE";
  const otherLang = c.lang === "de" ? "en" : "de";
  return `<a class="skip-link" href="#main">${esc(c.nav.skip)}</a>
<header class="topbar">
  <div class="shell topbar-inner">
    <a class="brand" href="${base}" hreflang="${c.lang}" aria-label="StreamCow">
      ${logo()}
      <span class="brand-edition">Public Edition</span>
    </a>
    <nav class="site-nav" id="site-nav" aria-label="${esc(c.nav.menu)}">
      ${navLinks(c)}
    </nav>
    <div class="topbar-actions">
      <a class="icon-link" href="${githubUrl}" aria-label="${esc(c.nav.githubLabel)}" rel="noopener">${icon("github")}</a>
      <button class="theme-toggle" type="button" data-theme-toggle aria-label="${esc(c.nav.theme)}" title="${esc(c.nav.theme)}">
        <span class="theme-icon theme-icon--light">${icon("sun")}</span>
        <span class="theme-icon theme-icon--dark">${icon("moon")}</span>
      </button>
      <a class="lang-switch" href="${otherHref}" hreflang="${otherLang}" lang="${otherLang}">${otherLabel}</a>
      <button class="menu-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="site-nav" aria-label="${esc(c.nav.menu)}">${icon("menu")}</button>
    </div>
  </div>
</header>`;
}

function hero(c: LandingContent): string {
  const tiles = c.hero.mockChannels
    .map(
      (name, i) => `<div class="mock-tile" style="--i:${i}">
        <span class="mock-tile__signal" aria-hidden="true"></span>
        <span class="mock-tile__name">${esc(name)}</span>
        <span class="mock-tile__bar" aria-hidden="true"><span style="width:${34 + i * 9}%"></span></span>
        <span class="mock-tile__live">●</span>
      </div>`,
    )
    .join("");

  return `<section class="hero" aria-labelledby="hero-title">
  <div class="hero-glow" aria-hidden="true"></div>
  <div class="shell hero-grid">
    <div class="hero-copy" data-reveal>
      <p class="badge">${esc(c.hero.badge)}</p>
      <h1 id="hero-title">${esc(c.hero.title)}<br><span class="hero-accent">${esc(c.hero.accent)}</span></h1>
      <p class="hero-lead">${esc(c.hero.lead)}</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#installation">${esc(c.hero.primary)}${icon("arrow")}</a>
        <a class="btn" href="${githubUrl}" rel="noopener">${icon("github")}${esc(c.hero.secondary)}</a>
      </div>
      <p class="hero-note">${esc(c.hero.note)}</p>
      <dl class="stats">
        ${c.hero.stats
          .map(
            (s) =>
              `<div class="stat"><dt class="stat-value">${esc(s.value)}</dt><dd class="stat-label">${esc(s.label)}</dd></div>`,
          )
          .join("")}
      </dl>
    </div>
    <div class="hero-panel" data-reveal data-reveal-delay="1">
      <div class="hero-panel__head">
        <span class="hero-panel__title">${esc(c.hero.panelTitle)}</span>
        <span class="hero-panel__pill">${esc(c.gallery.placeholder)}</span>
      </div>
      <div class="mock-wall" aria-hidden="true">${tiles}</div>
      <p class="hero-panel__note">${esc(c.hero.panelNote)}</p>
    </div>
  </div>
</section>`;
}

function idea(c: LandingContent): string {
  return `<section class="section" id="idee" aria-labelledby="idee-title">
  <div class="shell">
    <header class="section-head" data-reveal>
      <p class="kicker">${esc(c.idea.kicker)}</p>
      <h2 id="idee-title">${esc(c.idea.title)}</h2>
      <p class="section-lead">${esc(c.idea.lead)}</p>
    </header>
    <div class="idea-grid">
      ${c.idea.points
        .map(
          (p, i) => `<article class="card idea-card" data-reveal data-reveal-delay="${i % 2}">
          <span class="card-index" aria-hidden="true">0${i + 1}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.body)}</p>
        </article>`,
        )
        .join("")}
    </div>
    <blockquote class="pullquote" data-reveal>
      <p>${esc(c.idea.quote)}</p>
    </blockquote>
  </div>
</section>`;
}

function features(c: LandingContent): string {
  return `<section class="section section-alt" id="funktionen" aria-labelledby="funktionen-title">
  <div class="shell">
    <header class="section-head" data-reveal>
      <p class="kicker">${esc(c.features.kicker)}</p>
      <h2 id="funktionen-title">${esc(c.features.title)}</h2>
      <p class="section-lead">${esc(c.features.lead)}</p>
    </header>
    <div class="feature-grid">
      ${c.features.items
        .map(
          (f, i) => `<article class="card feature-card" data-reveal data-reveal-delay="${i % 3}">
          <p class="tag">${esc(f.tag)}</p>
          <h3>${esc(f.title)}</h3>
          <p>${esc(f.body)}</p>
        </article>`,
        )
        .join("")}
    </div>
  </div>
</section>`;
}

function how(c: LandingContent): string {
  return `<section class="section" id="so-funktioniert-es" aria-labelledby="how-title">
  <div class="shell">
    <header class="section-head" data-reveal>
      <p class="kicker">${esc(c.how.kicker)}</p>
      <h2 id="how-title">${esc(c.how.title)}</h2>
      <p class="section-lead">${esc(c.how.lead)}</p>
    </header>
    <figure class="diagram-frame" tabindex="0" role="region" aria-label="${esc(c.how.title)}" data-reveal data-diagram>
      ${diagram(c.how.diagram)}
    </figure>
    <div class="how-grid">
      ${c.how.cards
        .map(
          (card, i) => `<article class="card how-card" data-reveal data-reveal-delay="${i % 3}">
          <h3>${esc(card.title)}</h3>
          <p>${esc(card.body)}</p>
          <p class="how-detail">${esc(card.detail)}</p>
        </article>`,
        )
        .join("")}
    </div>
  </div>
</section>`;
}

function legal(c: LandingContent): string {
  return `<section class="section" id="rechtshinweis" aria-labelledby="legal-title">
  <div class="shell">
    <div class="legal" data-reveal>
      <header class="section-head">
        <p class="kicker">${esc(c.legal.kicker)}</p>
        <h2 id="legal-title">${esc(c.legal.title)}</h2>
        <p class="section-lead">${esc(c.legal.lead)}</p>
      </header>
      <ul class="legal-grid" role="list">
        ${c.legal.promises
          .map(
            (p) => `<li class="legal-item">
          <span class="legal-check">${icon("check")}</span>
          <div><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p></div>
        </li>`,
          )
          .join("")}
      </ul>
      <p class="legal-selftest">${esc(c.legal.selfTest)}</p>
      <div class="warning">
        <h3>${esc(c.legal.warningTitle)}</h3>
        <p>${esc(c.legal.warning)}</p>
        <p>${esc(c.legal.rights)}</p>
        <p class="warning-link">${external(c.legal.docsLabel, c.legal.docsHref, "text-link")}${icon("arrow")}</p>
      </div>
    </div>
  </div>
</section>`;
}

function compare(c: LandingContent): string {
  return `<section class="section section-alt" id="vergleich" aria-labelledby="compare-title">
  <div class="shell">
    <header class="section-head" data-reveal>
      <p class="kicker">${esc(c.compare.kicker)}</p>
      <h2 id="compare-title">${esc(c.compare.title)}</h2>
      <p class="section-lead">${esc(c.compare.lead)}</p>
    </header>
    <div class="table-wrap" data-reveal>
      <table>
        <thead>
          <tr>
            <th scope="col">${esc(c.compare.headers.criterion)}</th>
            <th scope="col" class="col-sf">${esc(c.compare.headers.streamcow)}</th>
            <th scope="col">${esc(c.compare.headers.tvheadend)}</th>
          </tr>
        </thead>
        <tbody>
          ${c.compare.rows
            .map(
              (r) => `<tr>
            <th scope="row">${esc(r.criterion)}</th>
            <td class="col-sf">${esc(r.streamcow)}</td>
            <td>${esc(r.tvheadend)}</td>
          </tr>`,
            )
            .join("")}
        </tbody>
      </table>
    </div>
    <p class="table-note">${esc(c.compare.note)}</p>
  </div>
</section>`;
}

function gallery(c: LandingContent): string {
  const shapes = (index: number): string => {
    if (index === 0) {
      return `<div class="wire wire-wall">${Array.from({ length: 6 }, (_, i) => `<span style="--i:${i}"></span>`).join("")}</div>`;
    }
    if (index === 1) {
      return `<div class="wire wire-epg">${Array.from({ length: 5 }, (_, i) => `<span class="wire-row" style="--i:${i}"><i></i><b style="--w:${40 + ((i * 17) % 45)}%"></b></span>`).join("")}</div>`;
    }
    return `<div class="wire wire-kodi">${Array.from({ length: 4 }, (_, i) => `<span class="wire-line" style="--i:${i}"><i></i><b style="--w:${30 + ((i * 21) % 50)}%"></b></span>`).join("")}</div>`;
  };

  return `<section class="section" id="galerie" aria-labelledby="gallery-title">
  <div class="shell">
    <header class="section-head" data-reveal>
      <p class="kicker">${esc(c.gallery.kicker)}</p>
      <h2 id="gallery-title">${esc(c.gallery.title)}</h2>
      <p class="section-lead">${esc(c.gallery.lead)}</p>
    </header>
    <div class="gallery-grid">
      ${c.gallery.items
        .map(
          (item, i) => `<figure class="gallery-item" data-reveal data-reveal-delay="${i % 3}">
        <div class="gallery-frame" aria-hidden="true">
          <span class="gallery-badge">${esc(c.gallery.placeholder)}</span>
          ${shapes(i)}
        </div>
        <figcaption><strong>${esc(item.title)}</strong> ${esc(item.caption)}</figcaption>
      </figure>`,
        )
        .join("")}
    </div>
  </div>
</section>`;
}

function install(c: LandingContent): string {
  return `<section class="section section-alt" id="installation" aria-labelledby="install-title">
  <div class="shell">
    <header class="section-head" data-reveal>
      <p class="kicker">${esc(c.install.kicker)}</p>
      <h2 id="install-title">${esc(c.install.title)}</h2>
      <p class="section-lead">${esc(c.install.lead)}</p>
    </header>
    <ol class="steps">
      ${c.install.steps
        .map(
          (step, i) => `<li class="card step" data-reveal data-reveal-delay="${i % 3}">
        <span class="step-number" aria-hidden="true">${i + 1}</span>
        <div class="step-body">
          <h3>${esc(step.title)}</h3>
          <p>${esc(step.body)}</p>
          ${
            step.code
              ? `<div class="code-block"><span class="code-label">${esc(step.codeLabel ?? "bash")}</span><pre><code>${
                  step.code.startsWith("http")
                    ? `<a href="${esc(step.code)}" rel="noopener">${esc(step.code)}</a>`
                    : esc(step.code)
                }</code></pre></div>`
              : ""
          }
          ${step.note ? `<p class="step-note">${esc(step.note)}</p>` : ""}
        </div>
      </li>`,
        )
        .join("")}
    </ol>
    <div class="requirements card" data-reveal>
      <h3>${esc(c.install.requirementsTitle)}</h3>
      <ul role="list">
        ${c.install.requirements.map((r) => `<li>${esc(r)}</li>`).join("")}
      </ul>
      <p class="requirements-note">${esc(c.install.pluginNote)}</p>
    </div>
  </div>
</section>`;
}

function faq(c: LandingContent): string {
  return `<section class="section" id="fragen" aria-labelledby="faq-title">
  <div class="shell narrow">
    <header class="section-head" data-reveal>
      <p class="kicker">${esc(c.faq.kicker)}</p>
      <h2 id="faq-title">${esc(c.faq.title)}</h2>
      <p class="section-lead">${esc(c.faq.lead)}</p>
    </header>
    <div class="faq-list" data-reveal>
      ${c.faq.items
        .map(
          (item, i) => `<details class="faq-item">
        <summary><span>${esc(item.q)}</span><span class="faq-mark" aria-hidden="true"></span></summary>
        <div class="faq-answer"><p>${esc(item.a)}</p></div>
      </details>
      ${i < c.faq.items.length - 1 ? "" : ""}`,
        )
        .join("")}
    </div>
  </div>
</section>`;
}

function footer(c: LandingContent, base: string): string {
  return `<footer class="footer">
  <div class="shell footer-grid">
    <div class="footer-brand">
      <a class="brand" href="${base}" hreflang="${c.lang}" aria-label="StreamCow">${logo()}</a>
      <p>${esc(c.footer.tagline)}</p>
      <p class="footer-made">${esc(c.footer.madeNote)}</p>
    </div>
    ${c.footer.columns
      .map(
        (col) => `<nav class="footer-col" aria-label="${esc(col.title)}">
        <h2>${esc(col.title)}</h2>
        <ul role="list">
          ${col.links
            .map(
              (link) =>
                `<li><a href="${esc(link.href)}"${link.href.startsWith("http") ? ' rel="noopener"' : ""}>${esc(link.label)}</a></li>`,
            )
            .join("")}
        </ul>
      </nav>`,
      )
      .join("")}
  </div>
  <div class="shell footer-bottom">
    <p>${esc(c.footer.license)}</p>
    <p>${esc(c.footer.imprint)}</p>
  </div>
</footer>`;
}

export function page(c: LandingContent, base: string): string {
  return `${topbar(c, base)}
<main id="main">
${hero(c)}
${idea(c)}
${features(c)}
${how(c)}
${legal(c)}
${compare(c)}
${gallery(c)}
${install(c)}
${faq(c)}
</main>
${footer(c, base)}`;
}
