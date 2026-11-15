#!/usr/bin/env node
/**
 * Erzeugt die Social-Vorschau (og-en.png, og-de.png, 1200×630) und die
 * PNG-Icons (favicon-32.png, apple-touch-icon.png) aus den SVGs.
 *
 *   npm run og
 *
 * Braucht Playwright mit Chromium. Ist Playwright nicht im Projekt
 * installiert, zeigt PLAYWRIGHT_MODULE auf eine vorhandene Installation
 * (…/node_modules/playwright/index.mjs), CHROME_PATH optional auf ein Chromium.
 * Die Ergebnisse sind eingecheckt; das Skript läuft nur nach Text- oder
 * Markenänderungen.
 */
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? "playwright");

const texts = {
  en: {
    title: "Your own TV server for your TV subscriptions",
    sub: "All channels in one list – with guide, catch-up and recordings.",
    chips: ["Kodi", "Browser", "M3U", "Plex 24/7", "Docker"],
  },
  de: {
    title: "Dein eigener TV-Server für deine TV-Abos",
    sub: "Alle Sender in einer Liste – mit EPG, Rückschau und Aufnahmen.",
    chips: ["Kodi", "Browser", "M3U", "Plex 24/7", "Docker"],
  },
};

const mark = readFileSync(resolve(root, "src/brand/cow-mark.svg"), "utf8");
const hero = pathToFileURL(resolve(root, "public/img/hero.svg")).href;
const font = `ui-rounded, "Nunito", "Varela Round", "DejaVu Sans", system-ui, sans-serif`;

function ogHtml(t) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  html,body{margin:0;width:1200px;height:630px}
  body{background:#f6efe2;font-family:${font};color:#2e1d12;display:grid;grid-template-columns:660px 540px;overflow:hidden;position:relative}
  body::before{content:"";position:absolute;inset:auto auto -180px -120px;width:520px;height:520px;border-radius:50%;background:#e1f0dc}
  .l{position:relative;padding:64px 24px 60px 72px;display:flex;flex-direction:column}
  .brand{display:flex;align-items:center;gap:16px;font-weight:800;font-size:46px;color:#7a4a2a;letter-spacing:-1px}
  .brand svg{width:84px;height:84px}
  .brand span{color:#2c6f33}
  h1{font-size:52px;line-height:1.08;margin:44px 0 22px;letter-spacing:-1.2px;font-weight:800}
  p{font-size:27px;line-height:1.35;margin:0;color:#65503f}
  .chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto}
  .chip{padding:6px 14px;border-radius:999px;background:#fff;border:2px solid #e6dac6;font-size:20px;font-weight:700}
  .r{position:relative;display:grid;place-items:center;padding-right:40px}
  .r img{width:500px;height:406px;border-radius:32px;box-shadow:0 20px 50px -20px rgba(59,36,22,.35)}
  </style></head><body>
  <div class="l">
    <div class="brand">${mark.replace(/ width="128" height="128"/, "")}<div>Stream<span>Cow</span></div></div>
    <h1>${t.title.replace(/-/g, "\u2011")}</h1>
    <p>${t.sub}</p>
    <div class="chips">${t.chips.map((c) => `<span class="chip">${c}</span>`).join("")}</div>
  </div>
  <div class="r"><img src="${hero}" alt=""></div>
  </body></html>`;
}

function iconHtml(size, bg) {
  const pad = Math.round(size * 0.08);
  return `<!doctype html><html><body style="margin:0;width:${size}px;height:${size}px;background:${bg};display:grid;place-items:center">
  <div style="width:${size - pad * 2}px;height:${size - pad * 2}px">${mark.replace(/ width="128" height="128"/, ' width="100%" height="100%"')}</div></body></html>`;
}

const tmp = mkdtempSync(join(tmpdir(), "streamcow-og-"));
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
try {
  const jobs = [
    ...Object.entries(texts).map(([lang, t]) => ({ out: `public/og-${lang}.png`, html: ogHtml(t), w: 1200, h: 630 })),
    { out: "public/apple-touch-icon.png", html: iconHtml(180, "#f6efe2"), w: 180, h: 180 },
    { out: "public/favicon-32.png", html: iconHtml(32, "transparent"), w: 32, h: 32, transparent: true },
  ];
  for (const job of jobs) {
    const file = join(tmp, "page.html");
    writeFileSync(file, job.html);
    // Chromium rendert sehr kleine Fenster unzuverlässig: mind. 200 px, dann zuschneiden.
    const page = await browser.newPage({ viewport: { width: Math.max(job.w, 200), height: Math.max(job.h, 200) } });
    await page.goto(pathToFileURL(file).href);
    await page.waitForLoadState("load");
    await page.screenshot({
      path: resolve(root, job.out),
      omitBackground: Boolean(job.transparent),
      clip: { x: 0, y: 0, width: job.w, height: job.h },
    });
    await page.close();
    console.log(`geschrieben: ${job.out}`);
  }
} finally {
  await browser.close();
  rmSync(tmp, { recursive: true, force: true });
}
