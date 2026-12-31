import { installUrl } from "../installer";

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

/**
 * Seitenstatistik mit Umami Cloud: Website-ID aus dem Umami-Konto (Region EU). Leer = kein Banner,
 * keine Statistik. Gesendet wird erst nach der Zustimmung (src/stats.ts). Ohne Statistik bauen: UMAMI_ID= npm run build
 */
export const umamiId = process.env.UMAMI_ID ?? "b739536d-4e5c-427c-91b1-f8d114563910";

/**
 * Download-Zähler, z. B. https://get.streamcow.org (streamcow: tools/downloads). Leer = Skript und
 * ISO-Liste kommen ungezählt direkt von GitHub und vom Speicher. Vorschau: COUNTER=<adresse>
 */
export const counter = process.env.COUNTER ?? "";

/** Adresse von install.sh im angezeigten Befehl */
export const installFrom = (lang: string): string => (counter ? `${counter}/${lang}/install.sh` : installUrl);

/** Container-Template für Proxmox, aus dem Release `images`. Vorschau: TEMPLATE_BASE=http://<rechner>/iso */
export const templateBase = process.env.TEMPLATE_BASE ?? "https://github.com/matthias1232/streamcow/releases/download/images";

export const version = "1.0.3";
export const repoUrl = "https://github.com/matthias1232/streamcow";
