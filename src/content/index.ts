import type { LandingContent, Lang } from "./types";
import de from "./de";
import en from "./en";
import es from "./es";

/** Alle Sprachfassungen. Reihenfolge gilt für Umschalter, Fußzeile, hreflang und Sitemap. */
export const content: Record<Lang, LandingContent> = { en, de, es };
export const langs = Object.keys(content) as Lang[];

/** Name der Sprache in der Sprache selbst. */
export const langNames: Record<Lang, string> = { en: "English", de: "Deutsch", es: "Español" };
