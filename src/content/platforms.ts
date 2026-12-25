import type { Lang } from "./types";

/**
 * Geräte und Systeme, auf denen das Kodi-Plugin läuft: die einzige Stelle dafür.
 * Hero, Vergleich, Geräte, Installation, FAQ und strukturierte Daten lesen alle hier.
 *
 *   used    im Einsatz
 *   likely  sollte laufen, noch nicht getestet
 *   on      false blendet den Eintrag überall aus
 *
 * VORLÄUFIG: Welche "likely"-Pakete es wirklich gibt, steht noch nicht fest. Vor der
 * Veröffentlichung mit der endgültigen Paketliste abgleichen.
 */
interface Platform {
  status: "used" | "likely";
  on: boolean;
  /** Ein Text für alle Sprachen oder je Sprache einer. */
  name: string | Record<Lang, string>;
  /** Kurzform für Aufzählungen im Fließtext, sonst gilt name. */
  short?: string;
  /** Für operatingSystem in den strukturierten Daten (nur bei "used"). */
  os?: string;
}

const platforms: Platform[] = [
  { status: "used", on: true, name: { en: "Android TV and Google TV boxes", de: "Boxen mit Android TV und Google TV", es: "Dispositivos con Android TV y Google TV" }, short: "Android TV", os: "Android TV" },
  { status: "used", on: true, name: "PŸUR TV Box", os: "Android TV" },
  { status: "used", on: true, name: "Fire TV Stick 4K Max", os: "Fire OS" },
  { status: "used", on: true, name: "NVIDIA Shield", os: "Android TV" },
  { status: "used", on: true, name: { en: "Windows PC (64-bit)", de: "Windows-PC (64 Bit)", es: "PC con Windows (64 bits)" }, short: "Windows", os: "Windows" },
  { status: "used", on: true, name: { en: "Linux PC", de: "Linux-PC", es: "PC con Linux" }, short: "Linux", os: "Linux" },

  { status: "likely", on: true, name: { en: "Raspberry Pi with Raspberry Pi OS", de: "Raspberry Pi mit Raspberry Pi OS", es: "Raspberry Pi con Raspberry Pi OS" } },
  { status: "likely", on: true, name: { en: "Raspberry Pi with LibreELEC", de: "Raspberry Pi mit LibreELEC", es: "Raspberry Pi con LibreELEC" } },
  { status: "likely", on: true, name: { en: "Boxes with CoreELEC", de: "Boxen mit CoreELEC", es: "Dispositivos con CoreELEC" } },
  { status: "likely", on: true, name: { en: "Mac with macOS", de: "Mac mit macOS", es: "Mac con macOS" } },
  { status: "likely", on: true, name: { en: "Other Android devices", de: "Weitere Android-Geräte", es: "Otros dispositivos Android" } },
  { status: "likely", on: true, name: { en: "Windows PC (32-bit)", de: "Windows-PC (32 Bit)", es: "PC con Windows (32 bits)" } },
];

const active = (status: Platform["status"]) => platforms.filter((p) => p.on && p.status === status);

export function platformNames(status: Platform["status"], lang: Lang): string[] {
  return active(status).map((p) => (typeof p.name === "string" ? p.name : p.name[lang]));
}

/** Aufzählung der Geräte im Einsatz für den Fließtext: "A, B und C". */
export function usedOn(lang: Lang): string {
  const names = active("used").map((p) => p.short ?? (typeof p.name === "string" ? p.name : p.name[lang]));
  return new Intl.ListFormat(lang === "en" ? "en-GB" : lang, { type: "conjunction" }).format(names);
}

/** Satz nur ausgeben, wenn es überhaupt Einträge unter "sollte laufen" gibt. */
export function ifLikely(text: string): string {
  return active("likely").length ? text : "";
}

/** Server zuerst, danach die Systeme des Plugins. */
export const operatingSystem = [...new Set(["Linux", ...active("used").map((p) => p.os)])].filter(Boolean).join(", ");
