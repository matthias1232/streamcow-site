import type { Country, OtherCountry } from "./types";

/**
 * Telerising und easyEPG: Links und die Anbieter, die Telerising zusätzlich mitbringt.
 * Stand der Liste: Telerising v0.18.4, Seite „Add new provider“, ohne die eigenen Adapter
 * von StreamCow (Zattoo, waipu.tv, Teleboy) und ohne eingestellte Anbieter. Nicht gelistet sind
 * swb TV, EWE TV, Quickline TV, quantum TV und Telma TV: Die dort hinterlegten Adressen gibt es
 * im DNS nicht mehr (geprüft 26.12.2026).
 */
export const partnerLinks = [
  {
    builds: "https://github.com/DEvmIb/telerising-builds",
    original: "https://github.com/sunsettrack4/telerising-api",
    forum: "https://www.kodinerds.net/thread/72127/",
  },
  {
    builds: "https://github.com/DEvmIb/script.service.easyepg-lite",
    original: "https://github.com/sunsettrack4/script.service.easyepg-lite",
    forum: "https://www.kodinerds.net/thread/75986/",
  },
];

/** Logo: public/img/logo-tr-<logo>.webp (App-Symbol des Anbieters, Name = Kennung in Telerising). */
export interface TelerisingProvider {
  name: string;
  logo: string;
  country: Country | OtherCountry;
}

export const telerisingProviders: TelerisingProvider[] = [
  { name: "o2 TV", logo: "o2t", country: "de" },
  { name: "1&1 TV", logo: "1u1", country: "de" },
  { name: "M-net TVplus", logo: "mne", country: "de" },
  { name: "NetTV (NetCologne)", logo: "col", country: "de" },
  { name: "E.ON TV", logo: "eon", country: "de" },
  { name: "VS Media IPTV+", logo: "vsm", country: "de" },
  { name: "BBV TV", logo: "bbv", country: "de" },
  { name: "SeeConnect TV", logo: "see", country: "de" },
  { name: "Meine Welt", logo: "lam", country: "at" },
  { name: "blue TV Air", logo: "swc", country: "ch" },
  { name: "Salt TV", logo: "sal", country: "ch" },
  { name: "WWZ Blizz TV", logo: "wwz", country: "ch" },
  { name: "WALY.TV", logo: "wal", country: "ch" },
  { name: "netstream TV", logo: "ntv", country: "ch" },
  { name: "GoodTV", logo: "tvp", country: "ch" },
  { name: "senseLAN NexTV", logo: "nxt", country: "ch" },
  { name: "VTX TV", logo: "vtx", country: "ch" },
  { name: "glattvision+", logo: "gla", country: "ch" },
  { name: "SAK TV", logo: "sak", country: "ch" },
  { name: "WAMBO TV", logo: "wam", country: "ch" },
  { name: "sappTV", logo: "sap", country: "ch" },
  { name: "Visual Online TV", logo: "vol", country: "lu" },
  { name: "TV2GO", logo: "2go", country: "nl" },
  { name: "eir TV", logo: "eir", country: "ie" },
  { name: "Monaco Telecom TV", logo: "mtc", country: "mc" },
  { name: "epic TV Malta", logo: "emt", country: "mt" },
  { name: "epic TV Cyprus", logo: "emt", country: "cy" },
  { name: "Fision Go", logo: "fgo", country: "us" },
];

export const repoUrl = "https://github.com/matthias1232/streamcow";
