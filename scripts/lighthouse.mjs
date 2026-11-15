#!/usr/bin/env node
/**
 * Misst die gebaute Seite gegen `vite preview`.
 *
 * Vorher:  npm run build && npm run preview -- --port 4311 --strictPort
 * Dann:    npm run lighthouse
 *
 * Lighthouse wird bei Bedarf ueber npx geladen; CHROME_PATH kann auf eine
 * lokale Chrome-Installation zeigen. Die HTML-Reports landen in reports/.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const port = process.env.SF_PREVIEW_PORT ?? "4311";
const base = `http://localhost:${port}/streamcow-open`;
const pages = [
  { path: "/", name: "de" },
  { path: "/en/", name: "en" },
];

mkdirSync(resolve("reports"), { recursive: true });

for (const page of pages) {
  const url = `${base}${page.path}`;
  console.log(`\nLighthouse: ${url}`);
  const result = spawnSync(
    "npx",
    [
      "--yes",
      "lighthouse",
      url,
      "--quiet",
      "--chrome-flags=--headless=new",
      "--output=html",
      `--output-path=reports/lighthouse-${page.name}.report.html`,
    ],
    { stdio: "inherit", shell: process.platform === "win32" },
  );
  if (result.status !== 0) process.exitCode = result.status ?? 1;
}
