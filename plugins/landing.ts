import type { Plugin } from "vite";
import type { LandingContent, Lang } from "../src/content/types";
import de from "../src/content/de";
import en from "../src/content/en";
import { esc, notFoundPage, page, pagePath } from "../src/sections";

const content: Record<Lang, LandingContent> = { en, de };

interface Options {
  /** z. B. https://matthias1232.github.io – ohne Schrägstrich am Ende */
  origin: string;
}

function head(c: LandingContent, base: string, origin: string): string {
  const url = (lang: Lang) => `${origin}${pagePath(lang, base)}`;
  const canonical = url(c.lang);
  const ogImage = `${origin}${base}og-${c.lang}.jpg`;
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "StreamCow",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Linux (Docker), Android TV, Windows",
    description: c.meta.description,
    url: canonical,
    inLanguage: c.lang,
  }).replace(/</g, "\\u003c");

  return `<title>${esc(c.meta.title)}</title>
<meta name="description" content="${esc(c.meta.description)}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="${url("en")}">
<link rel="alternate" hreflang="de" href="${url("de")}">
<link rel="alternate" hreflang="x-default" href="${url("en")}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="StreamCow">
<meta property="og:title" content="${esc(c.meta.title)}">
<meta property="og:description" content="${esc(c.meta.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(c.meta.ogTitle)}">
<meta property="og:locale" content="${c.meta.locale}">
<meta property="og:locale:alternate" content="${c.lang === "en" ? "de_DE" : "en_US"}">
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
<meta name="description" content="${esc(en.notFound.body)}">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${base}apple-touch-icon.png">`;
}

function sitemap(base: string, origin: string): string {
  const today = new Date().toISOString().slice(0, 10);
  const alt = (["en", "de"] as Lang[])
    .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${origin}${pagePath(l, base)}"/>`)
    .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${pagePath("en", base)}"/>`)
    .join("\n");
  const entry = (l: Lang) => `  <url>
    <loc>${origin}${pagePath(l, base)}</loc>
    <lastmod>${today}</lastmod>
${alt}
  </url>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entry("en")}
${entry("de")}
</urlset>
`;
}

export function landingPlugin(opts: Options): Plugin {
  let base = "/";
  return {
    name: "streamcow-landing",
    configResolved(config) {
      base = config.base;
    },
    transformIndexHtml: {
      order: "pre",
      handler(html, ctx) {
        const file = (ctx.filename ?? "").replace(/\\/g, "/");
        if (file.endsWith("/404.html")) {
          return html
            .replace("<!--HEAD-->", notFoundHead(base))
            .replace("<!--APP-->", notFoundPage(en, de, base))
            .replaceAll("%LANG%", "en");
        }
        const lang: Lang = /\/de\/index\.html$/.test(file) ? "de" : "en";
        const c = content[lang];
        return html
          .replace("<!--HEAD-->", head(c, base, opts.origin))
          .replace("<!--APP-->", page(c, base))
          .replaceAll("%LANG%", lang);
      },
    },
    // Das kleine Stylesheet direkt in die Seite: keine render-blockierende Anfrage.
    // Die CSS-Datei bleibt zusätzlich in dist/assets/ liegen (wird nicht geladen).
    async writeBundle(outOpts, bundle) {
      const { readFile, writeFile } = await import("node:fs/promises");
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
