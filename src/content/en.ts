import type { LandingContent } from "./types";

const en: LandingContent = {
  lang: "en",
  meta: {
    title: "StreamCow – your own TV server for your TV subscriptions",
    description:
      "StreamCow brings the TV subscriptions you already have, your M3U/Xtream playlists and Plex 24/7 channels into one channel list with guide, catch-up and recordings – self-hosted with Docker.",
    ogTitle: "Your own TV server for your TV subscriptions",
    ogSubtitle: "All channels in one list – with guide, catch-up and recordings. Self-hosted with Docker.",
    locale: "en_US",
  },
  nav: {
    skip: "Skip to content",
    what: "What it is",
    how: "How it works",
    devices: "Devices",
    features: "Features",
    install: "Install",
    faq: "FAQ",
    menu: "Menu",
    theme: "Toggle dark mode",
    otherLang: "DE",
    otherLangLabel: "Deutsch",
    home: "StreamCow home",
  },
  hero: {
    eyebrow: "Self-hosted TV server",
    title: "All your TV in one calm channel list.",
    lead:
      "StreamCow is your own TV server for the subscriptions you already pay for. It brings providers, your own playlists and Plex 24/7 channels together – with a programme guide, catch-up and recordings, on your TV, in Kodi and in the browser.",
    primary: "Install with Docker",
    secondary: "How it works",
    points: ["Your own subscriptions", "No decryption on the server", "No tracking"],
    imageAlt: "A brown and white cow on a meadow next to a small server sending a signal to a TV, a tablet and a phone.",
  },
  sources: {
    title: "Works with your accounts at",
    providers: ["waipu.tv", "Zattoo", "Teleboy", "Yallo", "PŸUR", "XploreTV", "simpliTV", "ORF ON", "Joyn"],
    extras: ["M3U playlists", "Xtream accounts", "Plex 24/7"],
    note: "Provider names belong to their owners. StreamCow is an independent project and not affiliated with any provider.",
  },
  what: {
    kicker: "What it is",
    title: "One server at home. One list for every device.",
    lead:
      "StreamCow signs in to your provider accounts with your credentials, collects the channels and builds a single channel list with a programme guide. Your devices only talk to your own server.",
    points: [
      {
        title: "Every source in one list",
        body: "Provider channels, your M3U and Xtream playlists and Plex playlists as 24/7 channels – sorted the way you want, numbered once for all devices.",
      },
      {
        title: "Guide, catch-up and recordings",
        body: "A programme guide for all channels, rewinding live TV and recordings – wherever the source allows it.",
      },
      {
        title: "Runs on your own hardware",
        body: "A small Linux machine or VM with Docker is enough. Your data, your settings, your server.",
      },
    ],
    imageAlt: "Three channel sources flowing into a single channel list on a TV.",
  },
  how: {
    kicker: "Protected channels",
    title: "Your player does the decrypting. Not the server.",
    lead:
      "Many providers protect their channels with Widevine. StreamCow plays them the same way the provider's own apps do: through the Widevine module of the device you are watching on.",
    steps: [
      {
        title: "Your player opens the channel",
        body: "Kodi (with inputstream.adaptive via the StreamCow plugin) or your browser loads the stream through StreamCow.",
      },
      {
        title: "The license request is passed on",
        body: "The player's Widevine module asks for a license. StreamCow only forwards this request to your provider and returns the answer.",
      },
      {
        title: "Your device plays the channel",
        body: "Only the Widevine module on your device can use the license. The video stays encrypted all the way to your player.",
      },
    ],
    facts: [
      "The server decrypts nothing and stores no content keys.",
      "Nothing is bypassed or “cracked” – the provider's normal playback path is used.",
      "Encrypted channels need a player with Widevine: the Kodi plugin or a browser.",
    ],
    note: "You need your own active subscriptions. Please check your provider's terms for how you may use your account.",
    imageAlt: "A license request travels from the TV through the small StreamCow server to the provider's cloud.",
  },
  devices: {
    kicker: "Devices",
    title: "Watch where you like.",
    lead: "Pair a device once – then channels, guide and recordings simply show up.",
    items: [
      {
        title: "Kodi plugin",
        body: "For almost every Android TV device and box – Fire TV, NVIDIA Shield, Google TV and Android boxes – and for Windows. Channels, guide, catch-up and recordings right inside Kodi.",
        badge: "All channels, incl. Widevine",
        tone: "yes",
      },
      {
        title: "Browser web player",
        body: "Watch in the StreamCow web interface on your computer – in a browser with Widevine support, such as Chrome or Edge.",
        badge: "All channels, incl. Widevine",
        tone: "yes",
      },
      {
        title: "VLC and other M3U players",
        body: "Create your own channel list with the “unencrypted only” filter or the VLC preset. For encrypted channels, use the Kodi plugin or the browser.",
        badge: "Unencrypted channels only",
        tone: "partial",
      },
    ],
    imageAlt: "A TV with a streaming box, a laptop and a smartphone, all showing the same channel.",
  },
  features: {
    kicker: "Features",
    title: "Everything a calm TV setup needs.",
    lead: "Set it up once, then let it graze on its own.",
    items: [
      {
        icon: "pool",
        title: "Channel pools with automatic switching",
        body: "Group the same channel from several sources. If one source fails, StreamCow switches to the next. Devices without Widevine automatically get the best unencrypted source.",
      },
      {
        icon: "rewind",
        title: "Rewind and catch-up",
        body: "Pause and rewind live TV and watch past shows – wherever the source offers it.",
      },
      {
        icon: "guide",
        title: "Programme guide",
        body: "One guide for all channels, delivered to Kodi, the web player and your channel lists.",
      },
      {
        icon: "record",
        title: "Recordings",
        body: "Schedule recordings straight from the guide and watch them on any paired device.",
      },
      {
        icon: "lists",
        title: "Flexible channel lists",
        body: "As many lists as you like, each with its own name and address: DASH or HLS, all channels, unencrypted only or Widevine only – with presets for common players.",
      },
      {
        icon: "numbers",
        title: "Numbering rules",
        body: "One rule for all devices, e.g. 1–199 fixed, 24/7 channels from 200 in alphabetical order. New channels are sorted in, and fixed numbers stay reserved.",
      },
      {
        icon: "refresh",
        title: "Daily automatic update",
        body: "Provider channel lists refresh every day at a time you choose – or right now with one click. Channels only disappear after a grace period, never because of a failed login.",
      },
      {
        icon: "plex",
        title: "Plex playlists as 24/7 channels",
        body: "Playlists of all users on your Plex server automatically become channels, with a guide. Delete a playlist in Plex and the channel is gone.",
      },
      {
        icon: "pair",
        title: "Device pairing with a code",
        body: "A new device shows a code, you confirm it in the interface. Without pairing, a device sees nothing – no channels, no guide, no streams.",
      },
      {
        icon: "lock",
        title: "HTTPS only",
        body: "Self-signed, your own certificate, or Let's Encrypt – via TLS-ALPN or DNS (Cloudflare, Hetzner, deSEC, DuckDNS, AutoDNS), including wildcards.",
      },
      {
        icon: "globe",
        title: "SmartDNS or proxy per provider",
        body: "Choose per provider account whether it connects directly, through a proxy or via a SmartDNS server – with a test button.",
      },
      {
        icon: "box",
        title: "Docker installation",
        body: "Database, server and HTTPS front run as Docker Compose services. One command to start.",
      },
    ],
  },
  install: {
    kicker: "Install",
    title: "Up and running in a few steps.",
    lead: "You need a Linux machine with Docker and Docker Compose that your devices can reach.",
    serverTitle: "Server",
    server: [
      {
        title: "Get StreamCow",
        body: "Clone the repository and change to the deploy folder.",
        code: "git clone https://github.com/<owner>/streamcow.git\ncd streamcow/deploy",
      },
      {
        title: "Set the basics",
        body: "Copy the example file and set a database password, a secret key and the address of your server.",
        code: "cp .env.example .env\nnano .env   # STREAMCOW_DB_PASSWORD, STREAMCOW_SECRET_KEY, STREAMCOW_PUBLIC_HOST",
      },
      {
        title: "Start",
        body: "StreamCow builds and starts its services in the background.",
        code: "docker compose up -d --build",
      },
      {
        title: "Open the interface",
        body: "Admin interface and web player at https://<server>:8443 – devices connect to https://<server>. Add your provider accounts, playlists and Plex there.",
      },
    ],
    pluginTitle: "Kodi plugin",
    plugin: [
      {
        title: "Download the ZIP",
        body: "Download the plugin from the StreamCow interface and install it in Kodi via “Install from zip file”.",
      },
      {
        title: "Enter the server address",
        body: "In the plugin settings, enter the device address of your server, e.g. https://<server>.",
      },
      {
        title: "Confirm the code",
        body: "Kodi shows a pairing code. Confirm it in the StreamCow interface – channels and guide appear right away.",
      },
    ],
    portsTitle: "Ports",
    ports: [
      { port: "443", body: "Devices: pairing, channel lists, guide, streams" },
      { port: "8443", body: "Admin interface and web player" },
    ],
    placeholderNote: "The repositories are not public yet. <owner> is a placeholder – the final addresses will be published here.",
    copy: "Copy",
    copied: "Copied",
    imageAlt: "A terminal window next to three stacked containers with cow spots.",
  },
  faq: {
    kicker: "FAQ",
    title: "Questions from the pasture",
    items: [
      {
        q: "Do I need a subscription?",
        a: "Yes. StreamCow does not include any channels. It uses your own provider subscriptions, your own M3U/Xtream playlists and your own Plex server.",
      },
      {
        q: "Does StreamCow decrypt anything?",
        a: "No. Widevine runs in the player – in Kodi through inputstream.adaptive or in the browser. The server only forwards the player's license request to the provider and never sees the decrypted video.",
      },
      {
        q: "Why doesn't VLC play every channel?",
        a: "VLC and most M3U players have no Widevine. They can only play unencrypted channels. Create a channel list with the “unencrypted only” filter or the VLC preset; for encrypted channels use the Kodi plugin or the browser.",
      },
      {
        q: "Which ports does StreamCow need?",
        a: "Two HTTPS ports: 443 for devices and 8443 for the admin interface. Both can be changed in the interface. For Let's Encrypt via TLS-ALPN, port 443 must be reachable from the internet; otherwise use the DNS method. Everything else only listens locally.",
      },
      {
        q: "What hardware do I need?",
        a: "A 64-bit Linux machine or VM with Docker and Docker Compose, reachable by your devices on your network.",
      },
      {
        q: "Can a stranger use my server?",
        a: "Not without pairing. Before a device is confirmed in the interface it gets no channels, no guide, no recordings and no streams.",
      },
      {
        q: "Which devices are supported?",
        a: "The Kodi plugin runs on almost every Android TV device and box (Fire TV, NVIDIA Shield, Google TV, Android boxes) and on Windows. There is also a web player in the browser and channel lists for M3U players.",
      },
    ],
  },
  footer: {
    tagline: "Your own TV server for your TV subscriptions.",
    disclaimer:
      "StreamCow is an independent project. Provider names are trademarks of their owners; there is no affiliation with any provider. StreamCow does not provide channels or content.",
    privacy: "This website uses no cookies, no tracking and no external resources.",
  },
  notFound: {
    title: "This field is empty.",
    body: "The page you are looking for does not exist – or it wandered off to another pasture.",
    back: "Back to the start page",
  },
};

export default en;
