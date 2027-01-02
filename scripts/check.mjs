#!/usr/bin/env node
/**
 * Verhaltenstest der gebauten Seite: Aufnahmen, Überlauf, Konsole.
 *
 *   npm run build && npm run preview -- --port 4321 --strictPort
 *   npm run check          (CHECK_URL prüft eine andere Adresse, z. B. https://streamcow.org/)
 *
 * Playwright wie bei scripts/og.mjs (PLAYWRIGHT_MODULE, CHROME_PATH).
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { constants, gunzipSync } from "node:zlib";

// Der ISO-Baukasten muss dem geprüften Stand im Repo streamcow entsprechen.
execFileSync(process.execPath, [new URL("coreos-sync.mjs", import.meta.url).pathname, "--check"], { stdio: "inherit" });

/** Kleinstes ISO mit /IMAGES/IGNITION.IMG: Bereich ab Byte 122880, 81920 Byte lang. */
function tinyIso() {
  const iso = Buffer.alloc(2048 * 200, 0xab).fill(0, 32768, 204800);
  iso.write("\x01CD001", 32768, "latin1");
  iso.writeUInt32LE(200, 32768 + 80);
  const record = (at, name, sector, length) => {
    iso[at] = 33 + name.length + ((33 + name.length) % 2);
    iso.writeUInt32LE(sector, at + 2);
    iso.writeUInt32LE(length, at + 10);
    iso[at + 32] = name.length;
    iso.write(name, at + 33, "latin1");
  };
  record(32768 + 156, "\0", 20, 2048);
  record(40960, "IMAGES", 30, 2048);
  record(61440, "IGNITION.IMG;1", 60, 81920);
  return iso;
}

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? "playwright");
const url = (process.env.CHECK_URL ?? "http://localhost:4321/").replace(/\/?$/, "/");
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
/** Neuer Besucher; das Banner ist schon mit „Nur notwendige“ beantwortet, sonst läge es über der Seite. */
async function tab(options) {
  const page = await browser.newPage(options);
  await page.addInitScript(() => localStorage.getItem("streamcow-consent") ?? localStorage.setItem("streamcow-consent", `no ${Date.now()}`));
  return page;
}

/** Banner: ohne Zustimmung geht nichts hinaus, danach nur das Versprochene, nach dem Widerruf nichts mehr. */
async function consent(path) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  const sent = [];
  await context.route((u) => u.origin !== new URL(url).origin, (r) => {
    sent.push({ to: r.request().url(), ...(r.request().postDataJSON()?.payload ?? {}) });
    return r.fulfill({ status: 200, headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*" }, json: {} });
  });
  await page.goto(`${url}${path}?geheim=1`, { waitUntil: "load" });
  const banner = page.locator("[data-consent]");
  if (!(await banner.count())) {
    await context.close();
    return console.log(`ok: ${url}${path} ohne Statistik`);
  }
  const yes = banner.locator("[data-choice=yes]");
  const no = banner.locator("[data-choice=no]");
  await banner.waitFor({ state: "visible" });
  const [a, b] = [await yes.boundingBox(), await no.boundingBox()];
  assert.deepEqual([a.width, a.height], [b.width, b.height], "beide Antworten gleich groß");
  const look = (l) => l.evaluate((e) => ["color", "backgroundColor", "borderColor", "fontWeight"].map((k) => getComputedStyle(e)[k]));
  assert.deepEqual(await look(yes), await look(no), "beide Antworten gleich auffällig");
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 700 });
    const box = await banner.boundingBox();
    assert.ok(box.x >= 0 && box.x + box.width <= width && box.y >= 0 && box.y + box.height <= 700, `Banner passt bei ${width}px`);
    if (process.env.BILDER) await page.screenshot({ path: `${process.env.BILDER}/${path.slice(0, 2) || "en"}-banner-${width}.png` });
  }
  const view = async (id) => {
    await page.evaluate((x) => { const e = document.getElementById(x); e.scrollIntoView({ behavior: "instant", block: "center" }); }, id);
    await page.waitForTimeout(2600);
  };
  await view("compare");
  assert.deepEqual(sent, [], "vor der Wahl geht nichts hinaus");
  await no.click();
  assert.ok(!(await banner.isVisible()));
  await page.reload({ waitUntil: "load" });
  await view("compare");
  assert.ok(!(await banner.isVisible()), "Ablehnung bleibt gemerkt");
  assert.deepEqual(sent, [], "nach der Ablehnung geht nichts hinaus");

  const settings = page.locator("footer [data-consent-open]");
  await settings.click();
  assert.equal(await no.getAttribute("aria-pressed"), "true");
  await yes.click();
  await view("compare");
  await page.fill("[name=host]", "geheim.example.org");
  await page.locator(".footer-me a[href*='github.com']").first().click();
  await page.waitForTimeout(300);
  assert.ok(sent.filter((x) => x.website).every((x) => x.to === "https://gateway.umami.is/api/send" && x.url === new URL(url + path).pathname));
  assert.equal(sent.filter((x) => x.website && !x.name).length, 1, "ein Seitenaufruf");
  const names = sent.map((x) => x.name);
  for (const n of ["Abschnitt: compare", "Link: github.com"]) assert.equal(names.filter((x) => x === n).length, 1, `${n}: ${names}`);
  assert.ok(!JSON.stringify(sent).includes("geheim"), "keine Parameter, keine Eingaben");

  await page.goto(url + path, { waitUntil: "load" });
  await page.waitForTimeout(300);
  assert.ok(!(await banner.isVisible()), "Zustimmung bleibt gemerkt");
  await settings.click();
  await no.click();
  sent.length = 0;
  await view("faq");
  await page.reload({ waitUntil: "load" });
  await view("compare");
  assert.deepEqual(sent, [], "nach dem Widerruf geht nichts hinaus");
  await context.close();
  console.log(`ok: ${url}${path} Einwilligung`);
}

try {
  for (const path of ["", "de/", "es/"]) {
    await consent(path);
    const page = await tab({ viewport: { width: 1280, height: 900 } });
    const problems = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("pageerror", (e) => problems.push(String(e)));
    page.on("response", (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
    page.on("request", (r) => {
      if (new URL(r.url()).origin !== new URL(url).origin && !r.url().startsWith("data:")) problems.push(`fremd: ${r.url()}`);
    });
    await page.goto(url + path, { waitUntil: "load" });
    const text = (sel) => page.textContent(sel);

    // Drei Sprachen: Kopfdaten, Umschalter, Aussage zum Plugin
    const lang = path.slice(0, 2) || "en";
    assert.equal(await page.getAttribute("html", "lang"), lang);
    assert.deepEqual(await page.$$eval('link[rel="alternate"][hreflang]', (l) => l.map((x) => x.hreflang)), ["en", "de", "es", "x-default"]);
    assert.equal(await page.$$eval('meta[property="og:locale:alternate"]', (l) => l.length), 2);
    const langMenu = page.locator("[data-lang-menu]");
    await langMenu.locator("summary").click();
    assert.deepEqual(await langMenu.locator("a").evaluateAll((l) => l.map((x) => x.getAttribute("href"))), ["/", "/de/", "/es/"].map((p) => new URL(url).pathname.replace(/\/$/, "") + p));
    assert.equal(await langMenu.locator("a[aria-current]").getAttribute("lang"), lang);
    await page.keyboard.press("Escape");
    assert.ok(!(await langMenu.locator("a").first().isVisible()), "Escape schließt das Sprachmenü");
    assert.ok(await page.isVisible(".speaks"));
    // Geräte statt Architektur-Kürzel (nur "Android mit x86" ist gewollt), zwei Stufen
    assert.ok((await page.$$eval(".platform-used li", (l) => l.length)) > 0);
    assert.doesNotMatch(await text("body"), /arm64|armeabi|aarch64|x86_64|i686/i);

    // Aufnahmen aus Kodi laufen erst, wenn sie zu sehen sind, und lassen sich anhalten
    assert.equal(await page.$$eval("[data-clip]", (l) => l.length), 3);
    for (const video of await page.$$("[data-clip]")) {
      assert.ok(await video.evaluate((v) => v.paused), "außerhalb des Bildes angehalten");
      await video.scrollIntoViewIfNeeded();
      const button = await video.evaluateHandle((v) => v.parentElement.querySelector("[data-clip-toggle]"));
      assert.ok(await button.isVisible());
      // Playwrights Chromium kann kein H.264: dann genügt, dass die Datei wirklich da ist.
      const h264 = await video.evaluate((v) => v.canPlayType('video/mp4; codecs="avc1.64001f"') !== "");
      if (h264) {
        await page.waitForFunction((v) => !v.paused && v.currentTime > 0, video);
        await button.click();
        assert.ok(await video.evaluate((v) => v.paused), "Knopf hält an");
      }
      const head = await page.request.head(await video.evaluate((v) => v.src));
      assert.equal(head.status(), 200);
      assert.ok((await page.request.get(await video.evaluate((v) => v.poster))).ok());
      await page.evaluate(() => scrollTo(0, 0));
    }

    // Kein Werben mit einer Anzahl: das Angebot ändert sich.
    assert.ok((await page.$$eval(".countries li", (l) => l.length)) > 0);
    assert.doesNotMatch(await text("#providers"), /zwölf|twelve|\bdoce\b/i);
    for (const id of ["speed", "rewind", "archive", "teletext", "subtitles", "audio", "formats", "connection", "source"]) assert.ok(await page.isVisible(`#${id}`), id);
    // Tvheadend-Alternative und Kodi stehen vorn: Kurzvergleich, Aufnahme, Plugin; Hero und Übersicht führen zu jedem Thema
    assert.deepEqual(await page.$$eval("main > section", (l) => l.slice(1, 4).map((x) => x.id)), ["tvheadend", "demo", "kodi"]);
    for (const at of ["title", "h1", "#tvheadend h2"]) assert.match(await text(at), /Tvheadend/, `${at}: Tvheadend`);
    assert.match(await text("h1"), /Kodi/);
    assert.match(await text(".switch-honest"), /tuner|sintonizador/i, "Grenzen stehen dabei");
    assert.equal(await page.$$eval(".hero-feats a", (l) => new Set(l.map((x) => x.hash)).size), 9);
    assert.equal(await page.$$eval(".inside a", (l) => new Set(l.map((x) => x.hash)).size), 16);
    assert.equal(await page.$$eval("#archive .legend li", (l) => l.length), 3);
    // Werbeblöcke: beide Bilder in der Sprache der Seite, Links zu Anbietern und Themenseite
    assert.deepEqual(await page.$$eval("#ad-breaks .shot img", (l) => l.map((x) => x.getAttribute("src").split("/").pop())), [`s-${lang}-r-ads.webp`, `s-${lang}-r-adend.webp`]);
    assert.equal(await page.$$eval("#ad-breaks .ad-links a", (l) => l.length), 2);
    // Vergleich, Bildschirmfotos, Vergrößern
    assert.equal(await page.$$eval(".versus-group[open]", (l) => l.length), 7);
    assert.ok((await page.$$eval(".versus tbody tr", (l) => l.length)) >= 45);
    assert.ok((await page.$$eval(".shot", (l) => l.length)) >= 25);
    await page.click('[data-zoom][href*="-r-start"]');
    await page.waitForSelector("[data-zoom-dialog] img", { state: "visible" });
    assert.match(await page.getAttribute("[data-zoom-dialog] img", "src"), { "": /s-en-r-start/, "de/": /s-de-r-start/, "es/": /s-e[ns]-r-start/ }[path]);
    await page.keyboard.press("Escape");
    assert.ok(!(await page.isVisible("[data-zoom-dialog]")));

    // Jeder Menüpunkt landet auf seinem Abschnitt (Abschnitte werden erst beim Zeigen berechnet)
    for (const id of await page.$$eval("#site-nav a[href^='#']", (as) => as.map((a) => a.hash.slice(1)))) {
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await page.click(`#site-nav a[href="#${id}"]`);
      const top = () => page.$eval(`#${id}`, (e) => Math.round(e.getBoundingClientRect().top));
      let last;
      for (let n = 0; n < 40 && (last !== (last = await top()) || n < 4); n++) await page.waitForTimeout(150);
      assert.ok(Math.abs(last - 84) <= 6 || Math.abs(last) <= 6, `#${id} landet bei ${last}px`);
    }
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));

    for (const width of [320, 390, 768, 861, 1024, 1181, 1201, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert.ok(over <= 0, `${width}px: ${over}px Überlauf`);
      const bar = await page.$eval(".topbar", (e) => e.offsetHeight);
      assert.ok(bar <= 70, `${width}px: Kopfzeile bricht um (${bar}px)`);
      await langMenu.locator("summary").click();
      const box = await langMenu.locator("div").boundingBox();
      assert.ok(box.x >= 0 && box.x + box.width <= width, `${width}px: Sprachmenü ragt hinaus`);
      await page.keyboard.press("Escape");
    }
    for (const img of await page.$$("main img:not(dialog img)")) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((i) => i.decode());
    }
    const dead = await page.$$eval('a[href^="#"]', (as) => as.map((a) => a.getAttribute("href")).filter((h) => !document.querySelector(h)));
    assert.deepEqual(dead, []);
    assert.deepEqual(problems, []);
    // Strukturierte Daten: lesbar, Fragen vollständig
    const graph = JSON.parse(await text('script[type="application/ld+json"]'))["@graph"];
    for (const s of graph.find((x) => x["@type"] === "SoftwareApplication").screenshot) assert.ok((await page.request.head(url + new URL(s.contentUrl).pathname.slice(1))).ok(), s.contentUrl);
    const description = await page.getAttribute('meta[name="description"]', "content");
    assert.ok(description.length >= 100 && description.length <= 165, `Startseite ${lang}: Beschreibung ${description.length} Zeichen`);
    assert.equal(graph.find((x) => x["@type"] === "FAQPage").mainEntity.length, await page.$$eval(".faq details", (l) => l.length));
    for (const v of graph.filter((x) => x["@type"] === "VideoObject"))
      for (const file of [v.contentUrl, v.thumbnailUrl]) assert.ok((await page.request.head(url + new URL(file).pathname.slice(1))).ok(), file);
    const guides = await page.$$eval(".footer-guides:not(.footer-docs) a", (l) => l.map((a) => a.getAttribute("href")));
    assert.equal(guides.length, 6);
    // Doku: aus Kopf, Hero, Installation und Fußzeile erreichbar
    const docsHome = await page.getAttribute(".docs-link", "href");
    assert.equal(docsHome, new URL(url).pathname + { en: "docs/", de: "de/doku/", es: "es/docs/" }[lang]);
    for (const at of [".hero", "#install", ".footer-docs"]) assert.ok((await page.locator(`${at} a[href="${docsHome}"]`).count()) > 0, `${at}: Link zur Doku`);
    // Kodi vorn, aber nicht als einziges Gerät
    for (const at of [".hero .lead", "#kodi .lead"]) assert.match(await text(at), /browser|navegador/i, `${at}: nicht nur Kodi`);
    // Entwickler und Unterstützung: Fußzeile, Hero und Installation; leere Profile erscheinen nicht
    const me = await page.getAttribute(".footer-me a", "href");
    assert.equal(me, new URL(url).pathname + { en: "about/", de: "de/ueber-mich/", es: "es/sobre-mi/" }[lang]);
    for (const at of [".hero", "#install", ".footer-me"]) assert.ok((await page.locator(`${at} a[href^="https://buymeacoffee.com/"]`).count()) > 0, `${at}: Buy Me a Coffee`);
    assert.equal(await page.$$eval('a[href=""]', (l) => l.length), 0);
    // Kontakt und Datenschutz
    const legal = await page.$$eval(".footer-legal a", (l) => [...new Set(l.map((a) => a.pathname))]);
    assert.deepEqual(legal, [new URL(url).pathname + { en: "privacy/", de: "de/datenschutz/", es: "es/privacidad/" }[lang]]);
    await page.close();
    console.log(`ok: ${url}${path}`);

    // Alle Kapitel der Doku, dazu: Menü am Handy, Kopieren, Vergrößern
    const start = await tab({ viewport: { width: 1280, height: 900 } });
    await start.goto(new URL(docsHome, url).href);
    const docs = await start.$$eval(".docs-menu a", (l) => l.map((a) => a.getAttribute("href")));
    assert.equal(docs.length, 24);
    assert.equal(docs[0], docsHome);
    await start.click(".docs-text [data-zoom]");
    await start.waitForSelector("[data-zoom-dialog] img", { state: "visible" });
    await start.keyboard.press("Escape");
    await start.setViewportSize({ width: 390, height: 800 });
    await start.waitForFunction(() => !document.querySelector(".docs-menu").open);
    await start.click(".docs-menu summary");
    assert.ok(await start.isVisible(".docs-menu a[aria-current=page]"));
    await start.context().grantPermissions(["clipboard-read", "clipboard-write"]);
    await start.goto(new URL(docs[6], url).href);
    await start.click(".docs-text [data-copy]");
    assert.match(await start.evaluate(() => navigator.clipboard.readText()), /access-reset/);
    await start.close();
    const targets = new Map();
    const idsOf = async (g, to) => {
      if (!targets.has(to)) targets.set(to, new Set([...(await (await g.request.get(new URL(to, url).href)).text()).matchAll(/ id="([^"]+)"/g)].map((m) => m[1])));
      return targets.get(to);
    };

    // Themenseiten und Doku
    for (const guide of [...guides, ...docs, me, ...legal]) {
      const g = await tab({ viewport: { width: 1280, height: 900 } });
      g.on("console", (m) => m.type() === "error" && problems.push(m.text()));
      g.on("pageerror", (e) => problems.push(String(e)));
      g.on("response", (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
      await g.goto(new URL(guide, url).href);
      assert.equal(await g.getAttribute("html", "lang"), lang);
      assert.equal(await g.$$eval("h1", (l) => l.length), 1);
      assert.equal(new URL(await g.getAttribute('link[rel="canonical"]', "href")).pathname, guide);
      const title = await g.title();
      const description = await g.getAttribute('meta[name="description"]', "content");
      assert.ok(title.length <= 70, `${guide}: Titel ${title.length} Zeichen`);
      assert.ok(description.length >= 100 && description.length <= 165, `${guide}: Beschreibung ${description.length} Zeichen`);
      JSON.parse(await g.textContent('script[type="application/ld+json"]'));
      const alternates = await g.$$eval('link[rel="alternate"][hreflang]', (l) => l.map((x) => new URL(x.href).pathname));
      assert.equal(alternates.length, 4);
      for (const to of [...alternates, ...(await g.$$eval("main a[href^='/'], footer a[href^='/']", (l) => l.map((a) => a.pathname)))])
        assert.ok((await g.request.head(new URL(to, url).href)).ok(), `${guide} -> ${to}`);
      for (const [to, hash] of await g.$$eval("main a[href*='#']", (l) => l.filter((a) => a.origin === location.origin).map((a) => [a.pathname, decodeURIComponent(a.hash.slice(1))])))
        assert.ok((await idsOf(g, to)).has(hash), `${guide} -> ${to}#${hash}: Abschnitt fehlt`);
      for (const img of await g.$$("main img:not(dialog img)")) {
        await img.scrollIntoViewIfNeeded();
        await img.evaluate((i) => i.decode());
      }
      for (const width of [320, 768, 1440]) {
        await g.setViewportSize({ width, height: 800 });
        assert.ok((await g.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, `${guide} ${width}px: Überlauf`);
      }
      // Themenseite MCP: Prompts lassen sich kopieren, Fragen stehen auch in den strukturierten Daten
      const prompt = g.locator("#orf-on .prompt");
      if (await prompt.count()) {
        await g.context().grantPermissions(["clipboard-read", "clipboard-write"]);
        await prompt.locator("[data-copy]").click();
        assert.equal(await g.evaluate(() => navigator.clipboard.readText()), await prompt.locator("code").textContent());
        const faq = JSON.parse(await g.textContent('script[type="application/ld+json"]'))["@graph"].find((x) => x["@type"] === "FAQPage");
        assert.equal(faq.mainEntity.length, await g.locator("#faq details").count());
      }
      assert.deepEqual(problems, []);
      await g.close();
      console.log(`ok: ${guide}`);
    }

    // Installation: Formular immer da, Kopieren und Laden erst nach der Veröffentlichung
    const visit = await tab({ viewport: { width: 390, height: 800 }, acceptDownloads: true, timezoneId: "Europe/Vienna" });
    visit.on("pageerror", (e) => problems.push(String(e)));
    await visit.goto(url + path);
    const links = await visit.$$eval("a[href*='github.com/matthias1232/streamcow']:not([href$='/streamcow-site'])", (l) => l.length);
    const open = (await visit.locator("[data-command] [data-copy]").count()) > 0;
    const vmWay = (await visit.locator("[data-ways]").count()) > 0;
    const isoButton = visit.locator("[data-iso]");
    const from = await visit.getAttribute("[data-command]", "data-command");
    assert.ok(from === "https://github.com/matthias1232/streamcow/releases/download/install/install.sh", from);
    const base = `curl -fsSL ${from} | sudo sh`;
    const end = lang === "de" ? " --lang de" : "";
    const shown = () => visit.textContent("[data-command] code");
    const refused = async (why) => {
      assert.ok(await visit.isVisible("#builder-problem"), why);
      assert.equal(await shown(), "…", why);
      if (open) assert.ok(await visit.isDisabled("[data-command] [data-copy]"), why);
      if (await isoButton.count()) assert.ok(await isoButton.isDisabled(), why);
    };
    const allowed = async (why) => assert.ok(!(await visit.isVisible("#builder-problem")), `${why}: ${await visit.textContent("#builder-problem")}`);
    if (open) {
      assert.ok(links >= 3);
      assert.equal(await visit.locator(`a[href="${from}"]`).count(), 0, "Links auf das Skript zählten als Download");
    }
    else {
      assert.equal(links, 0, "vor der Veröffentlichung keine Links aufs Repo");
      await visit.waitForSelector(".note-soon strong", { state: "visible" }); // Abschnitte werden erst beim Zeigen berechnet
      assert.equal(await visit.locator(".install-main button:not([disabled])").count(), 0, "nichts zu kopieren oder zu laden");
      assert.equal(await visit.locator(".install-main .locked").count(), 7);
    }
    assert.equal(await shown(), base + (end && ` -s --${end}`));
    await visit.fill("[name=host]", "192.168.1.10");
    assert.equal(await shown(), `${base} -s -- --host 192.168.1.10${end}`);
    await visit.selectOption("[name=tls]", "letsencrypt");
    await refused("Let's Encrypt mit IP-Adresse");
    await visit.fill("[name=host]", "tv.example.org");
    await visit.fill("[name=email]", "ich@example.org");
    await visit.fill("[name=admin-port]", "9443");
    assert.equal(await shown(), `${base} -s -- --host tv.example.org --tls letsencrypt --email ich@example.org --admin-port 9443${end}`);
    await allowed("gute Angaben");
    const tryBad = async (list) => {
      for (const [name, bad, good] of list) {
        await visit.fill(`[name=${name}]`, bad);
        await refused(`${name}=${bad}`);
        assert.equal(await visit.locator("[data-builder] [aria-invalid=true]").count(), 1, name);
        await visit.fill(`[name=${name}]`, good);
        await allowed(`${name}=${good}`);
      }
    };
    await tryBad([
      ["host", "x;reboot", "tv.example.org"],
      ["host", "$(id).example.org", "tv.example.org"],
      ["host", "https://tv.example.org", "tv.example.org"],
      ["email", "a'b@example.org", ""],
      ["port", "9443", "443"],
      ["port", "8248", "443"],
      ["port", "70000", "443"],
    ]);

    // Fertige VM
    if (vmWay) {
      const pub = "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl ich@rechner";
      assert.ok(!(await visit.isVisible("[name=hostname]")));
      await visit.check("[data-ways] [value=vm]");
      await visit.waitForSelector("[name=hostname]", { state: "visible" });
      assert.ok(!(await visit.isVisible("[data-command]")), "Befehl gehört zum anderen Weg");
      await visit.waitForLoadState("networkidle");
      assert.equal(await visit.inputValue("[name=timezone]"), "Europe/Vienna", "eigene Zeitzone");
      assert.ok(await visit.isVisible("[data-no-key]"));
      await allowed("Vorgaben der VM");
      await visit.selectOption("[name=network]", "fixed");
      await visit.waitForSelector("#builder-problem", { state: "visible" }); // vm.ts lädt noch
      await refused("feste IP ohne Adresse");
      await visit.fill("[name=address]", "192.168.1.50/24");
      await visit.fill("[name=gateway]", "192.168.1.1");
      await visit.fill("[name=dns]", "192.168.1.1, 9.9.9.9");
      await allowed("feste IP");
      await tryBad([
        ["hostname", "mein server", "tv"],
        ["address", "192.168.1.50", "192.168.1.50/24"],
        ["gateway", "10.0.0.1", "192.168.1.1"],
        ["dns", "dns.example.org", "9.9.9.9"],
        ["ntp", "300.1.1.1", "ptbtime1.ptb.de"],
        ["keys", "ssh-ed25519 AAAA", pub],
        ["keys", "-----BEGIN OPENSSH PRIVATE KEY-----", ""],
      ]);
      await visit.setInputFiles("[data-keys-file]", { name: "id", mimeType: "text/plain", buffer: Buffer.from("-----BEGIN OPENSSH PRIVATE KEY-----\ngeheim") });
      await visit.waitForSelector("#builder-problem", { state: "visible" });
      await refused("private Datei");
      assert.ok(!(await visit.inputValue("[name=keys]")).includes("geheim"), "privater Schlüssel bleibt draußen");
      await visit.fill("[name=keys]", "");
      await visit.setInputFiles("[data-keys-file]", { name: "id.pub", mimeType: "text/plain", buffer: Buffer.from(`${pub}\n`) });
      await visit.waitForFunction((k) => document.querySelector("[name=keys]").value === k, pub);
      await allowed("öffentliche Datei");
      assert.ok(!(await visit.isVisible("[data-no-key]")));

      // Vor der Veröffentlichung stehen die Adressen der ISOs nur als Text da
      if (!open)
        assert.deepEqual(await visit.$$eval("[data-file$='.iso'] code", (l) => l.filter((x) => x.checkVisibility()).map((x) => x.textContent)), [
          "https://github.com/matthias1232/streamcow/releases/download/images/streamcow-vm.iso",
          "https://github.com/matthias1232/streamcow/releases/download/images/streamcow-vm-arm.iso",
        ]);
      // Heruntergeladenes ISO wählen, der Browser schreibt die Angaben hinein
      if (await isoButton.count()) {
        const release = open && "https://github.com/matthias1232/streamcow/releases/download/images";
        assert.deepEqual(await visit.$$eval("[data-original]", (l) => l.map((a) => a.href)), [`${release}/streamcow-vm.iso`, `${release}/streamcow-vm-arm.iso`]);
        assert.ok(await isoButton.isDisabled(), "ohne Datei nichts zu erstellen");
        const texts = JSON.parse(await isoButton.getAttribute("data-say"));
        const choose = async (buffer, text, name = "streamcow-vm.iso") => {
          await visit.setInputFiles("[data-iso-file]", { name, mimeType: "application/x-iso9660-image", buffer });
          await visit.waitForFunction((t) => document.querySelector("[data-iso-status]").textContent === t, text.replace("{name}", name));
        };
        const original = tinyIso();
        await choose(Buffer.alloc(300000, 1), texts.wrong, "anderes.iso");
        assert.ok(await isoButton.isDisabled(), "fremde Datei");
        await choose(original.subarray(0, 300000), texts.short);
        assert.ok(await isoButton.isDisabled(), "abgebrochener Download");
        original.fill(7, 122880, 204800); // das veröffentlichte ISO bringt Vorgaben mit
        await choose(original, texts.chosen);
        for (const key of ["orfon", "yalloch"]) await visit.check(`[name=providers][value=${key}]`);
        const [download] = await Promise.all([visit.waitForEvent("download"), isoButton.click()]);
        for (const key of ["orfon", "yalloch"]) await visit.uncheck(`[name=providers][value=${key}]`);
        assert.equal(download.suggestedFilename(), "tv-ready.iso");
        assert.equal(await visit.textContent("[data-iso-status]"), texts.ready.replace("{name}", "tv-ready.iso"));
        const made = readFileSync(await download.path());
        assert.equal(made.length, original.length);
        assert.ok(made.subarray(0, 122880).equals(original.subarray(0, 122880)), "Original unverändert");
        const config = gunzipSync(made.subarray(122880, 204800), { finishFlush: constants.Z_SYNC_FLUSH }).toString("latin1");
        assert.ok(config.includes(pub) && config.includes("streamcow-install.service"));
        const target = /"path":"\/etc\/streamcow\/target\.ign"[^}]*?base64,([A-Za-z0-9+/=]+)/.exec(config)?.[1] ?? "";
        const setup = /"path":"\/etc\/streamcow\/setup\.env"[^}]*?base64,([A-Za-z0-9+/=]+)/.exec(config)?.[1] ?? "";
        assert.match(Buffer.from(target, "base64").toString(), /"path":"\/etc\/hostname"/);
        assert.ok(Buffer.from(setup, "base64").toString().includes(`ARGUMENTE='--host tv.example.org --tls letsencrypt --admin-port 9443 --providers orfon,yalloch${end}'`));
        assert.ok(made.subarray(204800).equals(original.subarray(204800)), "Rest unverändert");
        assert.ok(!(await isoButton.isDisabled()), "noch einmal mit anderen Angaben");
      }
    }
    // Proxmox-Container: dieselben Felder, daraus ein Befehl für die Shell des Hosts
    if (vmWay) {
      await visit.fill("[name=ntp]", "300.1.1.1"); // gibt es hier nicht, darf also nicht stören
      await visit.check("[data-ways] [value=lxc]");
      await visit.waitForSelector("[data-proxmox]", { state: "visible" });
      assert.equal(await visit.locator(".install-main .install-steps > li:visible").count(), 6);
      for (const [name, there] of [["ntp", false], ["disk", true], ["hostname", true], ["admin-port", true]]) assert.equal(await visit.isVisible(`[name=${name}]`), there, name);
      const script = await visit.getAttribute("[data-proxmox]", "data-proxmox");
      assert.equal(script, "https://github.com/matthias1232/streamcow/releases/download/images/streamcow-proxmox.sh");
      const box = () => visit.textContent("[data-proxmox] code");
      await visit.fill("[name=keys]", "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl Mia's $(id)");
      await visit.fill("[name=disk]", "100");
      await visit.selectOption("[name=updateHour]", "5");
      const all = `curl -fsSL ${script} | bash -s -- --hostname tv --ip 192.168.1.50/24 --gateway 192.168.1.1 --dns '9.9.9.9' --disk 100 --timezone Europe/Vienna --update-hour 5`.replaceAll("'", "");
      assert.equal(await box(), `${all} --ssh-key 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl Mia'\\''s $(id)' --host tv.example.org --tls letsencrypt --admin-port 9443${end}`);
      // Die Shell macht daraus wieder genau die Angaben, auch mit Anführungszeichen im Kommentar
      const seen = execFileSync("bash", ["-c", `bash() { shift 2; printf '%s\\n' "$@"; }; curl() { :; }; ${await box()}`], { encoding: "utf8" }).split("\n");
      assert.ok(seen.includes("ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl Mia's $(id)"), seen.join("|"));
      for (const [name, bad, good] of [["disk", "5", "32"], ["hostname", "x;reboot", "streamcow"], ["gateway", "10.0.0.1", "192.168.1.1"]]) {
        await visit.fill(`[name=${name}]`, bad);
        assert.ok(await visit.isVisible("#builder-problem"), name);
        assert.equal(await box(), "…", name);
        await visit.fill(`[name=${name}]`, good);
        await allowed(name);
      }
      await visit.selectOption("[name=network]", "dhcp");
      await visit.fill("[name=dns]", "");
      await visit.fill("[name=keys]", "");
      await visit.selectOption("[name=updateHour]", "3");
      assert.equal(await box(), `curl -fsSL ${script} | bash -s -- --timezone Europe/Vienna --host tv.example.org --tls letsencrypt --admin-port 9443${end}`);
      assert.equal(await visit.locator("[data-proxmox] [data-copy]").count(), (await isoButton.count()) ? 1 : 0);
      for (const file of ["streamcow-proxmox", "streamcow-proxmox-arm"]) {
        const box = visit.locator(`[data-file="${file}.tar.zst"]`);
        assert.match(await box.locator("code").textContent(), new RegExp(`/${file}\\.tar\\.zst$`));
        assert.equal(await box.locator("[data-copy]").count(), (await isoButton.count()) ? 1 : 0);
      }
    }
    // Anbieter ohne Konto und Podman gelten für alle Wege
    await visit.check("[data-ways] [value=linux]");
    await visit.fill("[name=host]", "");
    await visit.selectOption("[name=tls]", "selfsigned");
    await visit.fill("[name=admin-port]", "8443");
    for (const key of ["orfon", "yalloch"]) await visit.check(`[name=providers][value=${key}]`);
    await visit.selectOption("[name=engine]", "podman");
    assert.equal(await shown(), `${base} -s -- --providers orfon,yalloch --engine podman${end}`);

    // Compose-Generator
    const out = (name) => visit.textContent(`[data-out=${name}] code`);
    await visit.check("[data-ways] [value=compose]");
    await visit.waitForFunction(() => /[0-9a-f]{96}/.test(document.querySelector("[data-out=env] code").textContent));
    assert.ok(await visit.isVisible("#builder-problem"), "Adresse fehlt noch");
    assert.match(await out("compose"), /192\.168\.1\.10/, "Beispiel ohne Adresse");
    if (open) assert.ok(await visit.isDisabled("[data-save=compose]"));
    await visit.fill("[name=host]", "192.168.1.20");
    await allowed("Compose");
    const compose = await out("compose");
    // Dieselben Einstellungen wie die Vorlage von install.sh, sonst fehlt nach einer Änderung dort etwas
    const template = readFileSync(`${process.env.STREAMCOW ?? "../streamcow"}/docker-compose.yml`, "utf8");
    const keys = [...template.matchAll(/^ {6}(STREAMCOW_[A-Z_]+|TZ):/gm)].map((m) => m[1]).filter((k) => !/ACME/.test(k));
    const secret = await out("env");
    for (const k of keys) assert.ok(compose.includes(`      ${k}: "`) || secret.includes(`${k}=`), `Compose-Datei ohne ${k}`);
    for (const line of template.matchAll(/^ {4}(command|image: docker|.*"127\.0\.0\.1:).*$/gm)) assert.ok(compose.includes(line[0]), `Compose-Datei ohne ${line[0]}`);
    assert.ok(compose.includes('STREAMCOW_PROVIDERS: "orfon,yalloch"') && compose.includes("- db:/var/lib/postgresql/data\n"));
    assert.ok(!/[0-9a-f]{48}/.test(compose), "Schlüssel nur in der eigenen Datei");
    assert.match(await out("start"), /podman-compose up -d/);
    await visit.selectOption("[name=storage]", "folder");
    await visit.fill("[name=recordings]", "/mnt/tv");
    await visit.selectOption("[name=secrets]", "inline");
    assert.ok(!(await visit.isVisible("[name=envFile]")) && !(await visit.isVisible("[data-out=env]")));
    assert.match(await out("compose"), /- \/opt\/streamcow\/data\/db:\/var[\s\S]*- \/mnt\/tv:\/data\/dvr:z/);
    assert.match(await out("compose"), /STREAMCOW_SECRET_KEY: "[0-9a-f]{96}"/);
    for (const [name, bad, good] of [["dir", "/opt/a b", "/opt/tv"], ["data", "/etc", "/srv/tv"], ["recordings", "mnt", ""], ["dir", "/opt/../etc", "/opt/tv"]]) {
      await visit.fill(`[name=${name}]`, bad);
      assert.ok(await visit.isVisible("#builder-problem"), `${name}=${bad}`);
      assert.equal(await out("compose"), "…");
      await visit.fill(`[name=${name}]`, good);
      await allowed(`${name}=${good}`);
    }
    if (open) {
      const [file] = await Promise.all([visit.waitForEvent("download"), visit.click("[data-save=compose]")]);
      assert.equal(file.suggestedFilename(), "compose.yaml");
      assert.equal(readFileSync(await file.path(), "utf8"), await out("compose"));
    }

    // Linux unbeaufsichtigt
    await visit.check("[data-ways] [value=auto]");
    await visit.waitForSelector("[name=system]", { state: "visible" });
    await visit.fill("[name=host]", "");
    await visit.fill("[name=hostname]", "tv");
    await visit.waitForSelector("#builder-problem", { state: "visible" }); // ohne Passwort und Schlüssel käme niemand hinein
    await visit.fill("[name=password]", "kurz");
    assert.ok(await visit.isVisible("#builder-problem"));
    await visit.fill("[name=password]", "probe-Passwort-1");
    await allowed("Passwort");
    for (const [system, start, label, name] of [["ubuntu", "#cloud-config\nautoinstall:", "CIDATA", "USER-DATA"], ["rhel", "# tv", "OEMDRV", "KS.CFG"], ["cloud", "#cloud-config\nhostname: tv", "CIDATA", "USER-DATA"]]) {
      await visit.selectOption("[name=system]", system);
      const text = await out("setup");
      assert.ok(text.startsWith(start), `${system}: ${text.slice(0, 60)}`);
      assert.ok(text.includes(`streamcow-install.sh --providers orfon,yalloch --engine podman${end}`) && text.includes("probe-Passwort-1"), system);
      if (!open) continue;
      const [file] = await Promise.all([visit.waitForEvent("download"), visit.click("[data-save=setup]")]);
      assert.equal(file.suggestedFilename(), "tv-setup.iso");
      const iso = readFileSync(await file.path());
      assert.equal(iso.toString("latin1", 32769, 32774), "CD001");
      assert.equal(iso.toString("latin1", 32808, 32840).trim(), label);
      assert.ok(iso.includes(name) && iso.includes(text), system);
    }
    for (const [name, bad, good] of [["user", "root", "tv"], ["user", "Tv 1", "streamcow"], ["hostname", "x;y", "tv"]]) {
      await visit.fill(`[name=${name}]`, bad);
      assert.ok(await visit.isVisible("#builder-problem"), `${name}=${bad}`);
      assert.equal(await out("setup"), "…");
      await visit.fill(`[name=${name}]`, good);
      await allowed(`${name}=${good}`);
    }
    for (const way of ["linux", ...(vmWay ? ["vm", "lxc"] : []), "auto", "compose"])
      for (const width of [320, 768, 1280]) {
        await visit.setViewportSize({ width, height: 800 });
        await visit.check(`[data-ways] [value=${way}]`);
        assert.ok((await visit.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, `Formular ${way} ${width}px: Überlauf`);
      }
    if (process.env.BILDER)
      for (const [width, way] of [[1280, "vm"], [390, "vm"], [1280, "linux"], [1280, "lxc"], [390, "lxc"], [1280, "auto"], [1280, "compose"], [390, "compose"]]) {
        await visit.setViewportSize({ width, height: 900 });
        await visit.check(`[data-ways] [value=${way}]`);
        await visit.locator("#install").screenshot({ path: `${process.env.BILDER}/${lang}-${way}-${width}.png` });
      }
    assert.deepEqual(problems, []);
    await visit.close();
  }
} finally {
  await browser.close();
}
