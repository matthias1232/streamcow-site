import type { LandingContent } from "./types";

const en = {
  lang: "en",
  meta: {
    title: "StreamCow – TV from your providers, in Kodi and the browser",
    description:
      "StreamCow is the Tvheadend alternative for streaming providers: television in Kodi and the browser. DRM is decrypted on the device, not on the server.",
    ogTitle: "StreamCow – Television from your providers",
    ogDescription:
      "Provider-native TV backend for Kodi and the browser. The server passes encrypted segments and license requests through; decryption happens on the device.",
    locale: "en_US",
  },
  nav: {
    skip: "Skip to content",
    features: "Features",
    how: "How it works",
    legal: "Legal",
    compare: "Comparison",
    install: "Install",
    faq: "FAQ",
    github: "GitHub",
    theme: "Appearance",
    themeLight: "Light",
    themeDark: "Dark",
    menu: "Menu",
    langLabel: "Language",
    githubLabel: "Open the repository on GitHub",
  },
  hero: {
    badge: "Public Edition · Server does not decrypt",
    title: "Television from your providers –",
    accent: "on your hardware, in Kodi and in the browser",
    lead: "StreamCow bundles access to streaming providers in a backend of its own. The server normalizes manifests, passes encrypted segments through and leaves decryption to the device.",
    primary: "Get started",
    secondary: "GitHub",
    note: "Open source, MIT-licensed, no trackers.",
    panelTitle: "Channel list",
    panelNote: "Neutral preview, no provider logos.",
    stats: [
      { value: "9", label: "Providers in the registry" },
      { value: "2", label: "Clients: Kodi and browser" },
      { value: "0", label: "Content keys on the server" },
    ],
    mockChannels: [
      "Channel 1",
      "Channel 2",
      "Channel 3",
      "Channel 4",
      "Channel 5",
      "Channel 6",
    ],
  },
  idea: {
    kicker: "The idea",
    title: "Built for streaming providers, not for antennas",
    lead: "Tvheadend grew around DVB: tuner, mux, service. StreamCow starts from a different point – a session with a provider, a manifest, and the question of how far back a show can be rewound.",
    points: [
      {
        title: "Providers instead of tuners",
        body: "Every source is its own adapter with a session, a manifest and a geo rule. A channel can consist of several sources; the pool logic decides which one answers.",
      },
      {
        title: "Session and token instead of frequency",
        body: "A DVB tuner tunes to a frequency. StreamCow instead keeps the session per provider and resolves the tokens that the manifest and segments require.",
      },
      {
        title: "Rewind depth is measured",
        body: "How far a source reaches back is checked per provider, not assumed. If the requested time lies deeper, the pool switches to the source that still carries it.",
      },
      {
        title: "Two clients, one backend",
        body: "Kodi speaks HTSP with the native server; the browser uses the same gateway through the web player. Configuration, EPG and recordings live in one place.",
      },
    ],
    quote: "The server keeps the signal together. Decryption happens on the device.",
  },
  features: {
    kicker: "Features",
    title: "What the backend handles",
    lead: "Nine areas in which a provider-native backend differs from a DVB backend. Each point is described in the repository documentation.",
    items: [
      {
        tag: "Providers",
        title: "Provider-native instead of a tuner replacement",
        body: "ORF on, Joyn AT/DE, Zattoo AT/CH/DE, Teleboy CH, Yallo CH, Xplore TV, simpliTV, Waipu and PŸUR are in the registry. Each provider has its own adapter with a session, a manifest and a geo rule. Your own playlists run through the same path.",
      },
      {
        tag: "Rewind",
        title: "Rewind across show boundaries",
        body: "Catch-up and rewind depth are measured per source. If the running source does not reach back far enough, the pool switches to the deeper one. The bar in the browser offers jumps back to the deepest source and a way back to live.",
      },
      {
        tag: "Plex",
        title: "24/7 channels from Plex",
        body: "A Plex playlist becomes running channels with preview and schedule. The Plex state is carried along, chapters are read as show boundaries. The building blocks live in apps/channels/plex_*.",
      },
      {
        tag: "Teletext",
        title: "Teletext as image and overlay",
        body: "Teletext pages are rendered as DVB bitmap subtitles for Kodi. In the web player the same content appears as an overlay. The pages are served by the API at /api/teletext.",
      },
      {
        tag: "Tracks",
        title: "Audio tracks and subtitles",
        body: "DASH and HLS variants are merged with their audio tracks. Subtitles reach the client as DVB, media or rendered teletext subtitles.",
      },
      {
        tag: "DVR",
        title: "Recordings and rules",
        body: "The DVR runs on the server, with recording schedules, automatic rules and conflict resolution. Encrypted channels are recorded as ciphertext, because the server has nothing else. On the client, recording of DRM channels is blocked.",
      },
      {
        tag: "Playlists",
        title: "Your own playlists",
        body: "M3U by URL or file and Xtream Codes are read in, with preview, group selection and scan. Catch-up depth is captured per channel so that rewind also works for your own sources.",
      },
      {
        tag: "Routing",
        title: "Pools and proxy routing",
        body: "Live priority and rewind selection are separate, so that a channel takes the fitting source for each. If a source fails, failover takes over. Proxies can be set per provider and role – login, manifest, media, license.",
      },
      {
        tag: "Clients",
        title: "Kodi and browser",
        body: "The native HTSP server delivers timeshift, EPG, DVR and stream profiles to Kodi. The web player uses dash.js, hls.js and mpegts.js; in the browser, DRM only runs over EME, otherwise a clear notice appears. Stock pvr.hts cannot start DRM channels by itself – that is what the companion add-on or IPTV Simple Pro is for.",
      },
    ],
  },
  how: {
    kicker: "How it works",
    title: "One path from provider to device",
    lead: "The gateway sits between provider and client because the streams are geo-bound, the license endpoints require certain headers and the manifest URLs must point to local routes. Decryption happens nowhere along this path.",
    diagram: {
      providerTitle: "Provider",
      providerBody: "Session, manifest, license server",
      gatewayTitle: "StreamCow gateway",
      gatewayBody: "keeps the signal together, does not decrypt",
      lanes: [
        {
          title: "Normalize the manifest",
          body: "Provider URLs become local routes, timings are smoothed.",
        },
        {
          title: "Pass ciphertext through",
          body: "Ciphertext goes unchanged to the client, no plaintext cache.",
        },
        {
          title: "Relay license requests",
          body: "Challenge and response pass through byte by byte, unread.",
        },
      ],
      clientTitle: "Kodi or browser",
      clientBody: "own DRM module decrypts locally",
      clientNote: "inputstream.adaptive or EME",
      legendManifest: "Manifest + metadata",
      legendCiphertext: "Ciphertext",
      legendLicense: "License request/response",
      caption:
        "Data flow of the Public Edition. The server sees encrypted segments and opaque license bytes.",
    },
    cards: [
      {
        title: "Manifest normalization",
        body: "The gateway fetches the manifest from the provider and rewrites absolute provider URLs into local routes. Timings are normalized so that the client sees a consistent grid.",
        detail:
          "The DRM signals are preserved: ContentProtection, cenc:default_KID, cenc:pssh and ms:laurl. The latter points to the relay so that the client finds it without knowing the provider.",
      },
      {
        title: "Timeline and rewind",
        body: "The usable timeline comes from timeShiftBufferDepth and the catch-up of the source. On the segment grid the calculation runs backwards when a time lies before the live window.",
        detail:
          "Depth is measured per source, not assumed. If a source does not reach far enough, playback switches to the deeper one via the source parameter.",
      },
      {
        title: "License relay",
        body: "The client's license request goes byte by byte to the provider's license server, the response byte by byte back. The relay only adds the headers and query parameters that the provider requires.",
        detail:
          "Nothing is stored or logged: no key, no challenge, no response. The log holds channel, provider and result.",
      },
    ],
  },
  legal: {
    kicker: "Legal notice",
    title: "What StreamCow does not do",
    lead: "The Public Edition is deliberately smaller than the private edition in one place: the server does not decrypt. What follows from that is set out here without detours.",
    promises: [
      {
        title: "No Widevine break",
        body: "The repository contains no CDM, no .wvd device file and no patched ffmpeg. The unmodified ffmpeg binary is used, without a multi-key patch.",
      },
      {
        title: "No keys",
        body: "There is no key store, no KID→Key database and no keys in the database or in logs. The server has no way to form a content key.",
      },
      {
        title: "No decryption",
        body: "CENC is not decrypted and no keys are extracted. Encrypted segments pass through the gateway unchanged.",
      },
      {
        title: "No license storage",
        body: "The relay is transparent and stateless: it passes challenge and response through as bytes and writes no payload to the log. Channel, provider and result are recorded.",
      },
    ],
    warningTitle: "Limits and responsibility",
    warning:
      "Use may violate the terms of service of individual providers. Responsibility for an installation lies with the operator. StreamCow grants no rights to content, and access is only permitted where the provider allows it. The project does not provide credentials.",
    rights:
      "Some providers bind a license to the device that requested it. If the challenge comes from the client instead of the server, the provider may refuse the exchange; then the picture stays dark and the client shows a license error. DRM channels are also DASH-only, because providers hardly deliver DRM over HLS.",
    docsLabel: "DRM delivery in detail",
    docsHref:
      "https://github.com/matthias1232/streamcow-open/blob/main/docs/drm-delivery.md",
    selfTest:
      "In the product, the DRM self-test (/api/system/drm-audit) shows the state: no device files, no key store, relay with metadata only.",
  },
  compare: {
    kicker: "Comparison",
    title: "What Tvheadend covers and what is different here",
    lead: "Tvheadend is a mature DVB backend and the obvious choice for antenna, cable and satellite. The rows below describe where StreamCow takes another path – without playing one side against the other.",
    headers: {
      criterion: "Criterion",
      streamcow: "StreamCow",
      tvheadend: "Tvheadend",
    },
    rows: [
      {
        criterion: "DVB",
        streamcow: "No DVB tuner; the starting point is provider sessions.",
        tvheadend: "Core DVB function via tuner, mux and service.",
      },
      {
        criterion: "IPTV/M3U",
        streamcow: "IPTV and your own playlists with catch-up depth per channel.",
        tvheadend: "IPTV via M3U and input.",
      },
      {
        criterion: "Provider logins",
        streamcow: "Nine provider adapters with login, MFA and session.",
        tvheadend: "No provider logins.",
      },
      {
        criterion: "DRM pass-through",
        streamcow: "Relay; decryption happens on the client.",
        tvheadend: "No DRM pass-through; works with clear streams.",
      },
      {
        criterion: "Rewind",
        streamcow:
          "Across shows, depth measured per source, switch to the deeper source.",
        tvheadend: "Timeshift, as far as the source allows.",
      },
      {
        criterion: "EPG",
        streamcow: "XMLTV and provider EPG.",
        tvheadend: "EPG via XMLTV.",
      },
      {
        criterion: "Recordings (DVR)",
        streamcow:
          "DVR with rules; DRM channels are recorded as ciphertext.",
        tvheadend: "DVR with recording schedules.",
      },
      {
        criterion: "Kodi",
        streamcow:
          "Native HTSP server, companion add-on for DRM channels.",
        tvheadend: "pvr.hts.",
      },
      {
        criterion: "Web player",
        streamcow: "Own player with dash.js, hls.js and mpegts.js.",
        tvheadend: "No built-in web player.",
      },
      {
        criterion: "Interface",
        streamcow:
          "Web GUI in German and English, light and dark appearance.",
        tvheadend: "Classic administration interface.",
      },
    ],
    note: "State of the documentation; Tvheadend features depend on version and add-ons.",
  },
  gallery: {
    kicker: "A look inside",
    title: "Views",
    lead: "The interface is in progress. The three views below are placeholders; real screenshots will follow once the GUI is stable enough for them.",
    placeholder: "Placeholder",
    items: [
      {
        title: "Live wall",
        caption: "Neutral preview – real GUI screenshots will follow.",
      },
      {
        title: "Program guide",
        caption: "Neutral preview – real GUI screenshots will follow.",
      },
      {
        title: "Kodi view",
        caption: "Neutral preview – real GUI screenshots will follow.",
      },
    ],
  },
  install: {
    kicker: "Installation",
    title: "A running server in three steps",
    lead: "The server runs as a container stack or directly from the source code. The steps below describe the container path; the full commands are in deploy/README.md.",
    steps: [
      {
        title: "Start the container stack",
        body: "The image is built from the repository and installed as a Podman quadlet. systemd then handles startup; the other services sit alongside as their own quadlets.",
        code: `git clone https://github.com/matthias1232/streamcow-open.git
cd streamcow-open
podman build -f deploy/Dockerfile -t localhost/streamcow:local .
sudo install -m 0644 deploy/streamcow.container /etc/containers/systemd/
sudo systemctl daemon-reload
sudo systemctl enable --now streamcow.service`,
        codeLabel: "bash",
        note: "Further quadlets (db, web, htsp, dvr, front) and environment files: deploy/README.md.",
      },
      {
        title: "Install the plugin in Kodi",
        body: "The Kodi add-on pvr.streamcow comes from the GitHub releases. After installation, enter the server address and token; for DRM channels, inputstream.adaptive and the companion add-on are added.",
        code: "https://github.com/matthias1232/pvr.streamcow/releases",
        codeLabel: "Releases page",
        note: "No release published yet? Then keep an eye on the releases page; the server runs independently of it.",
      },
      {
        title: "Sign in a provider",
        body: "In the interface the provider is chosen and an account is created – for providers with two-factor login, including MFA. Then the channels are imported and Kodi is connected.",
        note: "Credentials stay in your own installation and do not belong in the repository.",
      },
    ],
    requirementsTitle: "Requirements",
    requirements: [
      "Podman with systemd and quadlet, for example on Fedora CoreOS – or Python 3.11 or newer with ffmpeg in the PATH for a start from source.",
      "Kodi with the inputstream.adaptive add-on for DRM channels.",
      "For DRM in the browser, a secure context (https or localhost) and a browser with Widevine: Chrome or Edge; Firefox with an installed CDM; Safari without Widevine.",
      "Ports 8247 (HTTP), 8443 (TLS, optional) as well as 9981 and 9982 (HTSP).",
      "Your own accounts with the providers whose channels you use.",
    ],
    pluginNote: "Server MIT, Kodi plugin GPL-2.0. Both maintained separately.",
  },
  faq: {
    kicker: "FAQ",
    title: "Frequently asked questions",
    lead: "The answers name the limits too, including where they are inconvenient.",
    items: [
      {
        q: "Is this legally safe?",
        a: "StreamCow is a protocol and gateway implementation, not a rights broker. Whether a use is permitted depends on the provider's terms of service and on the place of use; the responsibility lies with the operator. The project grants no rights to content.",
      },
      {
        q: "Is this a Widevine bypass?",
        a: "No. The repository contains no CDM, no .wvd file and no code that extracts keys. The server passes ciphertext and license bytes through; decryption happens in the client's DRM module.",
      },
      {
        q: "Why does the server not decrypt?",
        a: "A license is bound to the CDM handle of the device that requested it. A server in between could not meaningfully pass it on without holding key material – which is exactly what the Public Edition rules out. That is why the boundary lies on the device.",
      },
      {
        q: "Geo-blocking and proxy?",
        a: "The gateway routes media and control traffic through the exit that the provider expects, with failover between configured proxies. Whether access from your region is allowed is decided by the provider.",
      },
      {
        q: "Is Plex required?",
        a: "No. Plex is only needed when 24/7 channels should come from a Plex playlist. The provider adapters and your own playlists work without Plex.",
      },
      {
        q: "Recording DRM channels?",
        a: "The server records ciphertext only. Playing back such a recording again needs a license on the client, and the companion add-on blocks recording of DRM channels on the device. The server alone cannot prevent it.",
      },
      {
        q: "Which hardware?",
        a: "A small Linux host with Podman or with Python 3.11 and ffmpeg is enough; the documentation names Fedora CoreOS as an example. What matters is the network exit for geo-blocking and proxy routing, plus space for EPG data and recordings.",
      },
      {
        q: "What about updates?",
        a: "The container stack is managed via systemd and the quadlets; the deploy documentation describes image building, restart and the update run. The source code can be updated with git pull; rebuilding an image is only necessary after changes to dependencies.",
      },
      {
        q: "Why do I need an extra add-on for DRM channels?",
        a: "Stock pvr.hts demuxes the HTSP stream itself and knows neither manifest nor license URL; it cannot start inputstream.adaptive. The companion add-on reads the DRM metadata from the server and starts playback with manifest and license URL. Alternatively, IPTV Simple Pro works with the properties from the playlist.",
      },
      {
        q: "What does StreamCow cost?",
        a: "The server is under MIT, the Kodi plugin under GPL-2.0; the project charges no fee. Costs arise from hardware, electricity and the subscriptions with the providers.",
      },
    ],
  },
  footer: {
    tagline: "Provider-native television for Kodi and the browser.",
    columns: [
      {
        title: "Project",
        links: [
          {
            label: "GitHub",
            href: "https://github.com/matthias1232/streamcow-open",
          },
          {
            label: "Releases",
            href: "https://github.com/matthias1232/pvr.streamcow/releases",
          },
          {
            label: "License",
            href: "https://github.com/matthias1232/streamcow-open/blob/main/LICENSE",
          },
        ],
      },
      {
        title: "Documentation",
        links: [
          {
            label: "DRM delivery",
            href: "https://github.com/matthias1232/streamcow-open/blob/main/docs/drm-delivery.md",
          },
          {
            label: "Architecture",
            href: "https://github.com/matthias1232/streamcow-open/blob/main/docs/architecture.md",
          },
          {
            label: "Feature comparison",
            href: "https://github.com/matthias1232/streamcow-open/blob/main/docs/features-vs-tvheadend.md",
          },
        ],
      },
      {
        title: "Language",
        links: [
          {
            label: "Deutsch",
            href: "https://matthias1232.github.io/streamcow-open/",
          },
          {
            label: "English",
            href: "https://matthias1232.github.io/streamcow-open/en/",
          },
        ],
      },
    ],
    license: "Server: MIT · Kodi plugin: GPL-2.0",
    imprint: "Imprint: to follow before the public launch.",
    madeNote: "No trackers, no third-party fonts.",
  },
} satisfies LandingContent;

export default en;
