#!/usr/bin/env node
/**
 * Verhaltenstest der gebauten Seite: Fernseher, Menü, Überlauf, Konsole.
 *
 *   npm run build && npm run preview -- --port 4321 --strictPort
 *   npm run check          (CHECK_URL prüft eine andere Adresse, z. B. https://streamcow.org/)
 *
 * Playwright wie bei scripts/og.mjs (PLAYWRIGHT_MODULE, CHROME_PATH).
 */
import assert from "node:assert/strict";

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? "playwright");
const url = (process.env.CHECK_URL ?? "http://localhost:4321/").replace(/\/?$/, "/");
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
try {
  for (const path of ["", "de/"]) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const problems = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("pageerror", (e) => problems.push(String(e)));
    page.on("response", (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
    page.on("request", (r) => {
      if (new URL(r.url()).origin !== new URL(url).origin && !r.url().startsWith("data:")) problems.push(`fremd: ${r.url()}`);
    });
    await page.goto(url + path, { waitUntil: "load" });
    const text = (sel) => page.textContent(sel);
    const active = () => page.$eval(".plug.is-active", (b) => b.dataset.source);

    await page.click('[data-act="up"]');
    assert.equal(await text("[data-no]"), "2");
    await page.click('[data-act="down"]');
    await page.click('[data-act="down"]');
    assert.equal(await text("[data-no]"), "4", "vom ersten Sender rückwärts zum letzten");

    assert.equal(await active(), "0");
    await page.click('[data-source="0"]');
    assert.equal(await active(), "1", "Ausfall wechselt zur nächsten Quelle");
    assert.equal(await text("[data-no]"), "4", "Sender bleibt beim Ausfall gleich");
    await page.click('[data-source="1"]');
    await page.click('[data-source="2"]');
    assert.ok(await page.isVisible("[data-message]"), "ohne Quelle erscheint die Meldung");
    for (const i of [2, 1, 0]) await page.click(`[data-source="${i}"]`);
    assert.equal(await active(), "0", "erste Quelle hat wieder Vorrang");
    assert.ok(!(await page.isVisible("[data-message]")));

    await page.click('[data-act="back"]');
    assert.match(await text("[data-when]"), /10/);
    await page.click('[data-act="live"]');
    assert.equal(await text("[data-when]"), "Live");

    await page.click('[data-act="text"]');
    assert.ok(await page.isVisible("[data-teletext]"));
    await page.click('[data-act="text"]');
    assert.ok(!(await page.isVisible("[data-teletext]")));

    await page.focus('[data-digit="4"]');
    await page.keyboard.type("404");
    assert.match(await text("[data-message]"), /404/);
    await page.click('[data-digit="2"]');
    await page.waitForFunction(() => document.querySelector("[data-no]").textContent === "2");
    assert.ok(!(await page.isVisible("[data-message]")));

    assert.equal(await page.$$eval(".countries li", (l) => l.length), 12);
    assert.equal(await page.$$eval("[data-guide] li", (l) => l.length), 5);
    assert.equal(await page.$$eval("[data-guide] .on-air", (l) => l.length), 1);
    const idle = await text("[data-tune-state]");
    await page.click("[data-tune]");
    assert.match(await text("[data-tune-state]"), /\d/);
    await page.click("[data-tune]");
    assert.notEqual(await text("[data-tune-state]"), idle);

    // Vergleich, Bildschirmfotos, Vergrößern
    assert.equal(await page.$$eval(".versus-group[open]", (l) => l.length), 7);
    assert.ok((await page.$$eval(".versus tbody tr", (l) => l.length)) >= 45);
    assert.ok((await page.$$eval(".shot", (l) => l.length)) >= 25);
    await page.click('[data-zoom][href*="-osd"]');
    await page.waitForSelector("[data-zoom-dialog] img", { state: "visible" });
    assert.match(await page.getAttribute("[data-zoom-dialog] img", "src"), path ? /s-de-osd/ : /s-en-osd/);
    await page.keyboard.press("Escape");
    assert.ok(!(await page.isVisible("[data-zoom-dialog]")));

    for (const width of [320, 390, 768, 861, 1024, 1181, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert.ok(over <= 0, `${width}px: ${over}px Überlauf`);
    }
    for (const img of await page.$$("main img:not(dialog img)")) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((i) => i.decode());
    }
    const dead = await page.$$eval('a[href^="#"]', (as) => as.map((a) => a.getAttribute("href")).filter((h) => !document.querySelector(h)));
    assert.deepEqual(dead, []);
    assert.deepEqual(problems, []);
    await page.close();
    console.log(`ok: ${url}${path}`);
  }
} finally {
  await browser.close();
}
