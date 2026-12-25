/**
 * Untertitel und Videotext je Anbieter mit dem Kodi-Plugin, für alle Sprachen an einer Stelle.
 * Schlüssel ist der Name aus `providers.countries`; fehlt einer, bricht der Build ab.
 *
 * subtitles  "tracks"   Untertitelspuren des Anbieters, im Player wählbar, wo der Sender welche hat
 *            "teletext" nur die Spur, die der Server aus dem Videotext mitschreibt (einige Sender)
 * teletext   "channel"  hängt am Sender, nicht am Anbieter (`teletext/mapping.py` in StreamCow)
 *
 * PŸUR liefert Untertitel nur als Bilder, die das Plugin nicht anzeigt (geprüft 25.12.2026 in Kodi).
 */
export interface ProviderText {
  subtitles: "tracks" | "teletext";
  teletext: "channel";
}

const usual: ProviderText = { subtitles: "tracks", teletext: "channel" };

export const providerText: Record<string, ProviderText> = {
  "Joyn DE": usual,
  "PŸUR": { subtitles: "teletext", teletext: "channel" },
  "waipu.tv": usual,
  "Zattoo DE": usual,
  "Joyn AT": usual,
  "ORF ON": usual,
  simpliTV: usual,
  xploreTV: usual,
  "Zattoo AT": usual,
  Teleboy: usual,
  Yallo: usual,
  "Zattoo CH": usual,
};
