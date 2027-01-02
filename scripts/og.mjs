#!/usr/bin/env node
/**
 * Erzeugt die Social-Vorschau (og-en.jpg, og-de.jpg, og-es.jpg, 1200×630) und die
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
  en: "The Tvheadend alternative with full Kodi support.",
  de: "Die Tvheadend-Alternative mit vollem Kodi-Support.",
  es: "La alternativa a Tvheadend con soporte completo para Kodi.",
};
const lines = { en: "TV subscriptions, M3U, Xtream Codes and Plex", de: "TV-Abos, M3U, Xtream Codes und Plex", es: "Suscripciones de TV, M3U, Xtream Codes y Plex" };

const mark = readFileSync(resolve(root, "src/brand/cow-mark.svg"), "utf8");
const url = (file) => pathToFileURL(resolve(root, file)).href;

function ogHtml(title, line) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:B;src:url("${url("src/fonts/bricolage.woff2")}");font-weight:200 800}
  body{margin:0;width:1200px;height:630px;overflow:hidden;color:#f6efe2;font-family:B;
    background:linear-gradient(90deg,rgb(11 17 32/.9),rgb(11 17 32/.6) 45%,transparent 65%),url("${url("public/img/hero.webp")}") 100% 62%/cover}
  .l{height:630px;box-sizing:border-box;padding:52px 60px 56px;display:flex;flex-direction:column}
  .brand{display:flex;align-items:center;gap:14px;font-weight:800;font-size:42px;color:#e0b088;letter-spacing:-1px}
  .brand svg{width:76px;height:76px}
  .brand span{color:#8fd296}
  h1{max-width:620px;margin:auto 0 26px;font-size:70px;line-height:1;letter-spacing:-2.3px;font-weight:800}
  p{margin:0;font-size:30px;font-weight:600;color:#dcd9d6}
  </style></head><body><div class="l">
    <div class="brand">${mark.replace(/ width="128" height="128"/, "")}<div>Stream<span>Cow</span></div></div>
    <h1>${title.replace("Kodi-", "Kodi\u2011")}</h1>
    <p>${line}</p>
  </div></body></html>`;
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
    ...Object.entries(texts).map(([lang, t]) => ({ out: `public/og-${lang}.jpg`, html: ogHtml(t, lines[lang]), w: 1200, h: 630 })),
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
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    await page.screenshot({
      path: resolve(root, job.out),
      ...(job.out.endsWith(".jpg") ? { type: "jpeg", quality: 86 } : {}),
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
