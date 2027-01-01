/**
 * Schalter für die Veröffentlichung. true stellt in allen Sprachen um: Hinweis im Hero,
 * Installation mit Formular und Befehl, Vergleich, FAQ, Links aufs Repo und strukturierte Daten.
 * Vorher müssen das Repo streamcow und das Image ghcr.io/matthias1232/streamcow öffentlich sein.
 * Vorschau: RELEASED=1 npm run build
 */
export const released: boolean = process.env.RELEASED ? process.env.RELEASED === "1" : false;

/**
 * Fertige VM und Proxmox-Container. true erst, wenn die Dateien im Release "images" liegen
 * (streamcow: .github/workflows/coreos-iso.yml). Ist `released` an und das hier aus, verschwindet
 * der VM-Weg von der Seite. Vorschau: RELEASED=1 ISO=1 npm run build
 */
export const isoReady: boolean = process.env.ISO ? process.env.ISO === "1" : false;
/** Festes Release mit gleichbleibenden Adressen, GitHub zählt dort die Downloads. Interne Vorschau: ISO_BASE=/iso */
export const isoBase = process.env.ISO_BASE ?? "https://github.com/matthias1232/streamcow/releases/download/images";
/** Skript für Proxmox (streamcow: lxc/proxmox.sh). Der Befehl braucht eine ganze Adresse, Vorschau: PROXMOX_URL=http://... */
export const proxmoxUrl = process.env.PROXMOX_URL ?? "https://github.com/matthias1232/streamcow/releases/download/images/streamcow-proxmox.sh";

/**
 * Seitenstatistik mit Umami Cloud: Website-ID aus dem Umami-Konto (Region EU). Leer = kein Banner,
 * keine Statistik. Gesendet wird erst nach der Zustimmung (src/stats.ts). Ohne Statistik bauen: UMAMI_ID= npm run build
 */
export const umamiId = process.env.UMAMI_ID ?? "b739536d-4e5c-427c-91b1-f8d114563910";

export const version = "1.0.3";
export const repoUrl = "https://github.com/matthias1232/streamcow";
