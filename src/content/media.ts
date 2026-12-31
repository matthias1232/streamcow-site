import type { Lang } from "./types";

/**
 * Fassungen, die (noch) fremde Aufnahmen zeigen. `own` nennt, was es in der eigenen
 * Sprache schon gibt; alles andere kommt aus `from`.
 *
 * Neue spanische Aufnahme: Dateien ablegen und hier den Namen eintragen, mehr nicht.
 *   Bild  "r-open" → public/img/s-es-r-open.webp und s-es-r-open-720.webp
 *   Video "rewind" → public/video/es-rewind.mp4 und es-rewind.webp
 * Die Web-Oberfläche des Servers gibt es nur auf Deutsch und Englisch, ihre Bilder
 * (add, providers, plexlist, devices, pool, prio, autorec, proxy, dns, now, webguide und
 * die Zuschauerseite mit w-… und m-…)
 * bleiben daher englisch.
 */
const borrowed: Partial<Record<Lang, { from: Lang; own: string[] }>> = {
  es: { from: "en", own: [
    "zap", "rewind", "teletext",
    "pair", "channels", "guide", "past", "show", "pastplay", "247", "teletext", "subs", "settings", "recordings", "timers",
    "r-open", "r-ads", "r-adend", "r-start", "r-prev", "r-btn", "r-result", "r-taken", "r-corner", "limit",
    "api-swagger", "api-redoc",
  ] },
};

/** Sprache, aus der Bild oder Video `name` für die Fassung `lang` kommt. */
export function mediaLang(lang: Lang, name: string): Lang {
  const b = borrowed[lang];
  return b && !b.own.includes(name) ? b.from : lang;
}
