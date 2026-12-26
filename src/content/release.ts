/**
 * Schalter für die Veröffentlichung. true stellt in allen Sprachen um: Hinweis im Hero,
 * Installation mit Download-Befehl, Vergleich, FAQ, Datenschutzhinweis und strukturierte Daten.
 * Vorher muss https://get.streamcow.org/ laufen (streamcow: tools/downloads/README.md).
 */
export const released: boolean = process.env.RELEASED ? process.env.RELEASED === "1" : false;

export const version = "1.0.0";
export const repoUrl = "https://github.com/matthias1232/streamcow";

/** Compose-Datei; main.ts setzt vor dem Dateinamen ein, von welcher Seite der Besucher kam. */
export const composeUrl = (lang: string): string => `https://get.streamcow.org/${lang}/docker-compose.yml`;
export const composeCommand = (lang: string): string => `mkdir -p streamcow && cd streamcow\ncurl -fsSLO \\\n  ${composeUrl(lang)}`;
