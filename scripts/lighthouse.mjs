#!/usr/bin/env node
/**
 * Lighthouse gegen die gebaute Seite.
 *
 *   npm run build && npm run preview -- --port 4321 --strictPort
 *   npm run lighthouse            (zweites Terminal)
 *
 * LH_URL ändert die Adresse (Standard http://localhost:4321/streamcow-site/),
 * CHROME_PATH zeigt bei Bedarf auf ein Chromium. Berichte landen in reports/.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";

const base = (process.env.LH_URL ?? "http://localhost:4321/streamcow-site/").replace(/\/?$/, "/");
mkdirSync("reports", { recursive: true });

for (const [name, path] of [["en", ""], ["de", "de/"]]) {
  const url = base + path;
  console.log(`\nLighthouse: ${url}`);
  const r = spawnSync(
    "npx",
    ["--yes", "lighthouse", url, "--quiet", "--chrome-flags=--headless=new --no-sandbox",
      "--output=html", "--output=json", `--output-path=reports/lighthouse-${name}`],
    { stdio: "inherit" },
  );
  if (r.status !== 0) process.exitCode = r.status ?? 1;
}
