#!/usr/bin/env node
/**
 * Prüft die Doku gegen den Quellcode: Jeder fett gedruckte Begriff muss als Beschriftung in der
 * Oberfläche oder im Kodi-Plugin stehen. Spanisch nennt die englischen Namen der Web-Oberfläche.
 *
 *   npm run check:docs          (STREAMCOW zeigt auf das Repo streamcow, Standard ../streamcow)
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const repo = resolve(process.env.STREAMCOW ?? "../streamcow");
if (!existsSync(repo)) throw new Error(`Repo streamcow fehlt: ${repo}`);
const values = (o) => (typeof o === "string" ? [o] : Object.values(o).flatMap(values));
const web = (l) => values(JSON.parse(readFileSync(`${repo}/web/src/i18n/${l}.json`, "utf8")));
const kodi = (l) => [...readFileSync(`${repo}/kodi/pvr.streamcow/resources/language/resource.language.${l}/strings.po`, "utf8").matchAll(/^msg(?:id|str) "(.*)"$/gm)].map((m) => m[1]);
const known = { de: [...web("de"), ...kodi("de_de")], en: [...web("en"), ...kodi("en_gb")], es: [...web("en"), ...kodi("es_es")] };

let bad = 0;
const ids = (l) => readdirSync(`src/docs/${l}`).sort().join();
for (const lang of ["de", "en", "es"]) {
  if (ids(lang) !== ids("de")) throw new Error(`src/docs/${lang}: Kapitel fehlen`);
  const labels = new Set(known[lang].map((x) => x.trim()));
  for (const file of readdirSync(`src/docs/${lang}`)) {
    const text = readFileSync(`src/docs/${lang}/${file}`, "utf8").replace(/```[\s\S]*?```/g, "");
    for (const [, word] of text.matchAll(/\*\*(.+?)\*\*/g))
      // Mit Doppelpunkt am Ende: Hervorhebung am Zeilenanfang, keine Beschriftung.
      if (!word.endsWith(":") && !labels.has(word)) {
        bad++;
        console.log(`src/docs/${lang}/${file}: „${word}“ gibt es in der Oberfläche nicht`);
      }
  }
}
if (bad) process.exit(1);
console.log("ok: alle Beschriftungen der Doku stimmen");
