export type Lang = "en" | "de";

export interface TextItem {
  title: string;
  body: string;
}

export interface Channel {
  /** Dateiname in public/img ohne Endung */
  img: string;
  name: string;
  show: string;
  alt: string;
}

/** Texte des Vorführ-Fernsehers; landen als JSON im HTML und werden von src/tv.ts gelesen. */
export interface DemoStrings {
  live: string;
  ago: string;
  allDown: string;
  allDownHint: string;
  down: string;
  up: string;
  switched: string;
  notFound: string;
  notFoundHint: string;
  noSignal: string;
  noSignalHint: string;
  playing: string;
  connected: string;
  unplugged: string;
}

export type Country = "de" | "at" | "ch";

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

/** Beispielsender im Plex-Abschnitt; wird von src/station.ts gelesen. */
export interface StationStrings {
  channel: string;
  items: { title: string; minutes: number }[];
  now: string;
  watch: string;
  leave: string;
  idle: string;
  /** {title}, {min} */
  running: string;
  stopped: string;
}

export interface LandingContent {
  lang: Lang;
  meta: { title: string; description: string; ogTitle: string; ogSubtitle: string; locale: string };
  nav: {
    skip: string;
    demo: string;
    features: string;
    providers: string;
    plex: string;
    devices: string;
    install: string;
    faq: string;
    menu: string;
    theme: string;
    otherLang: string;
    otherLangLabel: string;
    home: string;
  };
  hero: { title: string; lead: string; primary: string; secondary: string; status: string; imageAlt: string };
  demo: {
    title: string;
    lead: string;
    remote: string;
    channelUp: string;
    channelDown: string;
    back: string;
    live: string;
    text: string;
    digit: string;
    sourcesTitle: string;
    sourcesHint: string;
    sources: string[];
    tip: string;
    channels: Channel[];
    teletext: { title: string; lines: [string, string][]; foot: string };
    strings: DemoStrings;
  };
  providers: {
    title: string;
    lead: string;
    countries: { code: Country; name: string; items: Provider[] }[];
    rewind: string;
    open: string;
    widevine: string;
    extrasTitle: string;
    extras: TextItem[];
    note: string;
  };
  plex: {
    title: string;
    lead: string;
    imageAlt: string;
    points: TextItem[];
    station: StationStrings & { title: string; lead: string; playlistTitle: string; guideTitle: string; note: string };
    savingTitle: string;
    saving: string;
  };
  what: { title: string; lead: string; points: TextItem[]; imageAlt: string };
  features: { title: string; lead: string; groups: { title: string; lead: string; items: TextItem[] }[] };
  compare: {
    title: string;
    lead: string;
    caption: string;
    rows: [string, string, string][];
    pickOther: string;
    pickUs: string;
  };
  how: { title: string; lead: string; steps: TextItem[]; note: string };
  devices: { title: string; lead: string; items: (TextItem & { badge: string; tone: "yes" | "partial" })[]; imageAlt: string };
  install: {
    title: string;
    lead: string;
    status: string;
    serverTitle: string;
    server: Step[];
    pluginTitle: string;
    plugin: Step[];
    portsTitle: string;
    ports: { port: string; body: string }[];
    copy: string;
    copied: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  footer: { tagline: string; disclaimer: string; privacy: string };
  notFound: { title: string; body: string; back: string };
}

export interface Step extends TextItem {
  code?: string;
}
