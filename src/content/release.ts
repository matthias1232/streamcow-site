/**
 * Schalter für die Veröffentlichung. true stellt in allen Sprachen um: Hinweis im Hero,
 * Installation mit Formular und Befehl, Vergleich, FAQ, Links aufs Repo und strukturierte Daten.
 * Vorher müssen das Repo streamcow und das Image ghcr.io/matthias1232/streamcow öffentlich sein.
 * Vorschau: RELEASED=1 npm run build
 */
export const released: boolean = process.env.RELEASED ? process.env.RELEASED === "1" : false;

export const version = "1.0.1";
export const repoUrl = "https://github.com/matthias1232/streamcow";
