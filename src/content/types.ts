export type Lang = "en" | "de";

export type IconName =
  | "pool"
  | "rewind"
  | "guide"
  | "lists"
  | "numbers"
  | "refresh"
  | "plex"
  | "pair"
  | "lock"
  | "globe"
  | "box"
  | "record";

export interface Feature {
  icon: IconName;
  title: string;
  body: string;
}

export interface Device {
  title: string;
  body: string;
  /** Kurzer Hinweis, ob verschlüsselte Sender laufen. */
  badge: string;
  tone: "yes" | "partial";
}

export interface Step {
  title: string;
  body: string;
  code?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface LandingContent {
  lang: Lang;
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogSubtitle: string;
    locale: string;
  };
  nav: {
    skip: string;
    what: string;
    how: string;
    devices: string;
    features: string;
    install: string;
    faq: string;
    menu: string;
    theme: string;
    otherLang: string;
    otherLangLabel: string;
    home: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primary: string;
    secondary: string;
    points: string[];
    imageAlt: string;
  };
  sources: {
    title: string;
    providers: string[];
    extras: string[];
    note: string;
  };
  what: {
    kicker: string;
    title: string;
    lead: string;
    points: { title: string; body: string }[];
    imageAlt: string;
  };
  how: {
    kicker: string;
    title: string;
    lead: string;
    steps: { title: string; body: string }[];
    facts: string[];
    note: string;
    imageAlt: string;
  };
  devices: {
    kicker: string;
    title: string;
    lead: string;
    items: Device[];
    imageAlt: string;
  };
  features: {
    kicker: string;
    title: string;
    lead: string;
    items: Feature[];
  };
  install: {
    kicker: string;
    title: string;
    lead: string;
    serverTitle: string;
    server: Step[];
    pluginTitle: string;
    plugin: Step[];
    portsTitle: string;
    ports: { port: string; body: string }[];
    placeholderNote: string;
    copy: string;
    copied: string;
    imageAlt: string;
  };
  faq: {
    kicker: string;
    title: string;
    items: FaqItem[];
  };
  footer: {
    tagline: string;
    disclaimer: string;
    privacy: string;
  };
  notFound: {
    title: string;
    body: string;
    back: string;
  };
}
