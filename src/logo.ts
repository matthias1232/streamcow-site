/**
 * Marke aus `web/src/brand/`.
 *
 * Bildzeichen und Wortmarke werden zur Build-Zeit gelesen und inline gesetzt:
 * der Schriftzug folgt `currentColor` und bleibt damit in beiden Themes
 * lesbar, die Gradient-IDs werden je Instanz eindeutig. Die monolineare
 * Wortmarke steht bei 20–24 px Hoehe (die Lockup-Datei waere dort zu fein).
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const read = (name: string): string =>
  readFileSync(fileURLToPath(new URL(`./brand/${name}`, import.meta.url)), "utf8");

const markSource = read("favicon.svg");
const wordSource = read("wordmark.svg");

let instance = 0;

function clean(source: string, id: string): string {
  return source
    .replace('role="img" aria-label="StreamCow"', 'role="presentation"')
    .replace("<title>StreamCow</title>", "")
    .replaceAll('stroke="#e6e9ef"', 'stroke="currentColor"')
    .replaceAll("sfFavTile", `sfFavTile${id}`)
    .replaceAll("sfFavMark", `sfFavMark${id}`)
    .replaceAll("sfLogoMark", `sfLogoMark${id}`);
}

export function logo(className = "sf-brand"): string {
  instance += 1;
  const mark = clean(markSource, String(instance)).replace(
    "<svg ",
    `<svg class="sf-brand__mark" aria-hidden="true" focusable="false" `,
  );
  const word = clean(wordSource, String(instance)).replace(
    "<svg ",
    `<svg class="sf-brand__word" aria-hidden="true" focusable="false" `,
  );
  return `<span class="${className}">${mark}${word}</span>`;
}
