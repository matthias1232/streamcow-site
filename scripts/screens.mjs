#!/usr/bin/env node
/**
 * Screenshots der gebauten Seite (Desktop/Mobil × hell/dunkel × EN/DE/ES).
 *
 *   npm run build && npm run preview -- --port 4321 --strictPort
 *   SCREENS_URL=http://localhost:4321/ npm run screens
 *
 * Ziel: SCREENS_DIR (Standard ../streamcow-site-screens). Playwright wie bei
 * scripts/og.mjs (PLAYWRIGHT_MODULE, CHROME_PATH).
 */
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? "playwright");
const url = (process.env.SCREENS_URL ?? "http://localhost:4321/").replace(/\/?$/, "/");
const dir = resolve(process.env.SCREENS_DIR ?? "../streamcow-site-screens");
mkdirSync(dir, { recursive: true });

const views = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
try {
  for (const [name, opts] of Object.entries(views)) {
    for (const scheme of ["light", "dark"]) {
      const ctx = await browser.newContext({ ...opts, colorScheme: scheme });
      const page = await ctx.newPage();
      for (const [lang, path] of [["en", ""], ["de", "de/"], ["es", "es/"]]) {
        await page.goto(url + path, { waitUntil: "load" });
        // Jedes Bild einmal ins Bild holen, damit loading="lazy" greift.
        for (const img of await page.$$("img:not(dialog img)")) {
          await img.scrollIntoViewIfNeeded();
          await img.evaluate((i) => i.decode());
        }
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await page.waitForLoadState("networkidle");
        await page.screenshot({ path: `${dir}/${lang}-${name}-${scheme}.png`, fullPage: true });
        await page.screenshot({ path: `${dir}/${lang}-${name}-${scheme}-top.png` });
        console.log(`${lang}-${name}-${scheme}`);
      }
      if (name === "mobile") {
        await page.goto(url, { waitUntil: "load" });
        await page.click("[data-nav-toggle]");
        await page.screenshot({ path: `${dir}/en-mobile-${scheme}-menu.png` });
        await page.goto(`${url}es/`, { waitUntil: "load" });
        await page.click("[data-lang-menu] summary");
        await page.screenshot({ path: `${dir}/es-mobile-${scheme}-lang.png` });
      }
      await page.goto(url + "404.html", { waitUntil: "load" });
      await page.screenshot({ path: `${dir}/404-${name}-${scheme}.png` });
      await ctx.close();
    }
  }
} finally {
  await browser.close();
}
console.log(`Screenshots in ${dir}`);
