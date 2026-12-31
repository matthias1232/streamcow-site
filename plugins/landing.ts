import type { Plugin } from "vite";
import type { LandingContent, Lang, Shot } from "../src/content/types";
import { execFileSync } from "node:child_process";
import { content, langs } from "../src/content";
import { guideKeys, guides, type GuideKey } from "../src/content/guides";
import { mediaLang } from "../src/content/media";
import { about, developer, profiles } from "../src/content/about";
import { legal, legalReady } from "../src/content/legal";
import { counter, released, repoUrl, umamiId, version } from "../src/content/release";
import { operatingSystem } from "../src/content/platforms";
import { doc, docIds, docPath, docsUi, type DocId } from "../src/docs";
import { aboutPage, aboutPath, docPage, esc, guidePage, guidePath, legalPage, legalPath, notFoundPage, page, pagePath } from "../src/sections";

interface Options {
  /** z. B. https://matthias1232.github.io – ohne Schrägstrich am Ende */
  origin: string;
}

interface Page {
  lang: Lang;
  title: string;
  description: string;
  imageAlt: string;
  /** Pfad derselben Seite in jeder Sprache */
  paths: Record<Lang, string>;
  graph: object[];
}

/** Aufnahmedatum je Video, bei neuen Aufnahmen mitziehen */
const clipDates: Record<string, string> = { zap: "2026-12-25T12:00:00+01:00", rewind: "2026-12-29T00:00:00+01:00", teletext: "2026-12-31T12:00:00+01:00" };

/** Alle Bildschirmfotos eines Inhalts, jedes einmal */
function shotsIn(node: unknown, found = new Map<string, Shot>()): Map<string, Shot> {
  if (!node || typeof node !== "object") return found;
  const s = node as Partial<Shot>;
  if (s.img && s.alt) {
    const key = `${s.lang ?? ""}${s.img}`;
    if (!found.has(key)) found.set(key, node as Shot);
  } else for (const value of Object.values(node)) shotsIn(value, found);
  return found;
}

const shotUrl = (lang: Lang, s: Shot, base: string, origin: string) => `${origin}${base}img/s-${s.lang ?? mediaLang(lang, s.img)}-${s.img}.webp`;

/** Bilder einer Themenseite */
function guideShots(lang: Lang, key: GuideKey): Shot[] {
  const all = [...shotsIn(content[lang]).values()];
  return guides[key][lang].sections.flatMap((x) => all.find((s) => s.img === x.shot) ?? []);
}

function imageObject(lang: Lang, s: Shot, base: string, origin: string): object {
  const url = shotUrl(lang, s, base, origin);
  return { "@type": "ImageObject", contentUrl: url, url, name: s.title, caption: s.body, description: s.alt, inLanguage: lang };
}

/** Seite, Programm, Fragen und Videos der Startseite für Suchmaschinen (schema.org). */
function homeGraph(c: LandingContent, base: string, origin: string): object[] {
  const url = origin + pagePath(c.lang, base);
  const clips = [c.demo.video, c.kodi.highlights.rewind.video, c.kodi.highlights.teletext.video];
  const titles = [c.demo.title, c.kodi.highlights.rewind.title, c.kodi.highlights.teletext.title];
  return [
    { "@type": "WebSite", "@id": `${origin}${base}#website`, name: "StreamCow", url: `${origin}${base}`, inLanguage: langs },
    {
      "@type": "SoftwareApplication",
      "@id": `${origin}${base}#app`,
      name: "StreamCow",
      applicationCategory: "MultimediaApplication",
      operatingSystem,
      description: c.meta.description,
      url,
      image: `${origin}${base}og-${c.lang}.jpg`,
      screenshot: ["channels", "guide", "r-open", "r-ads", "r-adend", "teletext", "subs"].map((name) => {
        const s = [...shotsIn(c).values()].find((x) => x.img === name);
        if (!s) throw new Error(`${c.lang}: Bild ${name} fehlt`);
        return imageObject(c.lang, s, base, origin);
      }),
      inLanguage: c.lang,
      featureList: [...c.kodi.overview.items.map((x) => x.title), ...c.features.groups.flatMap((g) => g.items.map((x) => x.title))],
      ...(released
        ? { softwareVersion: version, isAccessibleForFree: true, downloadUrl: repoUrl, installUrl: `${url}#install`, sameAs: repoUrl, offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" } }
        : {}),
    },
    faqGraph(`${url}#faq`, c.lang, c.faq.items),
    ...clips.map((v, n) => ({
      "@type": "VideoObject",
      name: titles[n],
      description: v.alt,
      thumbnailUrl: `${origin}${base}video/${mediaLang(c.lang, v.name)}-${v.name}.webp`,
      contentUrl: `${origin}${base}video/${mediaLang(c.lang, v.name)}-${v.name}.mp4`,
      uploadDate: clipDates[v.name],
      inLanguage: c.lang,
    })),
  ];
}

function faqGraph(id: string, lang: Lang, items: { q: string; a: string }[]): object {
  return { "@type": "FAQPage", "@id": id, inLanguage: lang, mainEntity: items.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) };
}

function homePage(c: LandingContent, base: string, origin: string): Page {
  return {
    lang: c.lang,
    title: c.meta.title,
    description: c.meta.description,
    imageAlt: c.meta.ogTitle,
    paths: byLang((l) => pagePath(l, base)),
    graph: homeGraph(c, base, origin),
  };
}

function guidePageMeta(lang: Lang, key: GuideKey, base: string, origin: string): Page {
  const g = guides[key][lang];
  const url = origin + guidePath(lang, key, base);
  return {
    lang,
    title: g.title,
    description: g.description,
    imageAlt: content[lang].meta.ogTitle,
    paths: byLang((l) => guidePath(l, key, base)),
    graph: [
      { "@type": "WebPage", "@id": url, url, name: g.h1, description: g.description, inLanguage: lang, isPartOf: { "@id": `${origin}${base}#website` }, about: { "@id": `${origin}${base}#app` }, image: guideShots(lang, key).map((s) => imageObject(lang, s, base, origin)) },
      { "@type": "SoftwareApplication", "@id": `${origin}${base}#app`, name: "StreamCow", applicationCategory: "MultimediaApplication", operatingSystem, url: `${origin}${base}` },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "StreamCow", item: origin + pagePath(lang, base) },
          { "@type": "ListItem", position: 2, name: g.label, item: url },
        ],
      },
      ...(g.faq ? [faqGraph(`${url}#faq`, lang, g.faq.items)] : []),
    ],
  };
}

function docPageMeta(lang: Lang, id: DocId, base: string, origin: string): Page {
  const d = doc(lang, id);
  const url = origin + docPath(lang, id, base);
  const trail: [string, string][] = [["StreamCow", origin + pagePath(lang, base)], [docsUi[lang].name, origin + docPath(lang, "index", base)]];
  if (id !== "index") trail.push([d.nav, url]);
  return {
    lang,
    title: d.title,
    description: d.description,
    imageAlt: content[lang].meta.ogTitle,
    paths: byLang((l) => docPath(l, id, base)),
    graph: [
      { "@type": "TechArticle", "@id": url, url, headline: d.h1, description: d.description, inLanguage: lang, isPartOf: { "@id": `${origin}${base}#website` }, about: { "@id": `${origin}${base}#app` } },
      { "@type": "SoftwareApplication", "@id": `${origin}${base}#app`, name: "StreamCow", applicationCategory: "MultimediaApplication", operatingSystem, url: `${origin}${base}` },
      { "@type": "BreadcrumbList", itemListElement: trail.map(([name, item], n) => ({ "@type": "ListItem", position: n + 1, name, item })) },
    ],
  };
}

function aboutPageMeta(lang: Lang, base: string, origin: string): Page {
  const a = about[lang];
  const url = origin + aboutPath(lang, base);
  return {
    lang,
    title: a.title,
    description: a.description,
    imageAlt: content[lang].meta.ogTitle,
    paths: byLang((l) => aboutPath(l, base)),
    graph: [
      { "@type": "ProfilePage", "@id": url, url, name: a.label, description: a.description, inLanguage: lang, isPartOf: { "@id": `${origin}${base}#website` }, mainEntity: { "@id": `${origin}${base}#developer` } },
      { "@type": "Person", "@id": `${origin}${base}#developer`, name: developer, url, sameAs: [profiles.github, profiles.linkedin, profiles.x].filter(Boolean) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "StreamCow", item: origin + pagePath(lang, base) },
          { "@type": "ListItem", position: 2, name: a.label, item: url },
        ],
      },
    ],
  };
}

function legalPageMeta(lang: Lang, base: string, origin: string): Page {
  const l = legal[lang];
  const url = origin + legalPath(lang, base);
  return {
    lang,
    title: l.title,
    description: l.description,
    imageAlt: content[lang].meta.ogTitle,
    paths: byLang((x) => legalPath(x, base)),
    graph: [{ "@type": "WebPage", "@id": url, url, name: l.h1, description: l.description, inLanguage: lang, isPartOf: { "@id": `${origin}${base}#website` } }],
  };
}

function byLang<T>(make: (l: Lang) => T): Record<Lang, T> {
  return Object.fromEntries(langs.map((l) => [l, make(l)])) as Record<Lang, T>;
}

function head(p: Page, base: string, origin: string): string {
  const url = (lang: Lang) => origin + p.paths[lang];
  const jsonLd = JSON.stringify({ "@context": "https://schema.org", "@graph": p.graph }).replace(/</g, "\\u003c");

  return `<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${url(p.lang)}">
${langs.map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l)}">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${url("en")}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="StreamCow">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url(p.lang)}">
<meta property="og:image" content="${origin}${base}og-${p.lang}.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.imageAlt)}">
<meta property="og:locale" content="${content[p.lang].meta.locale}">
${langs.filter((l) => l !== p.lang).map((l) => `<meta property="og:locale:alternate" content="${content[l].meta.locale}">`).join("\n")}
<meta name="twitter:card" content="summary_large_image">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#fbf7ef" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0d1119" media="(prefers-color-scheme: dark)">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="icon" href="${base}favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="${base}apple-touch-icon.png">
<script type="application/ld+json">${jsonLd}</script>`;
}

function notFoundHead(base: string): string {
  return `<title>404 – StreamCow</title>
<meta name="robots" content="noindex">
<meta name="description" content="${esc(content.en.notFound.body)}">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${base}apple-touch-icon.png">`;
}

/** Datum der letzten Änderung laut Git, nicht des Builds. */
function lastChange(): string {
  try {
    return execFileSync("git", ["log", "-1", "--format=%cs"], { encoding: "utf8" }).trim();
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function sitemap(base: string, origin: string): string {
  const date = lastChange();
  type Entry = { paths: Record<Lang, string>; shots: (l: Lang) => Shot[] };
  const sets: Entry[] = [
    { paths: byLang((l) => pagePath(l, base)), shots: (l) => [...shotsIn(content[l]).values()] },
    ...guideKeys.map((k) => ({ paths: byLang((l) => guidePath(l, k, base)), shots: (l: Lang) => guideShots(l, k) })),
    ...docIds.map((d) => ({ paths: byLang((l) => docPath(l, d, base)), shots: () => [] })),
    { paths: byLang((l) => aboutPath(l, base)), shots: () => [] },
    ...(legalReady ? [{ paths: byLang((l) => legalPath(l, base)), shots: () => [] }] : []),
  ];
  const entry = ({ paths, shots }: Entry, l: Lang) => `  <url>
    <loc>${origin}${paths[l]}</loc>
    <lastmod>${date}</lastmod>
${[...langs.map((x) => [x, paths[x]]), ["x-default", paths.en]].map(([x, path]) => `    <xhtml:link rel="alternate" hreflang="${x}" href="${origin}${path}"/>`).join("\n")}${shots(l).map((s) => `\n    <image:image><image:loc>${shotUrl(l, s, base, origin)}</image:loc></image:image>`).join("")}
  </url>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sets.flatMap((x) => langs.map((l) => entry(x, l))).join("\n")}
</urlset>
`;
}

export function landingPlugin(opts: Options): Plugin {
  let base = "/";
  return {
    name: "streamcow-landing",
    configResolved(config) {
      base = config.base;
      if ((umamiId || counter) && !legalReady) throw new Error("Statistik oder Zähler an, aber in src/content/legal.ts fehlen die Kontaktdaten");
    },
    transformIndexHtml: {
      order: "pre",
      handler(html, ctx) {
        const file = (ctx.filename ?? "").replace(/\\/g, "/");
        if (file.endsWith("/404.html")) {
          return html
            .replace("<!--HEAD-->", notFoundHead(base))
            .replace("<!--APP-->", notFoundPage(base))
            .replaceAll("%LANG%", "en");
        }
        if (file.endsWith("/guide.html")) return html; // wird in writeBundle gefüllt
        const lang = langs.find((l) => file.endsWith(`/${l}/index.html`)) ?? "en";
        const c = content[lang];
        return html
          .replace("<!--HEAD-->", head(homePage(c, base, opts.origin), base, opts.origin))
          .replace("<!--APP-->", page(c, base))
          .replaceAll("%LANG%", lang);
      },
    },
    // Das kleine Stylesheet direkt in die Seite: keine render-blockierende Anfrage.
    // Die CSS-Datei bleibt zusätzlich in dist/assets/ liegen (wird nicht geladen).
    async writeBundle(outOpts, bundle) {
      const { mkdir, readFile, rm, writeFile } = await import("node:fs/promises");
      const { join } = await import("node:path");
      const dir = outOpts.dir ?? "dist";
      const css = Object.values(bundle).filter((f) => f.type === "asset" && f.fileName.endsWith(".css"));
      const pages = Object.keys(bundle).filter((f) => f.endsWith(".html"));
      for (const name of pages) {
        const file = join(dir, name);
        let html = await readFile(file, "utf8");
        for (const asset of css) {
          if (asset.type !== "asset") continue;
          const source = String(asset.source).replace(/<\/style/gi, "<\\/style");
          html = html.replace(
            new RegExp(`<link rel="stylesheet"[^>]*href="[^"]*${asset.fileName.replace(/[.]/g, "\\.")}"[^>]*>`),
            () => `<style>${source}</style>`,
          );
        }
        await writeFile(file, html);
      }
      // Themenseiten, Doku und Über mich aus der fertig gebauten Vorlage
      const template = await readFile(join(dir, "guide.html"), "utf8");
      const write = async (lang: Lang, path: string, meta: Page, body: string) => {
        const target = join(dir, path);
        await mkdir(target, { recursive: true });
        const html = template
          .replace("<!--HEAD-->", () => head(meta, base, opts.origin))
          .replace("<!--APP-->", () => body)
          .replaceAll("%LANG%", lang);
        await writeFile(join(target, "index.html"), html);
      };
      for (const lang of langs) {
        for (const key of guideKeys)
          await write(lang, guidePath(lang, key, "/"), guidePageMeta(lang, key, base, opts.origin), guidePage(content[lang], key, base));
        await write(lang, aboutPath(lang, "/"), aboutPageMeta(lang, base, opts.origin), aboutPage(content[lang], base));
        if (legalReady) await write(lang, legalPath(lang, "/"), legalPageMeta(lang, base, opts.origin), legalPage(content[lang], base));
        for (const id of docIds) await write(lang, docPath(lang, id, "/"), docPageMeta(lang, id, base, opts.origin), docPage(content[lang], id, base));
      }
      await rm(join(dir, "guide.html"));
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap(base, opts.origin) });
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${opts.origin}${base}sitemap.xml\n`,
      });
    },
  };
}
