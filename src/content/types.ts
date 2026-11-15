export type Lang = "de" | "en";

export interface Stat {
  value: string;
  label: string;
}

export interface Feature {
  tag: string;
  title: string;
  body: string;
}

export interface DiagramLane {
  title: string;
  body: string;
}

export interface DiagramLabels {
  providerTitle: string;
  providerBody: string;
  gatewayTitle: string;
  gatewayBody: string;
  lanes: DiagramLane[];
  clientTitle: string;
  clientBody: string;
  clientNote: string;
  legendManifest: string;
  legendCiphertext: string;
  legendLicense: string;
  caption: string;
}

export interface LegalPoint {
  title: string;
  body: string;
}

export interface CompareRow {
  criterion: string;
  streamcow: string;
  tvheadend: string;
}

export interface GalleryItem {
  title: string;
  caption: string;
}

export interface InstallStep {
  title: string;
  body: string;
  code?: string;
  codeLabel?: string;
  note?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface LandingContent {
  lang: Lang;
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    locale: string;
  };
  nav: {
    skip: string;
    features: string;
    how: string;
    legal: string;
    compare: string;
    install: string;
    faq: string;
    github: string;
    theme: string;
    themeLight: string;
    themeDark: string;
    menu: string;
    langLabel: string;
    githubLabel: string;
  };
  hero: {
    badge: string;
    title: string;
    accent: string;
    lead: string;
    primary: string;
    secondary: string;
    note: string;
    panelTitle: string;
    panelNote: string;
    stats: Stat[];
    mockChannels: string[];
  };
  idea: {
    kicker: string;
    title: string;
    lead: string;
    points: { title: string; body: string }[];
    quote: string;
  };
  features: {
    kicker: string;
    title: string;
    lead: string;
    items: Feature[];
  };
  how: {
    kicker: string;
    title: string;
    lead: string;
    diagram: DiagramLabels;
    cards: { title: string; body: string; detail: string }[];
  };
  legal: {
    kicker: string;
    title: string;
    lead: string;
    promises: LegalPoint[];
    warningTitle: string;
    warning: string;
    rights: string;
    docsLabel: string;
    docsHref: string;
    selfTest: string;
  };
  compare: {
    kicker: string;
    title: string;
    lead: string;
    headers: { criterion: string; streamcow: string; tvheadend: string };
    rows: CompareRow[];
    note: string;
  };
  gallery: {
    kicker: string;
    title: string;
    lead: string;
    placeholder: string;
    items: GalleryItem[];
  };
  install: {
    kicker: string;
    title: string;
    lead: string;
    steps: InstallStep[];
    requirementsTitle: string;
    requirements: string[];
    pluginNote: string;
  };
  faq: {
    kicker: string;
    title: string;
    lead: string;
    items: FaqItem[];
  };
  footer: {
    tagline: string;
    columns: FooterColumn[];
    license: string;
    imprint: string;
    madeNote: string;
  };
}
