import { defineConfig } from "vite";
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { landingPlugin } from "./plugins/landing";

// GitHub Pages liefert das Projekt unter /streamcow-open/ aus.
export default defineConfig({
  base: "/streamcow-open/",
  plugins: [tailwindcss(), landingPlugin()],
  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        de: resolve(__dirname, "index.html"),
        en: resolve(__dirname, "en/index.html"),
      },
    },
  },
});
