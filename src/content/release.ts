/**
 * Schalter für die Veröffentlichung. true stellt in allen Sprachen um: Hinweis im Hero,
 * Installation mit Formular und Befehl, Vergleich, FAQ, Links aufs Repo und strukturierte Daten.
 * Vorher müssen das Repo streamcow und das Image ghcr.io/matthias1232/streamcow öffentlich sein.
 * Vorschau: RELEASED=1 npm run build
 */
export const released: boolean = process.env.RELEASED ? process.env.RELEASED === "1" : false;

/**
 * Download der fertigen VM. true erst, wenn unter isoBase die Original-ISOs und isos.json liegen
 * (streamcow: .github/workflows/coreos-iso.yml). Ist `released` an und das hier aus, verschwindet
 * der VM-Weg von der Seite. Vorschau: RELEASED=1 ISO=1 npm run build
 */
export const isoReady: boolean = process.env.ISO ? process.env.ISO === "1" : false;
/** Interne Vorschau: ISO_BASE=/iso, dann liegen isos.json und die ISOs neben der Seite. */
export const isoBase = process.env.ISO_BASE ?? "https://iso.streamcow.org";

export const version = "1.0.3";
export const repoUrl = "https://github.com/matthias1232/streamcow";
