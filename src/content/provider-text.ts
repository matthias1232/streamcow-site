/**
 * Untertitel und Videotext je Anbieter mit dem Kodi-Plugin, für alle Sprachen an einer Stelle.
 * Schlüssel ist der Name aus `providers.countries`; fehlt einer, bricht der Build ab.
 *
 * subtitles  "tracks"   Untertitelspuren des Anbieters, im Player wählbar, wo der Sender welche hat
 *            "teletext" nur die Spur, die der Server aus dem Videotext mitschreibt (einige Sender)
 * teletext   "channel"  hängt am Sender, nicht am Anbieter (`teletext/mapping.py` in StreamCow)
 *
 * ads        "marks"    Werbeblöcke farbig in der Rewind-Leiste: Der Anbieter reicht bei einem Teil der Sender die
 *                       Schnittmarken (SCTE-35) durch
 *            "none"     liefert keine Schnittmarken
 *            "unknown"  war beim Messen nicht erreichbar
 *            Gemessen am 28.12.2026 an den Manifesten von je bis zu 26 Sendern, bevorzugt werbefinanzierten
 *            (Zattoo AT: nur einer; Zattoo CH: SRF info und TeleZüri, 25 min, mehr gibt es ohne Konto nicht).
 *
 * PŸUR liefert Untertitel nur als Bilder, die das Plugin nicht anzeigt (geprüft 25.12.2026 in Kodi).
 */
export interface ProviderText {
  subtitles: "tracks" | "teletext";
  teletext: "channel";
  ads: "marks" | "none" | "unknown";
}

const usual: ProviderText = { subtitles: "tracks", teletext: "channel", ads: "none" };

export const providerText: Record<string, ProviderText> = {
  "Joyn DE": { ...usual, ads: "marks" },
  "PŸUR": { ...usual, subtitles: "teletext" },
  "waipu.tv": usual,
  "Zattoo DE": usual,
  "Joyn AT": { ...usual, ads: "marks" },
  "ORF ON": usual,
  simpliTV: usual,
  xploreTV: { ...usual, ads: "marks" },
  "Zattoo AT": usual,
  Teleboy: usual,
  Yallo: usual,
  "Zattoo CH": usual,
};
