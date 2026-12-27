#!/usr/bin/env node
/**
 * Holt den ISO-Baukasten aus dem Repo streamcow (Ordner coreos/) nach src/coreos/.
 * Dort wird er gepflegt und in echten VMs geprüft, hier läuft er im Browser.
 *
 *   npm run coreos            kopieren
 *   npm run coreos -- --check nur vergleichen
 */
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync } from "node:fs";

const from = new URL(`${process.env.STREAMCOW ?? "../../streamcow"}/coreos/`, import.meta.url);
const to = new URL("../src/coreos/", import.meta.url);
if (!existsSync(from)) {
  console.log("Repo streamcow liegt nicht daneben, nichts zu vergleichen.");
  process.exit(0);
}
const names = ["iso.ts", ...readdirSync(new URL("files/", from)).map((n) => `files/${n}`)];
if (process.argv.includes("--check")) {
  const old = names.filter((n) => !existsSync(new URL(n, to)) || !readFileSync(new URL(n, from)).equals(readFileSync(new URL(n, to))));
  if (old.length) throw new Error(`src/coreos ist veraltet (npm run coreos): ${old.join(", ")}`);
} else {
  mkdirSync(new URL("files/", to), { recursive: true });
  for (const n of names) cpSync(new URL(n, from), new URL(n, to));
}
console.log(`src/coreos: ${names.length} Dateien gleich`);
