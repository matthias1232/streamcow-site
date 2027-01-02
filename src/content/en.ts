import { isoReady, released, umamiId } from "./release";
import { ifLikely, platformNames, usedOn } from "./platforms";
import { backupLines, vmBackupLines } from "../installer";
import type { LandingContent } from "./types";

const en: LandingContent = {
  lang: "en",
  zoom: "Enlarge image",
  play: "Play video",
  pause: "Pause video",
  close: "Close",
  meta: {
    title: "Tvheadend alternative with full Kodi support | StreamCow",
    description:
      "TV subscriptions, M3U, Xtream Codes and Plex in Kodi: a PVR plugin of its own with rewind bar, ad detection, archive in the guide, teletext, subtitles, HLS, DASH.",
    ogTitle: "The Tvheadend alternative with full Kodi support.",
    ogSubtitle: "TV subscriptions, M3U, Xtream Codes and Plex in one channel list. With its own PVR plugin for Kodi, plus browser and IPTV apps.",
    locale: "en_US",
  },
  nav: {
    skip: "Skip to content",
    assistant: "AI",
    compare: "Compare",
    providers: "Providers",
    plex: "Plex",
    kodi: "Kodi",
    web: "Browser",
    pool: "Failover",
    recording: "Recording",
    install: "Install",
    faq: "Questions",
    menu: "Menu",
    theme: "Toggle dark mode",
    language: "Language",
    home: "StreamCow home",
  },
  hero: {
    title: "The Tvheadend alternative with full Kodi support.",
    lead: "TV subscriptions, M3U playlists, Xtream Codes and Plex in one channel list, no tuner needed. In Kodi you watch with a PVR plugin of our own, optimised for exactly that. It works in the browser and in IPTV apps, too.",
    primary: "See it in action",
    secondary: "What the Kodi plugin can do",
    compare: "Compare with Tvheadend",
    features: { title: "What the Kodi plugin brings", items: [{ to: "rewind", label: "Rewind bar" }, { to: "ad-breaks", label: "Ad detection" }, { to: "archive", label: "Archive in the guide" }, { to: "teletext", label: "Teletext" }, { to: "subtitles", label: "Subtitles" }, { to: "audio", label: "Audio tracks" }, { to: "formats", label: "HLS and DASH" }, { to: "own-sources", label: "Xtream Codes" }, { to: "recording", label: "Record afterwards" }] },
    status: released
      ? "Free and open source, MIT license."
      : "The source code is not public yet. The release will be announced here.",
    devices: `The Kodi plugin is in use on ${usedOn("en")}.`,
    imageAlt: "A brown and white cow stands in a flower meadow at night, looking up at an arc of glowing televisions in the sky.",
    assistant: { text: "New: your AI assistant sets everything up.", link: "See how" },
  },
  tvheadend: {
    title: "Like Tvheadend. But for TV from the internet.",
    lead: "A server of your own, one channel list, guide and recordings in Kodi: you know the idea. With StreamCow, the channels come from streaming subscriptions, playlists and Plex instead of antenna, cable and satellite.",
    knownTitle: "What you already know",
    known: [
      "Fixed channel numbers, groups and favourites",
      "Several sources per channel, with priorities",
      "Guide from the source and from XMLTV",
      "Timers and series rules",
      "Users, permissions and device limits",
      "A PVR add-on for Kodi",
    ],
    newTitle: "What you get on top",
    items: [
      { title: "Back to before you tuned in", body: "The rewind window comes from the source. Tune in halfway through a film and still watch it from the start." },
      { title: "Adverts on the rewind bar", body: "Ad breaks are marked in purple if one of your providers passes on the channel’s cue marks." },
      { title: "The archive, right in the guide", body: "Dots on each show tell you whether you can still watch it or record it afterwards." },
      { title: "Sign-in at the provider", body: "Joyn, ORF ON, waipu.tv, Zattoo and others are built in, without going through an M3U file." },
      { title: "HLS, DASH and Xtream Codes", body: "Everything becomes a normal channel, with a number, guide data and failover." },
      { title: "The player is in the plugin", body: "Channel list, guide and player are one add-on, tuned to the server." },
    ],
    honest: "Stay with Tvheadend if you use a tuner or need radio channels or HTSP apps. StreamCow can’t do that.",
    links: { compare: "See the full comparison", guide: "How to switch" },
  },
  api: {
    title: "Everything works through the API, too.",
    lead: "The web interface and your AI assistant use the same open API. Whatever you set there, you can also control from your own scripts and programs.",
    shots: [
      { img: "api-swagger", title: "Swagger UI: try it right away", body: "Open a function, enter values, execute.", alt: "StreamCow’s Swagger UI: the function “Record a timer now” is open, with an input field, a blue Execute button and an example response." },
      { img: "api-redoc", title: "ReDoc: read up in peace", body: "With search and ready-made examples to copy.", alt: "StreamCow’s ReDoc: sections on the left, the function “Record a timer now” in the middle, examples for cURL, Python, JavaScript and more languages on the right." },
    ],
    points: [
      { title: "Built in", body: "Swagger UI and ReDoc come from your own server and work without internet access. They are available in English, German and Spanish." },
      { title: "Examples for 14 languages and tools", body: "From cURL and Bash to Python, JavaScript, PHP, Go and PowerShell. Your server’s address is already filled in." },
      { title: "Open standard", body: "The whole API is described with OpenAPI 3.1. Download the file and generate a client for your language." },
      { title: "Sign-in required", body: "The API is part of the administration. Without signing in there is no access, and everyone can only do what their role allows." },
    ],
    docs: "More about the API in the documentation",
  },
  demo: {
    title: "Go on, flip through the channels.",
    lead: "Subscriptions, playlists and Plex feel like one TV: press a button, next channel, picture. This is real Kodi with pvr.streamcow, recorded live.",
    video: {
      name: "zap",
      alt: "Screen recording from Kodi: flipping through five channels, from the goalkeeper to the detective, the astronaut, the chef and the rock concert.",
      caption: "Uncut recording from Kodi 21. The channels are made up, the switching isn’t."
    },
    points: [
      {
        title: "Switch channels",
        body: "Up, down or by number, across all your sources."
      },
      {
        title: "Know what’s on",
        body: "Channel name, number and current show appear in the banner."
      },
      {
        title: "Source down?",
        body: "StreamCow carries on with the next source that has the channel."
      }
    ],
    speed: {
      title: "Fast, because plugin and server work as one.",
      lead: "Channels, guide and player live in one single add-on, tuned to our server. So when you switch channels, hardly anything has to wait for anything else.",
      lanes: ["One thing after another", "How pvr.streamcow does it"],
      rows: ["Open channel", "License", "Picture", "Sound"],
      caption: "Simplified, not to scale. How soon you see a picture also depends on the provider, your device and your connection.",
      points: [
        { title: "Player built in", body: "The player for DASH and HLS is part of the plugin. It’s based on Kodi’s inputstream.adaptive and adapted for fast switching." },
        { title: "Neighbours at the ready", body: "While you watch, the server prepares the channels before and after, where the provider allows it." },
        { title: "The old channel won’t hold you up", body: "It’s closed in the background while the new one is already starting." },
        { title: "No waiting for the guide", body: "The guide is stored on the device. Only what has changed gets loaded again." },
      ],
    },
  },
  assistant: {
    title: "Just say what you want.",
    lead: "StreamCow has an MCP server built in. It lets your AI assistant run the entire administration: it searches, sorts and sets things up while you read along and say yes.",
    talks: [
      { say: "Tidy up my channel list. Merge duplicates, put sport and kids into groups of their own, best picture first.", does: "Assigns free channels, merges duplicates, creates groups, renumbers the list and sorts the sources by picture quality." },
      { say: "Some channels have no guide. Get it for them.", does: "Finds the gaps, looks the channels up at the providers in easyEPG, adds them there and assigns them." },
      { say: "Build me a channel from Plex with crime shows from the 90s that take turns.", does: "Searches your library by genre and year, puts the episodes together and creates the 24/7 channel." },
      { say: "Sign in to Joyn through the proxy in Austria, but keep the video direct.", does: "Creates the proxy, tests it and assigns it to the sign-in only." },
    ],
    points: [
      { title: "Channel list", body: "Search, rename, merge, group, number. Hundreds of channels in one request." },
      { title: "Sources and order", body: "Which provider plays first, for all channels or a single one. Also by measured picture quality." },
      { title: "Guide and teletext", body: "Find missing channels in easyEPG and your XMLTV sources, add them and assign them. For teletext, choose source, match and order." },
      { title: "Plex", body: "Search by genre, year, studio, age rating and length. Build 24/7 channels and change them later." },
      { title: "Proxies and DNS", body: "Create, test and assign them, per provider, per account and separately for sign-in, manifest, video and license." },
      { title: "Providers", body: "Add an account, hand in the code, load the channels. Playlists and Xtream sources too." },
      { title: "Viewers and packages", body: "Create accounts, put packages together and hand them out, pair devices: “Pair Anna’s box, the code is …” is all it takes." },
      { title: "Everything else", body: "Plan recordings, read logs, certificates, statistics, settings. If the administration can do it, so can the assistant." },
    ],
    setup: {
      title: "Connected in three steps",
      steps: [
        { title: "Create a token", body: "Open MCP in the web interface, enter a name and click Create token." },
        { title: "Add it to your assistant", body: "The interface shows the finished entry with your address and token. Here is what it looks like:" },
        { title: "Get going", body: "Write what you need. The server brings five ready-made requests, such as tidying the channel list and completing the guide." },
      ],
      client: "Choose an assistant",
      terminal: "Run in the terminal",
      file: "Add to {file}",
      note: "Many assistants reject self-signed certificates. Use a Let’s Encrypt certificate or connect over SSH, which needs no token at all.",
    },
    safeTitle: "You hold the reins",
    safe: [
      "StreamCow stores no AI service and no API key. Your assistant decides which model does the work.",
      "A token can never do more than your account. If you like, it may only read.",
      "Large changes can be previewed first.",
      "Every change is in the audit log, and one click revokes a token.",
    ],
    shot: { img: "mcp", title: "Create a token, copy the entry, done", body: "The MCP page knows the format of Claude Code, OpenCode, Codex, Cursor and VS Code.", alt: "MCP page of the web interface: form for a new token and the finished setup for Claude Code." },
    guide: "More about the MCP server",
    docs: "Instructions in the docs",
  },
  providers: {
    title: "Joyn, ORF ON, waipu.tv, Zattoo, o2 TV, blue TV and many more. In one list.",
    lead: "You sign in with your own account, StreamCow fetches channels and guide. From then on it only matters what’s on, not which app it’s in. Providers marked “via Telerising add-on” are set up in the included Telerising; their channels then sit in your list just the same.",
    points: [
      {
        title: "Rewind",
        body: "As far as the provider allows: hours with some, days with others."
      },
      {
        title: "Guide included",
        body: "The programme guide comes along and is filled in from further sources."
      },
      {
        title: "They cover for each other",
        body: "If several providers carry a channel, the next one takes over when one fails."
      },
      {
        title: "Its own network route",
        body: "Direct, through a proxy or SmartDNS, set per provider."
      }
    ],
    countries: [
      {
        code: "de",
        name: "Germany",
        items: [
          { name: "Joyn DE", logo: "joyn", rewind: "2.7 h" },
          { name: "PŸUR", logo: "pyur", rewind: "2.6 h", extra: "Selected shows up to 7 days" },
          { name: "waipu.tv", logo: "waipu", rewind: "2.8 h" },
          { name: "Zattoo DE", logo: "zattoo", rewind: "3 h", open: true },
        ],
      },
      {
        code: "at",
        name: "Austria",
        items: [
          { name: "Joyn AT", logo: "joyn", rewind: "45 min" },
          { name: "ORF ON", logo: "orfon", rewind: "58 h", extra: "No login needed" },
          { name: "simpliTV", logo: "simplitv", rewind: "68 h" },
          { name: "xploreTV", logo: "xploretv", rewind: "5 h", extra: "Selected shows up to 7 days" },
          { name: "Zattoo AT", logo: "zattoo", rewind: "3 h", open: true },
        ],
      },
      {
        code: "ch",
        name: "Switzerland",
        items: [
          { name: "Teleboy", logo: "teleboy", rewind: "3 h", open: true },
          { name: "Yallo", logo: "yallo", rewind: "3 h" },
          { name: "Zattoo CH", logo: "zattoo", rewind: "3 h", open: true },
        ],
      },
    ],
    viaTelerising: "via Telerising add-on",
    others: {
      title: "More countries",
      names: { lu: "Luxembourg", nl: "Netherlands", ie: "Ireland", mc: "Monaco", mt: "Malta", cy: "Cyprus", us: "USA" },
    },
    rewind: "Rewind: about",
    text: {
      title: "Subtitles, teletext and adverts with the Kodi plugin",
      body: "You pick subtitles in the player; teletext opens on top of the channel. Both depend on the channel, because not every one offers them. Teletext is switched on at the server. The rewind bar shows advert breaks in colour when one of your providers passes on the channel’s cue marks.",
      inKodi: "In the Kodi plugin",
      subtitles: "Subtitles",
      teletext: "Teletext",
      depends: "depends on the channel",
      fromTeletext: "some channels, from teletext",
      ads: "Adverts on the rewind bar",
      adsState: { marks: "yes, depends on the channel", none: "no, the provider doesn’t report them", unknown: "not checked yet" },
    },
    open: "Unencrypted, plays in VLC too",
    widevine: "Widevine: Kodi or browser",
    partners: {
      title: "Telerising and easyEPG are already inside.",
      lead: "Two projects from the Kodinerds community, preinstalled and preconfigured in the StreamCow image. The official builds come from GitHub, unmodified.",
      items: [
        {
          title: "Telerising",
          body: "The way to many more TV providers.",
          points: ["Add a provider in Telerising and its channels show up in StreamCow seconds later", "Changes and removals sync by themselves too", "Every provider becomes its own source, with priority, failover and catch-up"],
          shot: { img: "telerising", title: "Telerising", body: "This is where you sign in to your provider.", alt: "Telerising interface with the provider Teleboy set up, status OK.", lang: "en" },
        },
        {
          title: "easyEPG",
          body: "The guide for channels that come without one.",
          points: ["Fetches guide data from many sources, from TV Spielfilm to Swisscom", "StreamCow imports the result automatically", "Reload with one click"],
          shot: { img: "easyepg", title: "easyEPG", body: "Pick channels, fetch the guide.", alt: "easyEPG lite with a channel list while guide data is downloading.", lang: "en" },
        },
      ],
      extend: { title: "We add a little extra", body: "StreamCow extends the Telerising integration. What Telerising doesn’t hand over, such as subtitles, audio description, more picture qualities or preview images, StreamCow requests itself and adds if the source has it. This is verified with Teleboy." },
      shots: [
        { img: "trcard", title: "How it shows up in StreamCow", body: "The provider from Telerising with status, channels and catch-up. Here Teleboy with 319 imported channels.", alt: "StreamCow’s provider page: card of the built-in Telerising with the provider Teleboy, status OK." },
        { img: "services", title: "All under Settings > Services", body: "Start, stop, turn off, change password and API code. StreamCow bridges running channels.", alt: "Services tab with Telerising and easyEPG, both running." },
      ],
      thanks: "Thanks to sunsettrack4 and DEvmIb for both projects. Questions and news about them live in the Kodinerds forum (German).",
      original: "Original project",
      forum: "Kodinerds forum",
    },
    extrasTitle: "Yours isn’t there? Bring it along.",
    extrasLead: "Anything that arrives as HLS, DASH or MPEG-TS can become a channel. Your own sources sit on equal terms with the providers: guide, recording, failover and their own network route.",
    extrasAlt: "A cow with a headset plugs colourful cables into a big patch panel in a barn, with many sockets still free.",
    extras: [
    {
      title: "M3U playlists",
      body: "By link or file. You pick the groups and how often it reloads. Catch-up details are picked up."
    },
    {
      title: "Xtream logins",
      body: "Server, user, password, done. Several lines on one server share the load."
    },
    {
      title: "Telerising",
      body: "Ships in the stack. Every provider you set up there becomes its own source with its own priority."
    },
    {
      title: "Single streams",
      body: "One link is enough: HLS, DASH, TS or RTSP, with name, logo and group, plus a license address if needed."
    }
  ],
    shots: [
    {
      img: "add",
      title: "Add a source",
      body: "Built-in providers, Telerising and your own sources share one dialog.",
      alt: "The “Add provider” dialog with a tile for each provider."
    },
    {
      img: "providers",
      title: "Three custom playlists",
      body: "Every source gets a card with status, channels and rewind depth.",
      alt: "Provider page with three custom playlists as cards."
    }
  ],
    note: "The selection keeps evolving. Rewind times were measured during development and can vary by channel and subscription. Your subscription decides which channels you see. Names and logos belong to their owners; StreamCow is independent and not affiliated with any provider.",
  },
  plex: {
    title: "Build your own TV channel.",
    lead: "Create a playlist in Plex. StreamCow automatically turns it into a 24/7 channel that runs to a schedule around the clock and sits in your channel list next to all the others.",
    imageAlt: "A cow with headphones sits as programme director in a small studio full of film reels and presses a glowing button.",
    buildTitle: "How the channel is made",
    build: [
    {
      title: "Playlist becomes channel",
      body: "Every video playlist becomes “24x7” plus its name. StreamCow checks Plex every two minutes, for all connected accounts."
    },
    {
      title: "Number and place",
      body: "Plex channels sit in a number range of their own, in alphabetical order. You decide where it starts."
    },
    {
      title: "Running times become clock times",
      body: "Title follows title. After the last one the playlist starts over, without gaps."
    },
    {
      title: "The guide fills up",
      body: "14 days ahead and, by default, 14 back, with picture, summary, year, season and episode from Plex."
    },
    {
      title: "Tune in",
      body: "The player gets the stream from the right minute. Suitable formats are copied, only the rest is converted."
    },
    {
      title: "Change the playlist",
      body: "The current show stays, then the new schedule applies. What has already aired stays in catch-up."
    }
  ],
    shots: [
    {
      img: "plexlist",
      title: "The playlist",
      body: "Five films, one order, almost ten hours of programming.",
      alt: "Playlist view with five films and their running times."
    },
    {
      img: "247",
      title: "The channel in Kodi’s guide",
      body: "Channels 10 to 12 come from Plex, with a group and guide of their own.",
      alt: "Kodi guide with three 24/7 Plex channels showing episodes and films."
    }
  ],
    points: [
      { title: "Tune in like live TV", body: "You land in the middle of the current episode, exactly where the channel is right now. No choosing, no “Play next?”." },
      { title: "Guide included", body: "StreamCow works out a schedule with titles and times from the running times. Catch up on what you missed, up to 14 days by default." },
      { title: "Looks after itself", body: "New episode in the playlist? The channel picks it up after the current show. Playlist deleted? Channel gone. This works for all users of your Plex server." },
      { title: "On every device", body: "Delivered as DASH and HLS, with audio tracks and subtitles, in Kodi, the browser and IPTV apps." },
    ],
    savingTitle: "Traffic only when someone watches",
    saving: "A classic always-on channel keeps streaming into the void at four in the morning. StreamCow only keeps the schedule and a small index of the next items. DASH or HLS segments are made when a device tunes in, from the right position. When the last one leaves, the stream stops shortly after. So you can run many channels without a constant load on your connection and Plex server.",
  },
  kodi: {
    title: "Full Kodi support. With its own, optimised PVR plugin.",
    lead: "StreamCow also works in the browser and in IPTV apps, but you get the most out of it with Kodi. The server and the pvr.streamcow plugin are developed together, so Kodi can do things here that you’d otherwise know from a TV or a set-top box. All pictures are real screenshots from Kodi 21; only the channels are made up.",
    overview: {
      title: "Everything that’s inside",
      groups: [
        {
          title: "Rewind and archive",
          items: [
            { to: "rewind", title: "Rewind bar", body: "A timeline below the running picture, even back to before you tuned in." },
            { to: "ad-breaks", title: "Ad detection", body: "Ad breaks in purple, with the time the show continues." },
            { to: "archive", title: "Archive in the guide", body: "See at a glance whether a show is still available." },
            { to: "recording", title: "Record afterwards", body: "Even when the show is already over, from unencrypted sources." },
          ],
        },
        {
          title: "Picture, sound and text",
          items: [
            { to: "subtitles", title: "Subtitles", body: "As a track in the player, coloured by speaker if the source provides it." },
            { to: "audio", title: "Audio tracks", body: "All tracks of the source in the player, with Dolby or stereo as your default." },
            { to: "teletext", title: "Teletext", body: "With page numbers, links and a live clock, while the channel keeps running." },
            { to: "hdcp", title: "Matched to your screen", body: "On Android the plugin measures Widevine and HDCP, and the server picks a source to match." },
          ],
        },
        {
          title: "Sources and formats",
          items: [
            { to: "formats", title: "HLS and DASH", body: "The player for both is built in, for Widevine channels as well." },
            { to: "own-sources", title: "Xtream Codes and M3U", body: "Enter them on the server, watch in Kodi. Archive details come along." },
            { to: "plex", title: "24/7 channels from Plex", body: "A playlist becomes a channel with its own guide." },
            { to: "source", title: "Source in view", body: "The provider and the rewind depth are shown at the top right." },
          ],
        },
        {
          title: "Everyday use",
          items: [
            { to: "channels", title: "Channels, timers, recordings", body: "All in Kodi’s TV section, with groups, favourites and resume." },
            { to: "connection", title: "Quality and connection test", body: "Measure, apply the recommendation, keep watching. From 240p to 8K." },
            { to: "live", title: "Keeps itself running", body: "If a channel freezes, the plugin reopens it, from another source if need be." },
            { to: "pairing", title: "Pairing and updates", body: "A QR code instead of a password. Updates come from your own server, never in the middle of a show." },
          ],
        },
      ],
    },
    languages: {
      title: "Speaks English, German and Spanish",
      body: "The whole plugin, rewind bar included, follows the language you’ve set in Kodi.",
      shots: [
        { img: "r-lang", lang: "en", title: "English", body: "The same rewind bar with Kodi set to English.", alt: "Rewind bar in Kodi with English labels." },
        { img: "r-lang", lang: "de", title: "Deutsch", body: "The same rewind bar with Kodi set to German.", alt: "Rewind bar in Kodi with German labels." },
        { img: "r-lang", lang: "es", title: "Español", body: "The same rewind bar with Kodi set to Spanish.", alt: "Rewind bar in Kodi with Spanish labels." },
      ],
    },
    highlights: {
      rewind: {
        title: "The rewind bar. Back to the good bit.",
        lead: "Press left once and the whole show appears as a timeline below the running picture. You see where you are, where you’re about to jump, where the adverts were and how far back you can go at all.",
        video: {
          name: "rewind",
          alt: "Screen recording from Kodi: the rewind bar opens and shows advert breaks in colour. The target marker moves back into the adverts, stops at their end, then jumps to the start of the previous show and playback continues there.",
          caption: "Open the bar, spot the adverts, pick a target, press OK. Real recording from Kodi."
        },
        keysTitle: "How to use it",
        keys: [
          [
            "◀ ▶",
            "Move the target by 10 seconds. Hold to speed up: 30 seconds, then 1, 2, 5, 10, 30 and 60 minutes."
          ],
          [
            "▲",
            "To the start of the show. Again: the show before."
          ],
          [
            "▼",
            "To the next show."
          ],
          [
            "OK",
            "Jump. If you press nothing, it jumps by itself after a second and a half."
          ],
          [
            "■",
            "Back to live."
          ]
        ],
        points: [
          "Stops at every show boundary, so you don’t skip past the start",
          "Covers the full rewind depth, well beyond the current show",
          "Works with the mouse wheel, too; Back cancels"
        ],
        shots: [
          {
            img: "r-open",
            title: "Pick a target",
            body: "White is playback, yellow the target, red is live, purple is adverts.",
            alt: "Rewind bar with playback time, yellow target marker, step size, purple advert breaks and start of the rewind window."
          },
          {
            img: "r-start",
            title: "▲ Start of the show",
            body: "One press and the target sits on minute one.",
            alt: "Rewind bar with the target marker at the far left, at the start of the show."
          },
          {
            img: "r-prev",
            title: "▲ ▲ The show before",
            body: "Further back without opening the guide.",
            alt: "Rewind bar showing the previous show with its start time."
          }
        ],
        ads: {
          title: "Ad detection: see the break before you land in it.",
          lead: "Purple blocks show when the channel ran adverts. If your target is inside one, the bar tells you when it ends.",
          points: [
            "Hold ►: the target stops at the end of the adverts, right where the show continues",
            "The times come from the channels’ own cue marks, not from guessing at the picture",
            "Display only: StreamCow cuts nothing out and never skips by itself",
            "Works on channels where one of your providers passes on the marks, currently Joyn or xploreTV"
          ],
          shots: [
            { img: "r-ads", title: "In the middle of the adverts", body: "The bar gives the end of the break to the second.", alt: "Rewind bar in Kodi with purple advert breaks; the yellow target marker sits inside one, with “Adverts until” and a time above it." },
            { img: "r-adend", title: "► End of adverts", body: "The target stops here. Press OK and the show goes on.", alt: "Rewind bar in Kodi with the target marker at the right edge of a purple advert break, labelled “End of adverts”." }
          ],
          links: { providers: "Which providers pass on the marks", guide: "More on timeshift and ad breaks in Kodi" }
        },
      },
      archive: {
        title: "The guide knows what is still in the archive.",
        lead: "Scroll back as far as the source goes. StreamCow checks the shows against your providers’ archives and tells you right in the guide what is still possible.",
        legend: [
          { kind: "watch", title: "Green: still watchable", body: "Open it, choose “Play programme”, and it starts from the beginning." },
          { kind: "record", title: "Blue: still recordable", body: "Even after it has ended, if an unencrypted source offers it." },
          { kind: "locked", title: "Red with a padlock: gone", body: "None of your sources offers it any more, and you’re told why." },
        ],
        points: [
          "When the show ends, the next one follows",
          "Also works with ▲ in the rewind bar, without opening the guide",
          "On some channels only the request shows whether a show exists. After that it is marked as well",
        ],
        shots: [
          {
            img: "guide",
            title: "Today’s guide",
            body: "The dots show what is still possible.",
            alt: "Kodi guide with green and blue dots on shows."
          },
          {
            img: "past",
            title: "Two days back",
            body: "Past shows carry their dots, too.",
            alt: "Kodi guide for 23 December, two days before today."
          },
          {
            img: "show",
            title: "Play programme",
            body: "Or right next to it: record.",
            alt: "Show details in Kodi with the play button selected."
          },
          {
            img: "pastplay",
            title: "Playing",
            body: "From the start of the show.",
            alt: "The show from two days ago playing in Kodi."
          },
        ],
      },
      teletext: {
        title: "Teletext. Page 100 lives on.",
        lead: "One button in the player bar opens teletext while the channel keeps running behind it. Just like on a TV set, except that here the pages come from the internet.",
        video: {
          name: "teletext",
          alt: "Screen recording from Kodi: teletext page 100 of a made-up service opens on top of a running channel. Then pages 200 with football results and 101 with news are called up, and finally the TV picture is back.",
          caption: "Open, type page 200, type page 101, back to the picture. Real recording from Kodi; the teletext service is made up."
        },
        keysTitle: "How to get around",
        keys: [
          ["1 0 1", "Three digits and you’re on the page."],
          ["▲ ▼", "Next and previous page."],
          ["◀ ▶", "Subpages, if there are any."],
          ["OK", "Follow the page’s links or enter a page number. That way it works without number keys, too, on a Fire TV for example."],
        ],
        points: [
          "The clock keeps ticking, and changed pages appear by themselves",
          "Colour buttons take you to the page’s links",
          "For channels with a matching online source, switched on once on the server",
        ],
        subs: {
          title: "Subtitles that keep up.",
          lead: "You pick them in the player like any other track. Live, in catch-up and on your Plex channels.",
          points: [
            "Coloured by speaker if the source provides it",
            "Right back after you rewind",
            "Picture and sound don’t wait while subtitles load",
            "If the source has no suitable track, StreamCow takes it from teletext on some channels",
          ],
        },
        still: { img: "teletext", title: "Teletext", body: "The start page with links to every topic.", alt: "Teletext page 100 of a made-up service with a cow head in block graphics." },
        shot: { img: "subs", title: "Subtitles", body: "Switched on in the player, mid-film.", alt: "Film scene with a subtitle in Kodi." },
      },
      audio: {
        title: "Audio tracks: your choice.",
        lead: "If the source sends several tracks, such as the original language or audio description, you’ll find them all in the player.",
        points: [
          "On automatic, Dolby only starts if your system can output it, otherwise stereo",
          "Or set Dolby or stereo in the plugin settings",
          "Works live and in catch-up",
        ],
      },
      formats: {
        title: "HLS, DASH, Xtream Codes. In Kodi, just channels.",
        lead: "You don’t have to care what the source sends. Enter it once on the server, and everything ends up in the same channel list.",
        items: [
          { title: "DASH", body: "The plugin’s default, with Widevine on devices that support it." },
          { title: "HLS", body: "With the same tracks. You can switch to it in the plugin settings." },
          { title: "Xtream Codes", body: "Server, user, password. If the account reports an archive, catch-up works too." },
          { title: "M3U", body: "By link or file, with group filter and catch-up details." },
          { title: "MPEG-TS and RTSP", body: "Single streams become channels, too, with name, logo and group." },
          { title: "And back out again", body: "For other apps, StreamCow itself provides M3U playlists and Xtream access." },
        ],
      },
      test: {
        title: "Stuttering? Test once, keep watching.",
        lead: "The “Quality” button sits in the player bar. It measures the connection to your server, suggests matching values and applies them at the press of a button, right in the middle of a show.",
        steps: [
          {
            title: "Test",
            body: "Latency, jitter, loss and speed, measured to your own server."
          },
          {
            title: "Apply the recommendation",
            body: "Quality, buffer and the unstable-connection setting are adjusted to match."
          },
          {
            title: "Keep watching",
            body: "The channel reopens briefly. Catch-up continues at the same spot."
          }
        ],
        settings: [
          [
            "Quality",
            "Automatic, best, lowest or fixed from 240p to 8K"
          ],
          [
            "Additional buffer",
            "0 to 60 seconds in reserve against short dropouts"
          ],
          [
            "Unstable connection",
            "In a hotel, say: retries more patiently"
          ],
          [
            "Automatic",
            "Steps down a level by itself after repeated buffering"
          ]
        ],
        shots: [
          {
            img: "r-btn",
            title: "Always within reach",
            body: "The button is right there in the player bar.",
            alt: "Kodi player with controls, the quality button highlighted in blue."
          },
          {
            img: "r-result",
            title: "Result with recommendation",
            body: "A connection slowed down on purpose, like in a hotel.",
            alt: "“Quality & connection” window with measurements and a recommendation."
          },
          {
            img: "r-taken",
            title: "Applied",
            body: "The recommended values are filled in.",
            alt: "The same window, picture quality and buffer changed to the recommendation."
          },
          {
            img: "settings",
            title: "Or set it at leisure",
            body: "Applies to all channels on this device.",
            alt: "Settings of the StreamCow add-on in Kodi."
          }
        ]
      },
      corner: {
        title: "Who’s delivering? Look top right.",
        lead: "Below the clock, the player shows two things at a glance: how far you can rewind on this channel, and which provider the picture is coming from right now.",
        labels: [
          "This is how far back you can go",
          "This source is playing right now"
        ],
        points: [
          "The depth is for exactly this channel",
          "When another source takes over, the name follows within a minute",
          "So you also notice when your backup provider has stepped in"
        ],
        shot: {
          img: "r-corner",
          title: "Top right in the player",
          body: "Seven days back, delivered by a custom playlist.",
          alt: "Close-up of the Kodi player: time, end of the show, below it “7d 0h 0m · My playlists”."
        }
      },
      limit: {
        title: "Limit reached? Kodi tells you who’s watching.",
        lead: "If you’ve set a stream limit and it’s used up, you’re not left guessing at a black screen. Within a few seconds, the reason appears at the top right, with the device and channel using the slot.",
        points: [
          "When a slot frees up, the channel starts by itself",
          "The other device keeps playing, nobody gets kicked out",
          "Don’t want to wait? Back cancels",
        ],
        shot: {
          img: "limit",
          title: "One stream allowed, the kitchen has it",
          body: "Meadow Two HD is on there. This is the top right of the screen, enlarged.",
          alt: "Close-up from Kodi, small text on black: limit reached, 1 of 1 stream in use, in use: Kitchen (Meadow Two HD).",
        },
      },
      live: {
        title: "Live keeps running.",
        lead: "The plugin never jumps forwards or backwards by itself; only you do that. If a channel gets stuck, it has a moment to recover and is then reopened, from the next source if need be. Catch-up continues at the same spot.",
      },
    },
    chapters: [
      {
        id: "pairing",
        title: "Pair instead of typing",
        lead: "Kodi shows a code and a QR code. Confirm on your phone or PC, done.",
        points: [
          "Without pairing there are no channels, no guide and no streams",
          "Every device can be renamed and blocked on its own",
          "Updates come through your server’s Kodi repository"
        ],
        shots: [
          {
            img: "pair",
            title: "Code on the TV",
            body: "No password typed with a remote.",
            alt: "Kodi shows a pairing code and a QR code."
          },
          {
            img: "devices",
            title: "Devices in the browser",
            body: "This is where you grant and revoke access.",
            alt: "“My devices” page with the paired device."
          }
        ]
      },
      {
        id: "channels",
        title: "Channels, timers and recordings where Kodi expects them",
        lead: "The plugin fills Kodi’s own TV section. Numbers, logos, favourites and groups arrive sorted from the server.",
        points: [
          "Schedule recordings straight from the guide",
          "Resume a recording where you left off",
          "New channels from the server show up while Kodi is running, no restart needed",
        ],
        shots: [
          {
            img: "channels",
            title: "Channel list",
            body: "With current show, picture and progress.",
            alt: "Kodi channel list with nine channels and details of the current show."
          },
          {
            img: "recordings",
            title: "Finished recordings",
            body: "Three shows that had already aired when recorded.",
            alt: "Recordings list in Kodi with three shows from the past days."
          },
        ],
      },
    ],
    note: "Dots, rewind depth and extra buttons appear in Kodi’s default skin, Estuary. Which HDCP the screen supports can only be measured directly on Android; elsewhere StreamCow learns it when a channel gets stuck."
  },
  web: {
    title: "No Kodi at hand? Open the browser.",
    lead: "Your viewers get a site of their own, separate from the admin area. They sign in, pick a channel and watch. No app, no add-on.",
    main: { img: "w-player", title: "Channels left, picture right", body: "Search by name, number or show. The bar under each channel shows how far the show has got.", alt: "Web player in the browser: channel list with made-up channels, next to it the running picture with timeline and controls." },
    player: [
      { img: "w-back", title: "Rewind along the timeline", body: "Hover to see which show was on, click to start it from the beginning.", alt: "Web player in catch-up: on the timeline, a preview shows picture, title and time of an earlier show." },
      { img: "w-panel", title: "The channel’s guide, right there", body: "Pick a show that has already aired and it plays.", alt: "Web player with the guide open; earlier shows are marked Replay." },
    ],
    points: [
      { title: "Everything on one bar", body: "Pause, 10 seconds back, back to live, next channel, volume, picture in picture and full screen." },
      { title: "Teletext and subtitles, too", body: "For channels that have them. Teletext opens on top of the picture, with page number and colour keys." },
      { title: "Your own space", body: "See your package, what is playing right now and your own recordings. Whatever is running can be stopped from here." },
      { title: "Access for other apps", body: "If the package allows it, viewers create their own access for VLC and IPTV apps." },
    ],
    phoneTitle: "Fits in your pocket",
    phoneLead: "On the phone, the menu moves to the bottom and the channel list slides in from the side.",
    phone: [
      { img: "m-login", title: "Sign in", body: "Name and password, that’s all.", alt: "Sign-in page of the viewers’ site on a phone, with user name and password." },
      { img: "m-rail", title: "Channel list", body: "One tap switches.", alt: "Channel list of the web player on a phone." },
      { img: "m-player", title: "Player", body: "With timeline and all the buttons.", alt: "Web player on a phone with the picture running, timeline and controls." },
      { img: "m-guide", title: "Now and next", body: "Straight to the channel.", alt: "Guide on a phone with current and next shows and a watch button." },
    ],
    moreTitle: "And everything around it",
    more: [
      { img: "w-guide", title: "Guide for all channels", body: "Now and next, or the whole day as a grid.", alt: "Guide page with current and next shows on nine made-up channels." },
      { img: "w-devices", title: "Link your TV yourself", body: "Enter the code from the screen, done. Rename or remove devices here.", alt: "Devices page with a field for the code and two linked devices." },
      { img: "w-downloads", title: "Get the Kodi plugin", body: "The address for Kodi, with step-by-step instructions.", alt: "Downloads page with the example address of the Kodi repository and four installation steps." },
    ],
    note: "Which areas a viewer sees depends on the package you assign. The site is available in English and German. Encrypted channels need a browser with Widevine.",
  },
  pool: {
    title: "Source gone? The picture stays.",
    lead: "If you have a channel more than once, StreamCow makes it a single one with several sources. If the first is offline or already in use, the next takes over and you still get to watch.",
    imageAlt: "Inside a barn, several streams of light flow into a small cow-patterned server and leave it as a single green ribbon.",
    relayTitle: "Example of a switch",
    relay: [
      {
        name: "Source 1",
        text: "offline",
        state: "off"
      },
      {
        name: "Source 2",
        text: "in use, all streams taken",
        state: "busy"
      },
      {
        name: "Source 3",
        text: "free, delivers the picture",
        state: "on"
      },
      {
        name: "Source 4",
        text: "waiting in reserve",
        state: "wait"
      }
    ],
    points: [
      {
        title: "When tuning in",
        body: "If the first source is slow to answer, the next one is already tried in parallel."
      },
      {
        title: "Mid-film",
        body: "If a source fails, the player carries on from the next one. A brief stutter is possible."
      },
      {
        title: "When everything is in use",
        body: "StreamCow knows the streams allowed per login and moves on to the next login or source."
      },
      {
        title: "When rewinding",
        body: "If the first source doesn’t reach back far enough, one with more depth steps in."
      }
    ],
    hdcp: {
      title: "RTL stays black? StreamCow takes another source.",
      lead: "With some providers, such as Yallo, RTL, RTLZWEI, VOX, NITRO, Super RTL and n-tv require at least HDCP 2.0, a copy protection on the HDMI cable between box and TV. If the TV, or an AV receiver in between, only supports HDCP 1.x, the screen stays black. StreamCow detects this and switches, if you also have the channel through another provider.",
      stepsTitle: "How the switch works",
      steps: [
        { name: "Source 1 requires HDCP 2.0", text: "StreamCow knows this from the provider’s license.", state: "off" },
        { name: "Your TV only does 1.x", text: "On Android, the plugin reports what is connected.", state: "busy" },
        { name: "Source 2 delivers the picture", text: "The channel starts straight away through the other provider.", state: "on" },
      ],
      points: [
        "If a device reports nothing, StreamCow notices the standstill after a few seconds, switches and remembers it for that device",
        "Other devices stay on the first source",
        "If every source you have requires HDCP 2.0, the channel won’t play on this TV",
      ],
      honest: "StreamCow does not bypass HDCP. It only picks, from your own providers, a source that suits your TV.",
      link: "See for yourself: “Test Widevine & HDCP” in the plugin settings",
    },
    shots: [
      {
        img: "pool",
        title: "One channel, three sources",
        body: "Drag to reorder; every source shows quality and rewind depth.",
        alt: "Channel list in the browser with one channel opened, showing three prioritised sources."
      },
      {
        img: "prio",
        title: "Order for everything",
        body: "Top is first choice. StreamCow can also sort by measured quality.",
        alt: "Priorities page with the order of providers."
      }
    ]
  },
  recording: {
    title: "Record it, even after it has aired.",
    lead: "For unencrypted sources, StreamCow fetches a show from catch-up and saves it like any other recording.",
    caption: "What can be recorded",
    cols: [
      "Unencrypted source",
      "Widevine only"
    ],
    rows: [
      [
        "Upcoming show",
        [
          "yes",
          "Schedule from Kodi or the browser"
        ],
        [
          "no",
          "Watch yes, record no"
        ]
      ],
      [
        "Running show",
        [
          "yes",
          "The missed beginning is added from catch-up"
        ],
        [
          "no",
          "Watch and rewind"
        ]
      ],
      [
        "Already aired",
        [
          "yes",
          "From Kodi’s guide, up to 3 days back, as far as the source reaches"
        ],
        [
          "no",
          "Watch for as long as the source offers it"
        ]
      ],
      [
        "Whole series",
        [
          "yes",
          "Rule by title, channel and weekday in the browser"
        ],
        [
          "no",
          "No recording"
        ]
      ]
    ],
    shots: [
      {
        img: "recordings",
        title: "Finished recordings",
        body: "Three shows that had already aired when recorded.",
        alt: "Recordings list in Kodi with three shows from the past days."
      },
      {
        img: "timers",
        title: "Scheduled recordings",
        body: "Set straight from the guide.",
        alt: "Timer list in Kodi with three scheduled recordings."
      },
      {
        img: "autorec",
        title: "Series rules",
        body: "In the browser, with padding before and after.",
        alt: "Series rules in the browser with one rule for a crime series."
      }
    ],
    note: "Whether you may record a show depends on the law and your provider’s terms."
  },
  network: {
    title: "Every provider takes its own route.",
    lead: "Four kinds of requests, four decisions. Set them per provider and override them for any single login.",
    routes: [
      {
        title: "Sign-in",
        body: "Login and session with the provider",
        via: "e.g. Frankfurt proxy"
      },
      {
        title: "Playlist, manifest",
        body: "The description of the stream, a few kilobytes",
        via: "e.g. Frankfurt proxy"
      },
      {
        title: "Video segments",
        body: "The actual traffic",
        via: "e.g. direct, saves proxy traffic"
      },
      {
        title: "License",
        body: "The player’s Widevine request",
        via: "e.g. Vienna proxy"
      }
    ],
    shots: [
      {
        img: "proxy",
        title: "Proxy per request type",
        body: "HTTP or SOCKS5, with a test of address and response time.",
        alt: "Proxy dialog with separate choices for sign-in, manifest, video and license."
      },
      {
        img: "dns",
        title: "DNS per login",
        body: "SmartDNS instead of a proxy, with a separate server per login.",
        alt: "DNS page with one DNS set of two servers and the rules for it."
      }
    ],
    points: [
      {
        title: "SmartDNS",
        body: "As an IP address, over TCP or encrypted via DoH."
      },
      {
        title: "Default and exception",
        body: "One server for all, a different one for the login that needs it."
      },
      {
        title: "Test button",
        body: "Shows at once which address the DNS service returns."
      },
      {
        title: "Devices stay untouched",
        body: "It only applies between server and provider. Nothing to change on the TV."
      }
    ]
  },
  features: {
    title: "And behind the scenes? A tidy barn.",
    lead: "Set it up once, then let it graze.",
    groups: [
      {
        title: "Tidying",
        lead: "Hundreds of channels, no mess.",
        items: [
          { title: "Automatic matching", body: "Identical channels find each other. If one disappears and returns, it goes back to its old place." },
          { title: "Your AI assistant lends a hand", body: "Through the built-in MCP server it manages channels, guide, Plex, proxies and viewers. StreamCow needs no API key for that." },
          { title: "Fixed numbers", body: "Say 1 to 199 by hand, 24/7 channels from 200 in alphabetical order. New channels are sorted in." },
          { title: "Daily refresh", body: "Channel lists update at the time you choose, or at the push of a button." },
          { title: "Programme guide", body: "Data from providers, XMLTV and the bundled easyEPG." },
          { title: "Tailored channel lists", body: "Separate lists per device as M3U or Xtream login, in DASH or HLS." },
        ],
      },
      {
        title: "Running",
        lead: "For whoever looks after the server.",
        items: [
          { title: "Pair devices with a code", body: "Without pairing there are no channels, no guide and no streams. Access can be revoked at any time." },
          { title: "HTTPS only", body: "Self-signed, your own certificate or Let’s Encrypt, including DNS validation and wildcards." },
          { title: "Network route per provider", body: "Direct, through a proxy or via SmartDNS, with a test button." },
          { title: "Telerising on board", body: "Runs as part of the stack. Every provider set up there becomes its own source." },
          { title: "Statistics", body: "Watch time and traffic by channel, device and provider, also as CSV." },
          { title: "Docker Compose", body: "Database, server and HTTPS front start with one command." },
        ],
      },
    ],
    shots: [
    {
      img: "now",
      title: "Now",
      body: "What’s on, who’s watching, how the sources are doing.",
      alt: "Start page of the interface with tiles for all running channels."
    },
    {
      img: "webguide",
      title: "Guide in the browser",
      body: "Search, zoom, watch, record.",
      alt: "Guide grid in the browser."
    }
  ],
  },
  compare: {
    title: "Tvheadend and StreamCow, side by side.",
    lead: "Tvheadend is brilliant when your TV comes from the roof or a wall socket. StreamCow is a project of its own for everything that comes from the internet. Here is all it can do, and what it can’t.",
    tones: {
      yes: "Yes",
      part: "Partly",
      no: "No"
    },
    groups: [
      {
        title: "Sources",
        rows: [
          [
            "Antenna, cable, satellite",
            [
              "yes",
              "Its core strength, with tuners and TV cards"
            ],
            [
              "no",
              "No tuners"
            ]
          ],
          [
            "Sign-in to streaming providers",
            [
              "no",
              "Not built in"
            ],
            [
              "yes",
              "Joyn, ORF ON, waipu.tv, Zattoo and more"
            ]
          ],
          [
            "M3U playlists",
            [
              "yes",
              "As an IPTV network"
            ],
            [
              "yes",
              "By link or file, with group filter and refresh interval"
            ]
          ],
          [
            "Xtream Codes",
            [
              "part",
              "Through their M3U address"
            ],
            [
              "yes",
              "Directly, multiple lines too"
            ]
          ],
          [
            "Single streams",
            [
              "yes",
              "By hand as a mux"
            ],
            [
              "yes",
              "HLS, DASH, MPEG-TS, RTSP"
            ]
          ],
          ["DASH and HLS as a source", ["part", "HLS yes, DASH only through a helper program"], ["yes", "Both directly"]],
          [
            "Telerising",
            [
              "part",
              "External, through M3U"
            ],
            [
              "yes",
              "Ships in the stack, every provider becomes a source"
            ]
          ],
          [
            "Your own channels from Plex",
            [
              "no",
              "Not built in"
            ],
            [
              "yes",
              "From every video playlist, with a guide"
            ]
          ],
          [
            "Widevine channels",
            [
              "no",
              "Not intended"
            ],
            [
              "yes",
              "License is relayed, the player decrypts"
            ]
          ]
        ]
      },
      {
        title: "Rewind and recording",
        rows: [
          [
            "Pause and timeshift",
            [
              "yes",
              "From tuning in, buffered on the server"
            ],
            [
              "yes",
              "Even before you tuned in, from the source’s window"
            ]
          ],
          ["Timeline for rewinding in Kodi", ["part", "Kodi’s own, from when you tune in"], ["yes", "Its own rewind bar with show boundaries and ad breaks"]],
          [
            "Showing ad breaks",
            [
              "part",
              "In recordings, with Comskip as an add-on"
            ],
            [
              "part",
              "Live and in catch-up in Kodi, where the channel signals them"
            ]
          ],
          [
            "Start a past show from the guide",
            [
              "no",
              "Only what was recorded"
            ],
            [
              "yes",
              "Hours to days back, depending on the source"
            ]
          ],
          [
            "Record upcoming shows",
            [
              "yes",
              "Yes"
            ],
            [
              "yes",
              "Unencrypted sources, from Kodi and browser"
            ]
          ],
          [
            "Record shows that already aired",
            [
              "no",
              "Not intended"
            ],
            [
              "yes",
              "Unencrypted sources, in Kodi, up to 3 days back"
            ]
          ],
          [
            "Record a running show from its start",
            [
              "no",
              "From the moment you press record"
            ],
            [
              "yes",
              "Fetches the beginning from catch-up"
            ]
          ],
          [
            "Series rules",
            [
              "yes",
              "Very sophisticated"
            ],
            [
              "yes",
              "Title, full text, channel, weekdays, count; in the browser"
            ]
          ],
          [
            "Clean up old recordings",
            [
              "yes",
              "Yes"
            ],
            [
              "yes",
              "After 30 days, adjustable, or never"
            ]
          ],
          [
            "File format",
            [
              "yes",
              "TS, MKV"
            ],
            [
              "yes",
              "TS, MKV or MP4, no re-encoding"
            ]
          ]
        ]
      },
      {
        title: "Channel list and failover",
        rows: [
          [
            "Several sources per channel",
            [
              "yes",
              "Several services with priority"
            ],
            [
              "yes",
              "A pool, identical channels are matched for you"
            ]
          ],
          [
            "Source in use",
            [
              "yes",
              "Next free tuner"
            ],
            [
              "yes",
              "Next login, then next source"
            ]
          ],
          [
            "Source goes down",
            [
              "yes",
              "Tries the next service"
            ],
            [
              "yes",
              "When tuning in and during playback"
            ]
          ],
          [
            "Sort sources by quality",
            [
              "part",
              "Priority by hand"
            ],
            [
              "yes",
              "By resolution, frame rate, bitrate, audio and depth"
            ]
          ],
          [
            "Fixed numbers and favourites",
            [
              "yes",
              "Numbers and tags"
            ],
            [
              "yes",
              "Numbers, favourites, 24/7 range"
            ]
          ],
          [
            "Vanished channels",
            [
              "part",
              "Remain as a service"
            ],
            [
              "yes",
              "Keep their place and come back by themselves"
            ]
          ],
          ["Managing with an AI assistant", ["no", "Nothing built in"], ["yes", "MCP server built in, for Claude Code, Codex, Cursor and others"]]
        ]
      },
      {
        title: "Guide, teletext, subtitles",
        rows: [
          [
            "Programme guide",
            [
              "yes",
              "From the broadcast signal and XMLTV"
            ],
            [
              "yes",
              "From providers, XMLTV and easyEPG, order per channel"
            ]
          ],
          [
            "Past days in the guide",
            [
              "part",
              "Shown by the player, not playable"
            ],
            [
              "yes",
              "With dots: still watchable, still recordable"
            ]
          ],
          [
            "Teletext",
            [
              "yes",
              "From the broadcast signal"
            ],
            [
              "yes",
              "From online sources, in Kodi and the browser"
            ]
          ],
          ["Audio tracks", ["yes", "All from the broadcast signal"], ["yes", "All from the source, Dolby or stereo as default"]],
          [
            "Subtitles",
            [
              "yes",
              "DVB and teletext"
            ],
            [
              "yes",
              "Tracks from the source, some from teletext"
            ]
          ]
        ]
      },
      {
        title: "Network route per provider",
        rows: [
          [
            "Proxy for sign-in",
            [
              "no",
              "No setting"
            ],
            [
              "yes",
              "Per provider and per login"
            ]
          ],
          [
            "Proxy for playlist and manifest",
            [
              "no",
              "No setting"
            ],
            [
              "yes",
              "Separate choice"
            ]
          ],
          [
            "Proxy for video segments",
            [
              "no",
              "No setting"
            ],
            [
              "yes",
              "Separate choice, or direct"
            ]
          ],
          [
            "Proxy for licenses",
            [
              "no",
              "Not applicable"
            ],
            [
              "yes",
              "Separate choice"
            ]
          ],
          [
            "SmartDNS",
            [
              "no",
              "System-wide only"
            ],
            [
              "yes",
              "Per login, via IP, TCP or DoH, with a test"
            ]
          ]
        ]
      },
      {
        title: "Devices and playback",
        rows: [
          [
            "Kodi",
            [
              "yes",
              "pvr.hts"
            ],
            [
              "yes",
              "Its own add-on, pvr.streamcow, with a built-in player"
            ]
          ],
          [
            "Kodi plugin languages",
            [
              "yes",
              "Many, translated by the Kodi community"
            ],
            [
              "yes",
              "English, German and Spanish, in the rewind bar too"
            ]
          ],
          ["Devices for the Kodi plugin", ["yes", "Wherever Kodi offers the add-on"], ["part", usedOn("en")]],
          [
            "Connect a device",
            [
              "part",
              "Address, user, password"
            ],
            [
              "yes",
              "Confirm a code or QR code"
            ]
          ],
          [
            "Path to the device",
            [
              "yes",
              "HTSP and HTTP"
            ],
            [
              "yes",
              "DASH and HLS over HTTPS"
            ]
          ],
          [
            "Choose quality",
            [
              "part",
              "Through streaming profiles"
            ],
            [
              "yes",
              "Automatic, 240p to 8K, for HLS and DASH"
            ]
          ],
          [
            "Connection test in the player",
            [
              "no",
              "No"
            ],
            [
              "yes",
              "Latency, jitter, loss, speed and a recommendation"
            ]
          ],
          ["Radio channels in Kodi", ["yes", "Yes"], ["no", "TV only"]],
          [
            "Web player",
            [
              "part",
              "Basic, depends on browser and profile"
            ],
            [
              "yes",
              "Rewind, teletext, Widevine, Dolby audio"
            ]
          ],
          [
            "Other apps",
            [
              "yes",
              "HTSP, M3U, XMLTV"
            ],
            [
              "yes",
              "M3U, XMLTV and an Xtream login"
            ]
          ],
          [
            "Live transcoding",
            [
              "yes",
              "Yes, with profiles"
            ],
            [
              "part",
              "TV channels as they are, only Plex when needed"
            ]
          ]
        ]
      },
      {
        title: "Operation",
        rows: [
          [
            "Users and permissions",
            [
              "yes",
              "Fine-grained"
            ],
            [
              "yes",
              "Four roles, channels per user, device limit"
            ]
          ],
          [
            "Revoke access",
            [
              "part",
              "Block the user"
            ],
            [
              "yes",
              "Per device, at once"
            ]
          ],
          [
            "Active playback",
            [
              "yes",
              "View and disconnect"
            ],
            [
              "yes",
              "View and stop"
            ]
          ],
          [
            "Statistics",
            [
              "part",
              "Current state"
            ],
            [
              "yes",
              "Time and traffic by channel, device, provider, as CSV"
            ]
          ],
          [
            "HTTPS",
            [
              "part",
              "Usually through a reverse proxy"
            ],
            [
              "yes",
              "Built in, with Let’s Encrypt too"
            ]
          ],
          [
            "Installation",
            [
              "yes",
              "Packages for many systems"
            ],
            [
              "yes",
              "Docker Compose"
            ]
          ],
          [
            "Available today",
            [
              "yes",
              "Yes, open source"
            ],
            released ? ["yes", "Yes, open source"] : ["no", "Not released yet"]
          ]
        ]
      }
    ],
    pickOther: "Got a tuner? Stay with Tvheadend.",
    pickUs: "Got streaming subscriptions? Welcome to the pasture.",
    note: "As of January 2027, looking at Tvheadend without extra tools. Something misrepresented? We’ll correct it."
  },
  how: {
    title: "How the license request works.",
    lead: "Many providers protect channels with Widevine. StreamCow is only the messenger: decryption happens on your device.",
    lanes: [
      "Your device",
      "StreamCow",
      "Provider"
    ],
    steps: [
      {
        from: 1,
        to: 2,
        title: "Open the channel",
        body: "Kodi or the browser asks for the stream."
      },
      {
        from: 2,
        to: 3,
        title: "Fetch the stream",
        body: "With your account and this provider’s network route."
      },
      {
        from: 2,
        to: 1,
        title: "Pass it on, encrypted",
        body: "The video segments stay unchanged."
      },
      {
        from: 1,
        to: 2,
        title: "Request a license",
        body: "The device’s Widevine module creates the request."
      },
      {
        from: 2,
        to: 3,
        title: "Relay the request",
        body: "Through a separate license proxy if you like."
      },
      {
        from: 3,
        to: 2,
        title: "Grant the license",
        body: "The provider checks your subscription and answers."
      },
      {
        from: 2,
        to: 1,
        title: "Relay the answer",
        body: "StreamCow does not store it."
      },
      {
        from: 1,
        to: 1,
        title: "Decrypt and show",
        body: "Inside the Widevine module, only on your device."
      }
    ],
    facts: [
      "No content keys on the server",
      "No stored licenses",
      "Devices without Widevine only see channels they can play"
    ],
    note: "You need your own active subscriptions. Check your provider’s terms for how you may use your account."
  },
  devices: {
    title: "Watch where you like.",
    lead: "Pair a device once, and channels, guide and recordings are there.",
    items: [
      { title: "Kodi", body: "Its own add-on for TV boxes, sticks and PCs. Updates come from your server.", badge: "Widevine channels too", tone: "yes" },
      { title: "Browser", body: "Viewers get their own site with a web player, with rewind, teletext and Dolby audio. For protected channels use Chrome or Edge, for example.", badge: "Widevine channels too", tone: "yes" },
      { title: "VLC and IPTV apps", body: "Through M3U or an Xtream login, for TiviMate or IPTV Smarters, say.", badge: "Unencrypted channels only", tone: "partial" },
    ],
    imageAlt: "A cow lies on the sofa with a blanket and popcorn. TV, laptop and phone show the same picture.",
    platforms: {
      title: "Will it run on my device?",
      lead: "This is where the Kodi plugin stands today. You need Kodi 21 or Kodi 22. Kodi 22 is still a pre-release; so far the plugin has been tried there on a Linux PC.",
      used: { title: "In use", body: "The plugin already runs here." },
      likely: { title: "Should run", body: "The package exists, but hasn’t been tried on devices like these yet." },
      never: "It won’t work on Xbox, iPhone, iPad or Apple TV: Kodi doesn’t allow plugins like this to be added there.",
      note: "Encrypted channels need Widevine: Android has it on board; on Linux and Windows the Widevine module has to be set up in Kodi. Unencrypted channels play without it. Device names belong to their owners and only say where the plugin runs.",
    },
  },
  docs: {
    button: "Read the docs",
    title: "Step by step, with pictures",
    body: "The documentation takes you from installation to your first channel and then explains every page of the interface.",
  },
  install: {
    title: released
      ? "On air in three steps."
      : "This is how simple setup will be.",
    lead: "There are five ways: one command on a Linux machine, a ready-made VM, a ready-made container for Proxmox, a Linux that installs itself together with StreamCow, or a Compose file with your details. All are available for Intel/AMD and ARM, 64-bit.",
    status: released
      ? "Telerising, easyEPG, database and HTTPS are always included."
      : "You can already look around and fill in everything here. Installing and downloading will work once it is released.",
    serverTitle: "Server",
    server: [
      { title: "Download the ISO", body: "The ISO already includes Fedora CoreOS and StreamCow and is about 1.6 GB. It also works as it is, with an address from your router (DHCP), Berlin time and no SSH access. If that suits you, skip the next two steps.", slot: "original", way: "vm" },
      { title: "Enter your details", body: "The defaults suit most people. Only change what is different for you.", slot: "form" },
      { title: "Paste it on the server", body: "Downloads StreamCow and starts it together with Telerising and easyEPG. This takes a few minutes. If Docker or Podman is missing, the command installs it too: on Ubuntu 22.04 or later, Debian 12 or later, and RHEL, AlmaLinux and Rocky Linux 9 and 10. If you are root already, leave out sudo.", slot: "command", guide: "install", way: "linux" },
      { title: "Sign in", body: "At the end, the terminal shows the address and the password for the user admin. It is shown only once. The warning about the self-signed certificate is normal the first time.", way: "linux" },
      { title: "Update later", body: "Run the same command again. Data, accounts and settings stay, and new versions of Telerising and easyEPG come along.", way: "linux" },
      { title: "Back up and restore", body: "The first command writes database, settings, keys and certificates into one file, and recordings too with --with-recordings. Copy it to another device. The second command brings it back, also on a new machine without StreamCow.", code: backupLines, way: "linux" },
      { title: "Write your details into the ISO", body: "Choose the ISO you downloaded. Your browser adds your details and saves it as a new file. Nothing is transmitted.", slot: "iso", way: "vm" },
      { title: "Start the VM", body: "Insert the ISO and turn it on. The VM installs itself to its disk and starts StreamCow. Everything it needs is on the ISO, no internet access required. The ISO can stay inserted. The disk is erased; if it already contains data, the VM asks first.", guide: "proxmox", way: "vm" },
      { title: "Sign in", body: "The VM’s screen shows the address and the password for the user admin. It is created there and is not part of the ISO.", way: "vm" },
      { title: "Updates happen on their own", body: "Once the VM has internet access, it fetches the latest versions of StreamCow and Fedora CoreOS right after setup. After that it checks every night. It restarts for an update, and waits if a recording is running.", way: "vm" },
      { title: "Back up and restore", body: "In Proxmox you back up the whole VM under “Backup” and restore it there as well. Without Proxmox, use SSH: the first command writes everything important into one file, the second brings it back, also in a new VM.", code: vmBackupLines, way: "vm" },
      { title: "Paste it into the Proxmox shell", body: "In Proxmox click your host on the left, open “Shell” and paste the command. It downloads the template (about 1 GB), creates the container with your details and starts it.", slot: "proxmox", guide: "proxmox", way: "lxc" },
      { title: "Sign in", body: "After a few minutes the shell shows the address and the password for the user admin. The console of the container shows both as well.", way: "lxc" },
      { title: "Updates happen on their own", body: "The container runs Fedora CoreOS. Once it has internet access, it fetches the latest versions of StreamCow and CoreOS right after setup, then checks every night. It restarts for an update, never during a recording. If a new version does not run, it goes back to the previous one.", way: "lxc" },
      { title: "Back up and restore", body: "In Proxmox select the container, then “Backup” and “Backup now”. The backup contains everything, including recordings. To restore it, shut the container down and click “Restore” in the same place.", way: "lxc" },
      { title: "Prefer not to use the shell?", body: "Load the template in Proxmox under CT Templates with “Download from URL”, then click “Create CT”. A 32 GB disk, 2 cores and 4096 MB of memory are a good choice; leave “Unprivileged container” and “Nesting” ticked. You choose name and network there. Ports and certificate then have their defaults. You can request a Let's Encrypt certificate later in the admin area.", slot: "template", way: "lxc" },
      { title: "The file for the installation", body: "It holds every answer the installer would otherwise ask you for, and sets up StreamCow on the first start. Save it as a small ISO. For a rented server, copy the text into your host’s “User data” or “Cloud-init” field instead.", slot: "setup", way: "auto" },
      { title: "Start Linux", body: "Download the regular installation ISO of your distribution; for RHEL, AlmaLinux and Rocky Linux take the “minimal” or “DVD” one. Insert both ISOs into two drives of the VM and boot from the large one. Ubuntu asks once whether to go ahead, type yes. Other messages sometimes push the question away, press Enter to see it again. The others ask nothing. The disk is erased.", guide: "unattended", way: "auto" },
      { title: "Sign in", body: "After the restart the machine downloads StreamCow, which takes a few minutes. The address and the password for the user admin then appear on the screen and in this file:", code: "sudo cat /root/streamcow-install.log", way: "auto" },
      { title: "Back up and restore", body: "The first command writes database, settings, keys and certificates into one file, and recordings too with --with-recordings. Copy it to another device. The second command brings it back, also on a new machine without StreamCow.", code: backupLines, way: "auto" },
      { title: "Compose file", body: "It is filled in and ready. Copy it, or save it as compose.yaml.", slot: "compose", way: "compose" },
      { title: "File with the keys", body: "Your browser has just created them at random, and they are not stored anywhere. Keep them safe: without them, the database and your logins cannot be read.", slot: "env", way: "compose" },
      { title: "Start the containers", body: "The commands create the folders and open the files in the nano editor. Paste the copied text, save with Ctrl+O and Enter, and close with Ctrl+X. Docker or Podman with Compose must already be installed. In Portainer or Dockge, paste the Compose file as a new stack. For that, choose “Directly in the Compose file” above and only create the folders with the commands.", slot: "start", guide: "compose", way: "compose" },
      { title: "Sign in", body: "After a minute or two, open https://<server>:8443, or your own port for the admin area. There you create the first user. Do it right away, because until then anyone on the network can. The warning about the self-signed certificate is normal.", way: "compose" },
      { title: "Update", body: "Fetches the latest images and restarts the containers. Your data stays.", slot: "update", way: "compose" },
      { title: "Back up", body: "Afterwards everything except the recordings is in the folder backup next to the Compose file. Copy it to another device and keep it protected, because it contains your keys.", slot: "backup", way: "compose" },
      { title: "Restore", body: "On the same or a new machine: put the folder backup into the folder of the Compose file and run the commands. They replace existing StreamCow data. If the machine has a new address, enter it afterwards under Settings > Access.", slot: "restore", way: "compose" },
    ],
    builder: {
      soon: "StreamCow has not been released yet.",
      locked: "Available once released",
      guides: { proxmox: "Guide for Proxmox with pictures", compose: "Detailed guide for Docker Compose", unattended: "Detailed guide for the unattended installation", install: "All options and supported systems" },
      ways: {
        label: "How do you want to run StreamCow?",
        linux: {
          title: "On your existing Linux",
          body: "One command, with Docker or Podman",
        },
        vm: {
          title: "As a ready-made VM",
          body: "ISO for x86 and ARM, sets itself up",
        },
        lxc: {
          title: "As a Proxmox container",
          body: "One command in the Proxmox shell, with your details",
        },
        auto: {
          title: "Linux that installs itself",
          body: "Unattended: Ubuntu, Debian, RHEL and relatives",
        },
        compose: {
          title: "As a Compose file",
          body: "Filled in and ready, also for Portainer",
        },
      },
      template: { x86: "Intel/AMD", arm: "ARM" },
      lxc: {
        needs: "The container gets 2 cores and 4 GB of memory. You can change both in Proxmox at any time.",
        disk: "Disk in GB, more for recordings",
        keys: "SSH keys for the user root",
        noKey: "Without a key there is no SSH access. You can still get into the container with pct enter on the Proxmox host.",
      },
      engine: "Container engine",
      engines: { docker: "Docker", podman: "Podman" },
      providers: "Set up right away, no account needed",
      providersHint: "After the first start StreamCow adds these providers, loads their channels and fills the guide. Some content only plays in the provider’s country.",
      setup: {
        needs: "The machine needs 2 cores, 4 GB RAM and a disk of at least 20 GB, more for recordings. All disks in it are erased.",
        system: "System",
        systems: {
          ubuntu: "Ubuntu Server (22.04, 24.04, 26.04)",
          rhel: "RHEL, AlmaLinux, Rocky Linux (9, 10)",
          cloud: "Rented server or cloud image (also Debian)",
        },
        keyboard: "Keyboard",
        keyboards: { us: "English (US)", gb: "English (UK)", de: "German", at: "German (Austria)", ch: "German (Switzerland)", es: "Spanish" },
        user: "User name",
        password: "Password",
        passwordHint: "Leave empty if you only use the SSH key.",
        keys: "SSH keys for this user",
        noKey: "Without a key you sign in over SSH with the password.",
        download: "Save the small ISO",
        about: "A password is readable in the file. Change it after your first login with the command passwd.",
      },
      compose: {
        needs: "Everything is filled in. Only the address of your server is missing.",
        hostHint: "Domain or IP address, as you enter it in the browser.",
        dir: "Folder for the Compose file",
        storage: "Data",
        volumes: "In volumes managed by Docker or Podman",
        folder: "In a folder of your own",
        data: "Folder for the data",
        recordings: "Separate folder for recordings (optional)",
        recordingsHint: "For example on a large disk. Leave empty to keep them with the other data.",
        secrets: "Keys",
        file: "In a file of their own",
        inline: "Directly in the Compose file",
        envFile: "File with the keys (env)",
        renew: "Create new keys",
        download: "Save as a file",
      },
      host: "Server address",
      hostHint: "Domain or IP address. Leave empty to detect the IP address.",
      tls: "Certificate",
      selfsigned: "Self-signed (home network)",
      letsencrypt: "Let's Encrypt (your own domain)",
      letsencryptHint: "The domain must point to your connection, and your router must forward port 443 from the internet to the server.",
      email: "Email for Let's Encrypt (optional)",
      ports: "Ports",
      port: {
        port: "Devices and streams",
        "admin-port": "Admin area",
        "telerising-port": "Telerising",
        "easyepg-port": "easyEPG",
      },
      problems: {
        host: "Only the name or IPv4 address, without https:// and without a port.",
        domain: "Let's Encrypt needs a domain, not an IP address.",
        email: "This email address is not valid.",
        port: "A port is a number from 1 to 65535.",
        twice: "This port is used twice.",
        reserved: "StreamCow needs this port internally.",
        disk: "The disk needs at least 20 GB.",
        needHost: "Please enter the address of your server. Until then you see an example here.",
        path: "Please enter a full path to a folder of its own, for example /opt/streamcow. Letters, digits, dots, hyphens and underscores are allowed.",
        user: "The user name starts with a lowercase letter and may contain lowercase letters, digits, hyphens and underscores. Names such as root or admin are not possible.",
        password: "The password needs 8 to 64 characters, without spaces, accented letters, quotation marks or \\.",
        access: "Please enter a password or an SSH key, otherwise you cannot get into the machine.",
      },
      local: "What you enter stays in your browser.",
      source: "View the script",
      docs: "Source code and guide on GitHub",
      vm: {
        needs: "The VM needs 2 cores, 4 GB RAM and exactly one empty disk of at least 20 GB, more for recordings.",
        x86: "Intel/AMD (x86, 64-bit)",
        arm: "ARM (64-bit, with UEFI)",
        hostname: "Host name",
        network: "Network",
        dhcp: "Automatic (DHCP)",
        fixed: "Fixed IP address",
        address: "IP address with prefix",
        gateway: "Gateway",
        dns: "DNS servers",
        dnsHint: "Separate several with commas. With DHCP, leave empty to use the router’s.",
        ntp: "Time servers (NTP)",
        ntpHint: "Leave empty to use Fedora’s default.",
        timezone: "Time zone",
        hour: "Updates at night",
        hourHint: "The server may restart during these two hours, and also right after setup.",
        keys: "SSH keys for the user core",
        keysHint: "Public keys only, one per line as in authorized_keys.",
        keysFile: "Choose .pub file",
        noKey: "Without a key there is no SSH access. A forgotten admin password is then harder to reset.",
        problems: {
          hostname: "The host name may only contain letters, digits, dots and hyphens.",
          address: "Please enter an IPv4 address with prefix, for example 192.168.1.50/24.",
          gateway: "Please enter the gateway’s IPv4 address, usually your router’s.",
          subnet: "The gateway is not in the same network as the IP address.",
          dns: "Please enter DNS servers as IPv4 addresses, three at most.",
          ntp: "Please enter time servers as names or IPv4 addresses.",
          timezone: "This time zone is not valid.",
          hour: "This time is not valid.",
          key: "At least one SSH key is incomplete or unknown.",
          privateKey: "This is a private key. Never share it; enter the public one from the .pub file here.",
        },
        download: "Create and save the ISO",
        choose: "Choose the ISO",
        chosen: "Chosen: {name}",
        ready: "Done, your ISO is being saved as {name}. Use this file for the VM.",
        wrong: "This is not a StreamCow ISO. Please use the file from the first step.",
        short: "This file is incomplete. Wait until the download has finished, or download the ISO again.",
        failed: "That did not work. Please choose the ISO again.",
        about: "The ISO will then contain your network details and public keys, but no passwords.",
      },
    },
    pluginTitle: "Kodi",
    plugin: [
      { title: "Add the repository", body: "Enter https://<server>/repo/ as a file source and install StreamCow from it. CoreELEC and other 32-bit ARM systems need the repository add-on https://<server>/repo/linux-arm/repository.streamcow.zip instead. With a self-signed certificate, append |verifypeer=false; the “Set up Kodi” page shows you the right address." },
      { title: "Enter the server", body: "In the add-on settings, for example https://<server>. With a self-signed certificate, also turn on “Trust any certificate”." },
      { title: "Confirm the code", body: "Kodi shows a code, you confirm it in the interface. Done." },
    ],
    pluginNote: `You need Kodi 21 or 22; the repository picks the matching package. The plugin is in use on ${usedOn("en")}.${ifLikely(" There are packages for more systems too, see the device list.")}`,
    portsTitle: "Ports",
    ports: [
      { port: "443", body: "Devices, streams and the viewers’ site with the web player" },
      { port: "8443", body: "Admin area, with its own web player" },
      { port: "5000", body: "Telerising interface" },
      { port: "4000", body: "easyEPG interface" },
    ],
    copy: "Copy",
    copied: "Copied",
  },
  faq: {
    title: "Questions from the pasture",
    items: [
      { q: "Can StreamCow replace Tvheadend?", a: "Yes, if your TV comes from the internet: from streaming subscriptions, M3U playlists, Xtream Codes or Plex. Channel list, guide, timers and recordings sit in Kodi as usual, and you get the rewind bar, ad detection and the archive in the guide on top. For antenna, cable and satellite, Tvheadend remains the right choice, because StreamCow does not support tuners, radio channels or HTSP." },
      { q: "Which providers are supported?", a: "Built in: Joyn (DE, AT), PŸUR, waipu.tv, Zattoo (DE, AT, CH), ORF ON, simpliTV, xploreTV by A1 in Austria, Teleboy and Yallo. The included Telerising adds many more, such as o2 TV, 1&1 TV, M-net, blue TV Air and Salt TV; the providers section has the full list. M3U and Xtream sources work too." },
      { q: "Which devices does the Kodi plugin run on?", a: `It is in use on ${usedOn("en")}.${ifLikely(` There are packages for these too, though they haven’t been tried there yet: ${platformNames("likely", "en").join(", ")}.`)} You need Kodi 21 or Kodi 22. Kodi 22 is still a pre-release; so far the plugin has been tried there on a Linux PC. It won’t work on Xbox, iPhone, iPad or Apple TV, because Kodi doesn’t allow plugins like this to be added there. For encrypted channels, Android has Widevine on board; on Linux and Windows the module has to be set up in Kodi.` },
      { q: "Which languages does StreamCow speak?", a: "The Kodi plugin comes in English, German and Spanish, rewind bar included, and follows Kodi’s language. The server’s web interface is available in English and German." },
      { q: "Do I need an AI or an API key?", a: "No. StreamCow runs entirely without AI and matches identical channels by name. If you like, connect your own assistant through the built-in MCP server. No API key is stored in StreamCow. Keep in mind that whatever the assistant reads or you type goes to its provider, so it is better to enter passwords in the web interface yourself." },
      { q: "Do Plex channels run all the time and use traffic?", a: "No. Only the schedule and a small index of the next items are kept ready. The stream starts on request and ends shortly after the last device switches off." },
      released
        ? { q: "Where do I get StreamCow?", a: "On GitHub, free and open source. The quickest way is the command from the installation section. Your server brings the Kodi plugin along." }
        : { q: "When can I download StreamCow?", a: "There is no date yet. As soon as the source code is public, the link will be on this page. Your server then brings the Kodi plugin with it." },
      { q: "Do I have to install Telerising or easyEPG separately?", a: "No. Both are preinstalled and preconfigured in the image. If you don’t need one, turn it off under Settings > Services." },
      { q: "Do I need a subscription?", a: "For a provider’s channels, yes, if that provider requires one. StreamCow does not include any channels. It uses your own accounts, your playlists and your Plex server." },
      { q: "Why a Kodi plugin of its own instead of a simple M3U playlist?", a: "Because a playlist only knows addresses. The rewind bar, ad breaks, teletext, connection test, recording on the server and the automatic switch to a source your screen is allowed to play all need a plugin that talks to the server. StreamCow still provides an M3U playlist and Xtream access for other apps." },
      { q: "Does my pvr.hts in Kodi work with it?", a: "No. StreamCow does not speak HTSP. Kodi gets its own add-on, pvr.streamcow." },
      { q: "Can I connect my satellite or DVB card?", a: "No, StreamCow does not support tuners. Tvheadend is the right choice for that." },
      { q: "Does StreamCow decrypt anything?", a: "No. Widevine runs in the player on your device. The server only passes the license request to the provider and the answer back." },
      { q: "Are there subtitles and teletext?", a: "Yes, with the Kodi plugin and all listed providers, as long as the channel offers them. You choose subtitles in the player. PŸUR sends its own only as images, which the plugin does not show; for some channels StreamCow takes them from teletext instead. Teletext has to be switched on at the server." },
      { q: "Does StreamCow show ad breaks?", a: "Yes, in the Kodi plugin from version 1.4.3. The rewind bar colours advert breaks purple and stops at their end when you move forward. One of your providers has to pass on the channel’s cue marks, currently Joyn or xploreTV. Nothing is skipped automatically." },
      { q: "Why does RTL stay black on my TV?", a: "Some providers require at least HDCP 2.0 for the RTL group, a copy protection on the HDMI output. If your TV, or an AV receiver in between, only supports HDCP 1.x, there is no picture. StreamCow detects this and takes another source, provided you have the channel with a further provider that doesn’t require it. Otherwise the channel won’t play on this TV. HDCP is not bypassed." },
      { q: "Why don’t all channels play in VLC?", a: "VLC and most IPTV apps cannot do Widevine. Watch protected channels in Kodi or in the browser." },
      { q: "Do I have to open ports to the internet?", a: "Not at home. To watch while travelling, forward only device port 443. Admin, Telerising and easyEPG are limited to local networks and your allow list." },
    ],
  },
  footer: {
    tagline: "The Tvheadend alternative for streaming subscriptions, IPTV and Plex.",
    disclaimer:
      "StreamCow is an independent project, not affiliated with Tvheadend, Kodi, Plex or any TV provider. Names and trademarks belong to their owners. StreamCow does not provide channels or content. The cow pictures are AI-generated; the screenshots are real, with made-up channels.",
    privacy:
      (umamiId ? "Statistics are only collected if you agree. The site is hosted" : "This site sets no cookies and loads nothing from third parties. It is hosted") +
      " on GitHub Pages; GitHub processes technical access data such as your IP address." +
      (isoReady ? " The ISO for the ready-made VM and the template for Proxmox are also hosted by GitHub. What you enter in the form never leaves your browser." : ""),
  },
  notFound: {
    title: "This field is empty.",
    body: "Our best detective has looked. The page does not exist.",
    back: "Back to the start page",
  },
};

export default en;
