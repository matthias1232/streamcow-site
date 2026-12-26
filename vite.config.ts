import { defineConfig } from "vite";
import { resolve } from "node:path";
import { landingPlugin } from "./plugins/landing";

/**
 * Adresse der veröffentlichten Seite: https://streamcow.org/ (GitHub Pages).
 * Für eine andere Adresse beim Build SITE_BASE und SITE_ORIGIN setzen.
 */
const rawBase = process.env.SITE_BASE ?? "/";
const base = `/${rawBase.replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/");
const origin = (process.env.SITE_ORIGIN ?? "https://streamcow.org").replace(/\/+$/, "");

export default defineConfig({
  base,
  plugins: [landingPlugin({ origin })],
  build: {
    outDir: "dist",
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        en: resolve(__dirname, "index.html"),
        de: resolve(__dirname, "de/index.html"),
        es: resolve(__dirname, "es/index.html"),
        // Vorlage: plugins/landing.ts macht daraus alle Themenseiten
        guide: resolve(__dirname, "guide.html"),
        notFound: resolve(__dirname, "404.html"),
      },
    },
  },
});
