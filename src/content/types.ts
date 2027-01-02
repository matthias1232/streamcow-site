import type { VmProblem } from "../coreos/iso";
import type { PortName, Problem } from "../installer";
import type { System } from "../recipes";
export type Lang = "en" | "de" | "es";

export interface RelayStep {
  name: string;
  text: string;
  state: "off" | "busy" | "on" | "wait";
}

export interface TextItem {
  title: string;
  body: string;
}

/** Aufnahme aus Kodi: public/video/<Sprache>-<name>.mp4 mit Standbild .webp; Sprache siehe media.ts */
export interface Clip {
  name: string;
  alt: string;
  caption: string;
}

/** Bildschirmfoto: public/img/s-<Sprache>-<img>.webp; Sprache siehe media.ts */
export interface Shot extends TextItem {
  img: string;
  alt: string;
  /** Aufnahme in genau dieser Sprache statt in der Sprache der Seite. */
  lang?: Lang;
}

/** Werbeblöcke in der Rewind-Leiste; `links` führen zu den Anbietern und zur Themenseite. */
export interface AdBreaks {
  title: string;
  lead: string;
  points: string[];
  shots: Shot[];
  links: { providers: string; guide: string };
}

export type Tone = "yes" | "part" | "no";
export type Cell = [Tone, string];

export type Country = "de" | "at" | "ch";
/** Länder, die nur über Telerising dazukommen. */
export type OtherCountry = "lu" | "nl" | "ie" | "mc" | "mt" | "cy" | "us";

export interface Provider {
  name: string;
  /** public/img/logo-<logo>.webp */
  logo: string;
  /** Tiefe des Live-Fensters, gemessen im jeweiligen Adapter von StreamCow. */
  rewind: string;
  extra?: string;
  /** true: Sender kommen unverschlüsselt und laufen auch in VLC. */
  open?: boolean;
}

export interface LandingContent {
  lang: Lang;
  zoom: string;
  play: string;
  pause: string;
  close: string;
  meta: { title: string; description: string; ogTitle: string; ogSubtitle: string; locale: string };
  nav: {
    skip: string;
    assistant: string;
    compare: string;
    providers: string;
    plex: string;
    kodi: string;
    web: string;
    pool: string;
    recording: string;
    install: string;
    faq: string;
    menu: string;
    theme: string;
    language: string;
    home: string;
  };
  hero: { title: string; lead: string; primary: string; secondary: string; compare: string; /** Sprungmarken zu den Funktionen des Kodi-Plugins */ features: { title: string; items: { to: string; label: string }[] }; status: string; devices: string; imageAlt: string; /** Zeile mit Link zum Abschnitt über den MCP-Server */ assistant: { text: string; link: string } };
  /** Kurzer Vergleich gleich nach dem Hero: was man von Tvheadend kennt, was dazukommt, was fehlt. Die ganze Tabelle steht in `compare`. */
  tvheadend: { title: string; lead: string; knownTitle: string; known: string[]; newTitle: string; items: TextItem[]; honest: string; links: { compare: string; guide: string } };
  /** Verwalten per KI-Assistent (MCP-Server); die Einträge je Assistent stehen in assistants.ts */
  assistant: {
    title: string;
    lead: string;
    talks: { say: string; does: string }[];
    /** {file} = Datei */
    setup: { title: string; steps: TextItem[]; client: string; terminal: string; file: string; note: string };
    points: TextItem[];
    safeTitle: string;
    safe: string[];
    shot: Shot;
    guide: string;
    docs: string;
  };
  /** Offene Schnittstelle mit Swagger UI und ReDoc */
  api: { title: string; lead: string; shots: [Shot, Shot]; points: TextItem[]; docs: string };
  /** `speed` erklärt das schnelle Umschalten: dieselben vier Schritte nacheinander und nebeneinander. */
  demo: {
    title: string;
    lead: string;
    video: Clip;
    points: TextItem[];
    speed: { title: string; lead: string; lanes: [string, string]; rows: [string, string, string, string]; caption: string; points: TextItem[] };
  };
  providers: {
    title: string;
    lead: string;
    points: TextItem[];
    countries: { code: Country; name: string; items: Provider[] }[];
    viaTelerising: string;
    others: { title: string; names: Record<OtherCountry, string> };
    rewind: string;
    /** Untertitel, Videotext und Werbemarken mit dem Kodi-Plugin; welcher Anbieter was kann, steht in provider-text.ts. */
    text: { title: string; body: string; inKodi: string; subtitles: string; teletext: string; depends: string; fromTeletext: string; ads: string; adsState: Record<"marks" | "none" | "unknown", string> };
    open: string;
    widevine: string;
    partners: Partners;
    extrasTitle: string;
    extrasLead: string;
    extrasAlt: string;
    extras: TextItem[];
    shots: Shot[];
    note: string;
  };
  plex: {
    title: string;
    lead: string;
    imageAlt: string;
    buildTitle: string;
    build: TextItem[];
    shots: Shot[];
    points: TextItem[];
    savingTitle: string;
    saving: string;
  };
  kodi: {
    title: string;
    lead: string;
    /** Alle Funktionen auf einen Blick; `to` ist die id des Abschnitts, der sie erklärt. */
    overview: { title: string; groups: { title: string; items: (TextItem & { to: string })[] }[] };
    /** Sprachen des Plugins (nicht der Web-Oberfläche, die kann nur Deutsch und Englisch). */
    languages: TextItem & { shots: Shot[] };
    highlights: {
      rewind: { title: string; lead: string; video: Clip; keysTitle: string; keys: [string, string][]; points: string[]; shots: Shot[]; ads: AdBreaks };
      /** Archiv-Erkennung: Die Zeichen im Programm und was sie bedeuten. */
      archive: { title: string; lead: string; legend: (TextItem & { kind: "watch" | "record" | "locked" })[]; points: string[]; shots: Shot[] };
      /** `still` zeigt nur die Themenseite, auf der Startseite steht dort die Aufnahme. */
      teletext: { title: string; lead: string; video: Clip; keysTitle: string; keys: [string, string][]; points: string[]; subs: { title: string; lead: string; points: string[] }; still: Shot; shot: Shot };
      audio: { title: string; lead: string; points: string[] };
      formats: { title: string; lead: string; items: TextItem[] };
      test: { title: string; lead: string; steps: TextItem[]; settings: [string, string][]; shots: Shot[] };
      corner: { title: string; lead: string; labels: [string, string]; points: string[]; shot: Shot };
      limit: { title: string; lead: string; points: string[]; shot: Shot };
      live: { title: string; lead: string };
    };
    chapters: { id: string; title: string; lead: string; points: string[]; shots: Shot[] }[];
    note: string;
  };
  /** Seite für Zuschauer (Port 443) mit Webplayer, nicht die Verwaltung. */
  web: { title: string; lead: string; main: Shot; player: Shot[]; points: TextItem[]; phoneTitle: string; phoneLead: string; phone: Shot[]; moreTitle: string; more: Shot[]; note: string };
  pool: {
    title: string;
    lead: string;
    imageAlt: string;
    relayTitle: string;
    relay: RelayStep[];
    points: TextItem[];
    /** Sender mit HDCP-2-Pflicht (RTL-Gruppe): Wechsel auf eine passende Quelle. */
    hdcp: { title: string; lead: string; stepsTitle: string; steps: RelayStep[]; points: string[]; honest: string; link: string };
    shots: Shot[];
  };
  recording: { title: string; lead: string; caption: string; cols: [string, string]; rows: [string, Cell, Cell][]; shots: Shot[]; note: string };
  network: { title: string; lead: string; routes: (TextItem & { via: string })[]; points: TextItem[]; shots: Shot[] };
  features: { title: string; lead: string; groups: { title: string; lead: string; items: TextItem[] }[]; shots: Shot[] };
  compare: {
    title: string;
    lead: string;
    tones: Record<Tone, string>;
    groups: { title: string; rows: [string, Cell, Cell][] }[];
    note: string;
    pickOther: string;
    pickUs: string;
  };
  /** Spuren: 1 Gerät, 2 StreamCow, 3 Anbieter */
  how: { title: string; lead: string; lanes: [string, string, string]; steps: (TextItem & { from: 1 | 2 | 3; to: 1 | 2 | 3 })[]; facts: string[]; note: string };
  devices: { title: string; lead: string; items: (TextItem & { badge: string; tone: "yes" | "partial" })[]; imageAlt: string; platforms: Platforms };
  /** Hinweis auf die Dokumentation (src/docs) im Hero und bei der Installation */
  docs: { button: string; title: string; body: string };
  install: {
    title: string;
    lead: string;
    status: string;
    serverTitle: string;
    server: Step[];
    /** Formular für den Befehl (src/installer.ts); vor der Veröffentlichung steht dort nur `soon`. */
    builder: {
      /** Hinweis und gesperrter Knopf bis zur Veröffentlichung. */
      soon: string;
      locked: string;
      /** Linktexte zu den ausführlichen Kapiteln der Doku */
      guides: Record<NonNullable<Step["guide"]>, string>;
      ways: { label: string } & Record<Way, TextItem>;
      /** Links zum Container-Template für Proxmox */
      template: { x86: string; arm: string };
      /** Felder und Hinweise nur für den Container */
      lxc: { needs: string; disk: string; keys: string; noKey: string };
      /** Container-Dienst, für Befehl, unbeaufsichtigtes Linux und Compose-Datei */
      engine: string;
      engines: { docker: string; podman: string };
      providers: string;
      providersHint: string;
      /** Linux unbeaufsichtigt */
      setup: {
        needs: string;
        system: string;
        systems: Record<System, string>;
        keyboard: string;
        keyboards: Record<string, string>;
        user: string;
        password: string;
        passwordHint: string;
        keys: string;
        noKey: string;
        download: string;
        about: string;
      };
      /** Compose-Generator */
      compose: {
        needs: string;
        hostHint: string;
        dir: string;
        storage: string;
        volumes: string;
        folder: string;
        data: string;
        recordings: string;
        recordingsHint: string;
        secrets: string;
        file: string;
        inline: string;
        envFile: string;
        renew: string;
        download: string;
      };
      host: string;
      hostHint: string;
      tls: string;
      selfsigned: string;
      letsencrypt: string;
      letsencryptHint: string;
      email: string;
      ports: string;
      port: Record<PortName, string>;
      problems: Record<Problem, string>;
      local: string;
      source: string;
      docs: string;
      vm: {
        needs: string;
        x86: string;
        arm: string;
        hostname: string;
        network: string;
        dhcp: string;
        fixed: string;
        address: string;
        gateway: string;
        dns: string;
        dnsHint: string;
        ntp: string;
        ntpHint: string;
        timezone: string;
        hour: string;
        hourHint: string;
        keys: string;
        keysHint: string;
        keysFile: string;
        noKey: string;
        problems: Record<VmProblem, string>;
        download: string;
        choose: string;
        /** {name} = Dateiname */
        chosen: string;
        ready: string;
        wrong: string;
        short: string;
        failed: string;
        about: string;
      };
    };
    pluginTitle: string;
    plugin: Step[];
    pluginNote: string;
    portsTitle: string;
    ports: { port: string; body: string }[];
    copy: string;
    copied: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  footer: { tagline: string; disclaimer: string; privacy: string };
  notFound: { title: string; body: string; back: string };
}

/** Telerising und easyEPG, im Image vorinstalliert. Anbieterliste und Links: partners.ts. */
export interface Partners {
  title: string;
  lead: string;
  items: (TextItem & { points: string[]; shot: Shot })[];
  /** Was StreamCow gegenüber der reinen Telerising-Wiedergabe ergänzt. */
  extend: TextItem;
  shots: [Shot, Shot];
  thanks: string;
  forum: string;
  original: string;
}

/** Texte zur Geräteliste; die Geräte selbst stehen in platforms.ts. */
export interface Platforms {
  title: string;
  lead: string;
  used: TextItem;
  likely: TextItem;
  /** Wo es nicht geht, ein Satz. */
  never: string;
  note: string;
}

export interface Step extends TextItem {
  code?: string;
  /** Platz für das Formular oder den damit gebauten Befehl. */
  slot?: "form" | "command" | "original" | "iso" | "proxmox" | "template" | "setup" | Recipe;
  /** Schritt nur für einen der Wege. */
  way?: Way;
  /** Kapitel der Doku, das diesen Schritt ausführlich zeigt */
  guide?: "proxmox" | "compose" | "unattended" | "install";
}
/** Wege der Installation: Befehl, fertige VM, Proxmox-Container, Linux unbeaufsichtigt, Compose-Datei */
export type Way = "linux" | "vm" | "lxc" | "auto" | "compose";
/** Ausgaben des Compose-Generators */
export type Recipe = "compose" | "env" | "start" | "update" | "backup" | "restore";
