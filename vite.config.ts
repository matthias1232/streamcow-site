import { defineConfig } from "vite";
import { resolve } from "node:path";
import { landingPlugin } from "./plugins/landing";

/**
 * Adresse der veröffentlichten Seite. Beide Werte lassen sich beim Build setzen:
 *   SITE_BASE=/            npm run build   (eigene Domain)
 *   SITE_ORIGIN=https://…  npm run build
 * Standard ist die spätere GitHub-Pages-Adresse
 * https://matthias1232.github.io/streamcow-site/.
 */
const rawBase = process.env.SITE_BASE ?? "/streamcow-site/";
const base = `/${rawBase.replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/");
const origin = (process.env.SITE_ORIGIN ?? "https://matthias1232.github.io").replace(/\/+$/, "");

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
        notFound: resolve(__dirname, "404.html"),
      },
    },
  },
});
