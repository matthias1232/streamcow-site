import type { LandingContent } from "./types";

const en: LandingContent = {
  lang: "en",
  zoom: "Enlarge image",
  close: "Close",
  meta: {
    title: "StreamCow – the TV backend for streaming subscriptions",
    description:
      "StreamCow brings your TV subscriptions, M3U and Xtream playlists and Plex into one channel list, with guide, catch-up, recordings and teletext. Self-hosted with Docker.",
    ogTitle: "The TV backend for life after the antenna.",
    ogSubtitle: "TV subscriptions, playlists and Plex in one channel list. On your server.",
    locale: "en_US",
  },
  nav: {
    skip: "Skip to content",
    demo: "Try it",
    compare: "Compare",
    providers: "Providers",
    plex: "Plex",
    kodi: "Kodi",
    pool: "Failover",
    recording: "Recording",
    install: "Install",
    faq: "Questions",
    menu: "Menu",
    theme: "Toggle dark mode",
    otherLang: "DE",
    otherLangLabel: "Deutsch",
    home: "StreamCow home",
  },
  hero: {
    title: "The TV backend for life after the antenna.",
    lead:
      "What Tvheadend is to the dish, StreamCow is to your streaming subscriptions: one server at home, one channel list, every device.",
    primary: "Start zapping",
    secondary: "Compare with Tvheadend",
    status: "The source code is not public yet. The release will be announced here.",
    imageAlt: "A brown and white cow stands in a flower meadow at night, looking up at an arc of glowing televisions in the sky.",
  },
  demo: {
    title: "Go ahead, pull the plug.",
    lead:
      "Change channels, rewind, open teletext. Then cut the power to the source that is playing: the channel carries on with the next one.",
    remote: "Remote control",
    channelUp: "Next channel",
    channelDown: "Previous channel",
    back: "Back 10 minutes",
    live: "Live",
    text: "Teletext",
    digit: "Key",
    sourcesTitle: "Sources for this channel",
    sourcesHint: "The first one plugged in delivers the picture.",
    sources: ["Your subscription A", "Your subscription B", "Your playlist"],
    tip: "Simulated in your browser; channels and shows are made up. Hint: channel 404.",
    channels: [
      { img: "news", name: "Pasture 24", show: "The Eight O’Moo News", alt: "A cow in a navy blazer presents the news." },
      { img: "noir", name: "Barn Noir", show: "Murder in the Hayloft", alt: "A cow in trench coat and hat investigates on a rainy night." },
      { img: "alps", name: "Alpine Nature", show: "The Great Grazing", alt: "Cows graze at sunrise below snowy mountains." },
      { img: "sport", name: "Cow Sports", show: "Penalty at Dawn", alt: "A goalkeeping cow dives to catch a football." },
    ],
    teletext: {
      title: "MOOTEXT",
      lines: [
        ["Eight O’Moo: grass still green", "101"],
        ["Weather: scattered cowpats", "170"],
        ["Sport: keeper saves everything", "200"],
        ["Tonight: murder in the hay", "300"],
        ["Classifieds: dish, free to collect", "404"],
      ],
      foot: "StreamCow does real teletext, too.",
    },
    strings: {
      live: "Live",
      ago: "{n} min ago",
      allDown: "Everything unplugged",
      allDownHint: "Without a source, even the best pasture goes dark.",
      down: "{a} is gone. Carrying on with {b}.",
      up: "{a} is back.",
      switched: "Channel {n}: {name}, {show}. Source: {source}.",
      notFound: "Channel 404: Moo.",
      notFoundHint: "This pasture does not exist.",
      noSignal: "Channel {n}",
      noSignalHint: "Nobody grazes here. Try 1 to 4.",
      playing: "playing",
      connected: "ready",
      unplugged: "unplugged",
    },
  },
  providers: {
    title: "Twelve TV services from three countries.",
    lead: "You sign in with your own account, StreamCow fetches channels and guide. Several providers and countries run side by side in one list.",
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
    rewind: "Rewind: about",
    open: "Unencrypted, plays in VLC too",
    widevine: "Widevine: Kodi or browser",
    extrasTitle: "Twelve is just what’s built in.",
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
    note: "Rewind times were measured during development and can vary by channel and subscription. Your subscription decides which channels you see. Names and logos belong to their owners; StreamCow is independent and not affiliated with any provider.",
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
    station: {
      title: "A sample channel, on air now",
      lead: "Five films in the playlist, the rest is arithmetic. The times below really are for this moment.",
      playlistTitle: "Your playlist",
      guideTitle: "What it becomes",
      note: "Simulated in your browser, all titles made up.",
      channel: "24x7 Movie Night",
      items: [
        { title: "Cow in Space", minutes: 112 },
        { title: "Pasture of the Damned", minutes: 97 },
        { title: "Moossion Impossible", minutes: 128 },
        { title: "Breakfast at Daisy’s", minutes: 88 },
        { title: "Back to the Barn", minutes: 116 },
      ],
      now: "Now",
      watch: "Tune in",
      leave: "Switch off",
      idle: "Nobody is watching. The schedule runs, no stream does.",
      running: "Streaming from minute {min} of “{title}”.",
      stopped: "Switched off. The stream ends, the schedule carries on.",
    },
    savingTitle: "Traffic only when someone watches",
    saving: "A classic always-on channel keeps streaming into the void at four in the morning. StreamCow only keeps the schedule and a small index of the next items. DASH or HLS segments are made when a device tunes in, from the right position. When the last one leaves, the stream stops shortly after. So you can run many channels without a constant load on your connection and Plex server.",
  },
  kodi: {
    title: "A Kodi plugin that thinks ahead.",
    lead: "pvr.streamcow puts channels, guide, recordings and player into one add-on. All pictures are real screenshots from Kodi 21; only the channels are made up.",
    chapters: [
      {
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
        title: "Channel list and guide",
        lead: "Numbers, logos, favourites and groups arrive sorted from the server.",
        points: [
          "Green dot: you can still watch the show",
          "Blue dot: you can still record it, too",
          "Changes on the server show up without a restart"
        ],
        shots: [
          {
            img: "channels",
            title: "Channel list",
            body: "With current show, picture and progress.",
            alt: "Kodi channel list with nine channels and details of the current show."
          },
          {
            img: "guide",
            title: "Today’s guide",
            body: "The dots show what is still possible.",
            alt: "Kodi guide with green and blue dots on shows."
          }
        ]
      },
      {
        title: "Missed it two days ago? Just watch it.",
        lead: "Scroll back in the guide, open the show and choose “Play programme”. How far back depends on the source; here it is seven days.",
        points: [],
        shots: [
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
          }
        ]
      },
      {
        title: "Always know how far back you can go",
        lead: "The top right of the player shows the channel’s rewind depth and which source is playing. The rewind bar jumps by seconds or from show to show.",
        points: [],
        shots: [
          {
            img: "osd",
            title: "“7d 0h 0m”, top right",
            body: "Seven days back are possible here.",
            alt: "Kodi player with controls, the rewind depth of seven days at the top right."
          },
          {
            img: "rewind",
            title: "Rewind bar",
            body: "Pick a point, press OK, keep watching.",
            alt: "Rewind bar over the running picture with target time and start of the window."
          }
        ]
      },
      {
        title: "Teletext and subtitles",
        lead: "Page 100 lives on. Type numbers, flip pages, follow links, plus subtitles as a regular track in the player.",
        points: [
          "Teletext for channels with a matching online source, enabled on the server",
          "Choose the source’s subtitles and audio tracks in the player"
        ],
        shots: [
          {
            img: "teletext",
            title: "Teletext",
            body: "Right on top of the running channel.",
            alt: "Teletext page 100 of a made-up service with a cow head in block graphics."
          },
          {
            img: "subs",
            title: "Subtitles",
            body: "Coloured by speaker if the source provides it.",
            alt: "Film scene with a yellow subtitle in Kodi."
          }
        ]
      },
      {
        title: "Quality and connection",
        lead: "One setting for HLS and DASH, available during playback.",
        points: [
          "Automatic, best, lowest or fixed from 240p to 8K",
          "Extra buffer up to 60 seconds",
          "A mode for flaky hotel Wi-Fi",
          "Test for latency, jitter, loss and speed, with a recommendation to apply",
          "Check whether the device handles Widevine and HDCP"
        ],
        shots: [
          {
            img: "quality",
            title: "Connection test in the player",
            body: "Measure, apply the recommendation, keep watching.",
            alt: "“Quality & connection” window over the running film with test results."
          },
          {
            img: "settings",
            title: "The same in the settings",
            body: "Applies to all channels on this device.",
            alt: "Settings of the StreamCow add-on in Kodi."
          }
        ]
      }
    ],
    note: "Dots, rewind depth and extra buttons appear in Kodi’s default skin, Estuary. The screen’s HDCP level can only be measured on Android. The pairing screen and rewind bar are in German for now."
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
        alt: "DNS page with default server, test button and a setting per login."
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
          { title: "AI, if you want it", body: "Through an OpenAI-compatible service it suggests matches and Plex playlists. You confirm." },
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
      alt: "Guide grid in the browser with twelve channels."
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
              "12 services from DE, AT and CH"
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
            "Xtream logins",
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
          [
            "AI suggestions",
            [
              "no",
              "No"
            ],
            [
              "yes",
              "Optional, through your own service"
            ]
          ]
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
              "Its own add-on, pvr.streamcow"
            ]
          ],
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
            [
              "no",
              "Not released yet"
            ]
          ]
        ]
      }
    ],
    pickOther: "Got a tuner? Stay with Tvheadend.",
    pickUs: "Got streaming subscriptions? Welcome to the pasture.",
    note: "As of December 2026, looking at Tvheadend without extra tools. Something misrepresented? We’ll correct it."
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
      { title: "Kodi", body: "Its own add-on for Android TV, Fire TV, NVIDIA Shield, Windows and Linux. Updates come from your server.", badge: "Widevine channels too", tone: "yes" },
      { title: "Browser", body: "The web player is part of the interface. For protected channels use Chrome or Edge, for example.", badge: "Widevine channels too", tone: "yes" },
      { title: "VLC and IPTV apps", body: "Through M3U or an Xtream login, for TiviMate or IPTV Smarters, say.", badge: "Unencrypted channels only", tone: "partial" },
    ],
    imageAlt: "A cow lies on the sofa with a blanket and popcorn. TV, laptop and phone show the same picture.",
  },
  install: {
    title: "This is how simple setup will be.",
    lead: "You need a Linux machine with Docker and Docker Compose that your devices can reach.",
    status: "Not available yet: the source code and Kodi add-on have not been published. This is how setup works once they are.",
    serverTitle: "Server",
    server: [
      { title: "Get StreamCow", body: "Clone the repository and change to the deploy folder. The address will appear here once it is public." },
      { title: "Set the basics", body: "Enter passwords, a secret key and the address of your server.", code: "cp .env.example .env\nnano .env" },
      { title: "Start", body: "All services then run in the background.", code: "docker compose up -d --build" },
      { title: "Open the interface", body: "Add providers, playlists and Plex at https://<server>:8443." },
    ],
    pluginTitle: "Kodi",
    plugin: [
      { title: "Add the repository", body: "Enter https://<server>/repo/ as a file source and install StreamCow from it." },
      { title: "Enter the server", body: "In the add-on settings, for example https://<server>." },
      { title: "Confirm the code", body: "Kodi shows a code, you confirm it in the interface. Done." },
    ],
    portsTitle: "Ports",
    ports: [
      { port: "443", body: "Devices and streams" },
      { port: "8443", body: "Admin and web player" },
      { port: "5000", body: "Telerising interface" },
      { port: "4000", body: "easyEPG interface" },
    ],
    copy: "Copy",
    copied: "Copied",
  },
  faq: {
    title: "Questions from the pasture",
    items: [
      { q: "Which providers are supported?", a: "Joyn (DE, AT), PŸUR, waipu.tv, Zattoo (DE, AT, CH), ORF ON, simpliTV, A1’s xploreTV in Austria, Teleboy and Yallo. On top of that come M3U and Xtream sources and providers you set up in Telerising." },
      { q: "Do Plex channels run all the time and use traffic?", a: "No. Only the schedule and a small index of the next items are kept ready. The stream starts on request and ends shortly after the last device switches off." },
      { q: "When can I download StreamCow?", a: "There is no date yet. As soon as the source code and Kodi add-on are public, the links will be on this page." },
      { q: "Do I need a subscription?", a: "For a provider’s channels, yes, if that provider requires one. StreamCow does not include any channels. It uses your own accounts, your playlists and your Plex server." },
      { q: "Does my pvr.hts in Kodi work with it?", a: "No. StreamCow does not speak HTSP. Kodi gets its own add-on, pvr.streamcow." },
      { q: "Can I connect my satellite or DVB card?", a: "No, StreamCow does not support tuners. Tvheadend is the right choice for that." },
      { q: "Does StreamCow decrypt anything?", a: "No. Widevine runs in the player on your device. The server only passes the license request to the provider and the answer back." },
      { q: "Why don’t all channels play in VLC?", a: "VLC and most IPTV apps cannot do Widevine. Watch protected channels in Kodi or in the browser." },
      { q: "Do I have to open ports to the internet?", a: "Not at home. To watch while travelling, forward only device port 443. Admin, Telerising and easyEPG are limited to local networks and your allow list." },
    ],
  },
  footer: {
    tagline: "The TV backend for streaming subscriptions.",
    disclaimer:
      "StreamCow is an independent project, not affiliated with Tvheadend, Kodi, Plex or any TV provider. Names and trademarks belong to their owners. StreamCow does not provide channels or content. The cow pictures are AI-generated; the screenshots are real, with made-up channels.",
    privacy: "This site sets no cookies and loads nothing from third parties. It is hosted on GitHub Pages; GitHub processes technical access data such as your IP address.",
  },
  notFound: {
    title: "This field is empty.",
    body: "Our best detective has looked. The page does not exist.",
    back: "Back to the start page",
  },
};

export default en;
