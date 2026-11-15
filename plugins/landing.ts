import type { Plugin } from "vite";
import type { LandingContent, Lang } from "../src/content/types";
import de from "../src/content/de";
import en from "../src/content/en";
import { page } from "../src/sections";

const SITE_URL = "https://matthias1232.github.io";

const content: Record<Lang, LandingContent> = { de, en };

function head(c: LandingContent, base: string): string {
  const canonical = `${SITE_URL}${base}${c.lang === "en" ? "en/" : ""}`;
  const deUrl = `${SITE_URL}${base}`;
  const enUrl = `${SITE_URL}${base}en/`;
  const ogImage = `${SITE_URL}${base}${c.lang === "en" ? "og-en.png" : "og.png"}`;
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "StreamCow",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Linux, Android, Windows",
    description: c.meta.description,
    url: canonical,
    sameAs: ["https://github.com/matthias1232/streamcow-open"],
    license: "https://github.com/matthias1232/streamcow-open/blob/main/LICENSE",
    isAccessibleForFree: true,
  });

  return `<title>${c.meta.title}</title>
<meta name="description" content="${c.meta.description}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="de" href="${deUrl}">
<link rel="alternate" hreflang="en" href="${enUrl}">
<link rel="alternate" hreflang="x-default" href="${deUrl}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="StreamCow">
<meta property="og:title" content="${c.meta.ogTitle}">
<meta property="og:description" content="${c.meta.ogDescription}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:alt" content="${c.meta.ogTitle}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${c.meta.locale}">
<meta property="og:locale:alternate" content="${c.lang === "de" ? "en_US" : "de_DE"}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${c.meta.ogTitle}">
<meta name="twitter:description" content="${c.meta.ogDescription}">
<meta name="twitter:image" content="${ogImage}">
<meta name="theme-color" content="#0b0d11" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="#f7f8fa" media="(prefers-color-scheme: light)">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${base}apple-touch-icon.png">
<script type="application/ld+json">${jsonLd}</script>`;
}

export function landingPlugin(): Plugin {
  let base = "/streamcow-open/";
  return {
    name: "streamcow-landing",
    configResolved(config) {
      base = config.base;
    },
    transformIndexHtml: {
      order: "pre",
      handler(html, ctx) {
        const file = (ctx.filename ?? "").replace(/\\/g, "/");
        const lang: Lang = /\/en\/index\.html$/.test(file) ? "en" : "de";
        const c = content[lang];

        const shell = html
          .replace("<!--HEAD-->", head(c, base))
          .replace("<!--APP-->", page(c, base))
          .replaceAll("%LANG%", lang);

        return shell;
      },
    },
  };
}
