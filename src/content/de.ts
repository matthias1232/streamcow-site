import type { LandingContent } from "./types";

const de: LandingContent = {
  lang: "de",
  zoom: "Bild vergrößern",
  close: "Schließen",
  meta: {
    title: "StreamCow – das TV-Backend für Streaming-Abos",
    description:
      "StreamCow bündelt deine TV-Abos, M3U- und Xtream-Playlists und Plex in einer Senderliste: mit Programmführer, Rückschau, Aufnahmen und Videotext. Selbst betrieben mit Docker.",
    ogTitle: "Das TV-Backend für die Zeit nach der Antenne.",
    ogSubtitle: "TV-Abos, Playlists und Plex in einer Senderliste. Auf deinem Server.",
    locale: "de_DE",
  },
  nav: {
    skip: "Zum Inhalt springen",
    demo: "Ausprobieren",
    compare: "Vergleich",
    providers: "Anbieter",
    plex: "Plex",
    kodi: "Kodi",
    pool: "Ausfallschutz",
    recording: "Aufnahmen",
    install: "Installation",
    faq: "Fragen",
    menu: "Menü",
    theme: "Dunkelmodus umschalten",
    otherLang: "EN",
    otherLangLabel: "English",
    home: "StreamCow Startseite",
  },
  hero: {
    title: "Das TV-Backend für die Zeit nach der Antenne.",
    lead:
      "Was Tvheadend für die Schüssel ist, ist StreamCow für deine Streaming-Abos: ein Server bei dir zu Hause, eine Senderliste, alle Geräte.",
    primary: "Zapp dich durch",
    secondary: "Vergleich mit Tvheadend",
    status: "Der Quellcode ist noch nicht öffentlich. Die Freigabe wird hier angekündigt.",
    imageAlt: "Eine braun-weiße Kuh steht nachts auf einer Blumenwiese und schaut zu einem Bogen aus leuchtenden Fernsehern am Himmel.",
  },
  demo: {
    title: "Zieh ruhig mal den Stecker.",
    lead:
      "Schalte um, spul zurück, öffne den Videotext. Und dann nimm der laufenden Quelle den Strom: Der Sender macht mit der nächsten weiter.",
    remote: "Fernbedienung",
    channelUp: "Nächster Sender",
    channelDown: "Voriger Sender",
    back: "10 Minuten zurück",
    live: "Live",
    text: "Videotext",
    digit: "Taste",
    sourcesTitle: "Quellen für diesen Sender",
    sourcesHint: "Die erste eingesteckte Quelle liefert das Bild.",
    sources: ["Dein Abo A", "Dein Abo B", "Eigene Playlist"],
    tip: "Nachgestellt im Browser, Sender und Sendungen sind erfunden. Tipp: Kanal 404.",
    channels: [
      { img: "news", name: "Weide 24", show: "Muh um acht", alt: "Eine Kuh im blauen Sakko moderiert die Nachrichten." },
      { img: "noir", name: "Stall Krimi", show: "Mord im Heuboden", alt: "Eine Kuh mit Trenchcoat und Hut ermittelt nachts im Regen." },
      { img: "alps", name: "Alm Natur", show: "Das große Grasen", alt: "Kühe grasen im Sonnenaufgang vor verschneiten Bergen." },
      { img: "sport", name: "Kuhsport", show: "Elfmeter im Morgentau", alt: "Eine Kuh im Tor fängt im Hechtsprung einen Fußball." },
    ],
    teletext: {
      title: "WEIDETEXT",
      lines: [
        ["Muh um acht: Gras weiter grün", "101"],
        ["Wetter: Fladen, örtlich heiter", "170"],
        ["Sport: Torhüterin hält alles", "200"],
        ["Programm: Heute Mord im Heu", "300"],
        ["Kleinanzeigen: Schüssel abzugeben", "404"],
      ],
      foot: "Echter Videotext geht in StreamCow auch.",
    },
    strings: {
      live: "Live",
      ago: "vor {n} Min.",
      allDown: "Alle Stecker gezogen",
      allDownHint: "Ganz ohne Quelle bleibt auch die beste Weide dunkel.",
      down: "{a} ist weg. Weiter mit {b}.",
      up: "{a} ist wieder da.",
      switched: "Kanal {n}: {name}, {show}. Quelle: {source}.",
      notFound: "Kanal 404: Muh.",
      notFoundHint: "Diese Weide gibt es nicht.",
      noSignal: "Kanal {n}",
      noSignalHint: "Hier grast niemand. Belegt sind 1 bis 4.",
      playing: "läuft gerade",
      connected: "bereit",
      unplugged: "ausgesteckt",
    },
  },
  providers: {
    title: "Zwölf TV-Zugänge aus drei Ländern.",
    lead: "Du meldest dich mit deinem eigenen Konto an, StreamCow holt Sender und Programm. Mehrere Anbieter und Länder laufen gleichzeitig in einer Liste.",
    countries: [
      {
        code: "de",
        name: "Deutschland",
        items: [
          { name: "Joyn DE", logo: "joyn", rewind: "2,7 Std." },
          { name: "PŸUR", logo: "pyur", rewind: "2,6 Std.", extra: "Einzelne Sendungen bis 7 Tage" },
          { name: "waipu.tv", logo: "waipu", rewind: "2,8 Std." },
          { name: "Zattoo DE", logo: "zattoo", rewind: "3 Std.", open: true },
        ],
      },
      {
        code: "at",
        name: "Österreich",
        items: [
          { name: "Joyn AT", logo: "joyn", rewind: "45 Min." },
          { name: "ORF ON", logo: "orfon", rewind: "58 Std.", extra: "Ohne Anmeldung" },
          { name: "simpliTV", logo: "simplitv", rewind: "68 Std." },
          { name: "xploreTV", logo: "xploretv", rewind: "5 Std.", extra: "Einzelne Sendungen bis 7 Tage" },
          { name: "Zattoo AT", logo: "zattoo", rewind: "3 Std.", open: true },
        ],
      },
      {
        code: "ch",
        name: "Schweiz",
        items: [
          { name: "Teleboy", logo: "teleboy", rewind: "3 Std.", open: true },
          { name: "Yallo", logo: "yallo", rewind: "3 Std." },
          { name: "Zattoo CH", logo: "zattoo", rewind: "3 Std.", open: true },
        ],
      },
    ],
    rewind: "Zurückspulen: rund",
    open: "Unverschlüsselt, läuft auch in VLC",
    widevine: "Widevine: Kodi oder Browser",
    extrasTitle: "Zwölf ist nur, was eingebaut ist.",
    extrasLead: "Alles, was als HLS, DASH oder MPEG-TS ankommt, kann ein Sender werden. Eigene Quellen stehen gleichberechtigt neben den Anbietern: mit Programm, Aufnahme, Ausfallschutz und eigenem Netzwerkweg.",
    extrasAlt: "Eine Kuh mit Headset steckt in einer Scheune bunte Kabel in eine große Schalttafel mit vielen freien Buchsen.",
    extras: [
    {
      title: "M3U-Playlists",
      body: "Per Link oder Datei. Du wählst die Gruppen und wie oft neu geladen wird. Rückschau-Angaben werden übernommen."
    },
    {
      title: "Xtream-Zugänge",
      body: "Server, Benutzer, Passwort, fertig. Mehrere Lines auf demselben Server teilen sich die Last."
    },
    {
      title: "Telerising",
      body: "Läuft im Stack mit. Jeder Anbieter, den du dort einrichtest, wird hier eine eigene Quelle mit eigener Priorität."
    },
    {
      title: "Einzelne Streams",
      body: "Ein Link genügt: HLS, DASH, TS oder RTSP, mit Name, Logo und Gruppe, auf Wunsch mit Lizenzadresse."
    }
  ],
    shots: [
    {
      img: "add",
      title: "Quelle hinzufügen",
      body: "Eingebaute Anbieter, Telerising und eigene Quellen stehen im selben Dialog.",
      alt: "Dialog „Provider hinzufügen“ mit einer Kachel je Anbieter."
    },
    {
      img: "providers",
      title: "Drei eigene Playlists",
      body: "Jede Quelle hat ihre Karte mit Zustand, Sendern und Rückspultiefe.",
      alt: "Provider-Seite mit drei eigenen Playlists als Karten."
    }
  ],
    note: "Rückspulzeiten sind Messwerte aus der Entwicklung und können je Sender und Abo abweichen. Welche Sender du siehst, bestimmt dein Abo. Namen und Logos gehören ihren Inhabern; StreamCow ist unabhängig und mit keinem Anbieter verbunden.",
  },
  plex: {
    title: "Bau dir deinen eigenen Fernsehsender.",
    lead: "Leg in Plex eine Playlist an. StreamCow macht daraus automatisch einen 24/7-Kanal, der rund um die Uhr nach Programm läuft und in deiner Senderliste neben allen anderen steht.",
    imageAlt: "Eine Kuh mit Kopfhörern sitzt als Programmdirektorin in einem kleinen Sendestudio voller Filmrollen und drückt einen leuchtenden Knopf.",
    buildTitle: "So entsteht der Sender",
    build: [
    {
      title: "Playlist wird Sender",
      body: "Jede Video-Playlist wird zu „24x7“ plus ihrem Namen. StreamCow gleicht alle zwei Minuten mit Plex ab, für alle verbundenen Konten."
    },
    {
      title: "Nummer und Platz",
      body: "Die Plex-Sender stehen alphabetisch in einem eigenen Nummernbereich. Wo er beginnt, legst du fest."
    },
    {
      title: "Laufzeiten werden Uhrzeiten",
      body: "Titel für Titel wird aneinandergereiht. Nach dem letzten beginnt die Playlist von vorn, lückenlos."
    },
    {
      title: "Das Programm füllt sich",
      body: "14 Tage voraus und ab Werk 14 zurück, mit Bild, Beschreibung, Jahr, Staffel und Folge aus Plex."
    },
    {
      title: "Einschalten",
      body: "Der Player bekommt den Stream ab der richtigen Minute. Passende Formate werden kopiert, nur der Rest wird umgerechnet."
    },
    {
      title: "Playlist ändern",
      body: "Die laufende Sendung bleibt, danach gilt der neue Plan. Was schon lief, bleibt in der Rückschau stehen."
    }
  ],
    shots: [
    {
      img: "plexlist",
      title: "Die Playlist",
      body: "Fünf Filme, eine Reihenfolge, fast zehn Stunden Programm.",
      alt: "Playlist-Ansicht mit fünf Filmen und ihren Laufzeiten."
    },
    {
      img: "247",
      title: "Der Sender im Kodi-Programm",
      body: "Kanal 10 bis 12 kommen aus Plex, mit eigener Gruppe und eigenem Programm.",
      alt: "Kodi-Programmführer mit drei 24/7-Sender aus Plex mit Folgen und Filmen."
    }
  ],
    points: [
      { title: "Einschalten wie Live-TV", body: "Du landest mitten in der laufenden Folge, genau dort, wo der Sender gerade ist. Kein Aussuchen, kein „Noch eine Folge?“." },
      { title: "Programmführer inklusive", body: "StreamCow rechnet aus den Laufzeiten einen Sendeplan mit Titeln und Uhrzeiten. Verpasstes holst du über die Rückschau nach, ab Werk bis zu 14 Tage." },
      { title: "Pflegt sich selbst", body: "Neue Folge in der Playlist? Der Sender übernimmt sie nach der laufenden Sendung. Playlist gelöscht? Sender weg. Das gilt für alle Benutzer deines Plex-Servers." },
      { title: "Auf jedem Gerät", body: "Ausgeliefert als DASH und HLS, mit Tonspuren und Untertiteln, in Kodi, im Browser und in IPTV-Apps." },
    ],
    station: {
      title: "Ein Beispielsender, jetzt auf Sendung",
      lead: "Fünf Filme in der Playlist, der Rest ist Rechnen. Die Uhrzeiten unten gelten wirklich für diesen Moment.",
      playlistTitle: "Deine Playlist",
      guideTitle: "Das wird daraus",
      note: "Nachgestellt im Browser, alle Titel erfunden.",
      channel: "24x7 Filmabend",
      items: [
        { title: "Kuh im Weltall", minutes: 112 },
        { title: "Die Weide der Verdammten", minutes: 97 },
        { title: "Muh Impossible", minutes: 128 },
        { title: "Frühstück bei Resi", minutes: 88 },
        { title: "Zurück in den Stall", minutes: 116 },
      ],
      now: "Jetzt",
      watch: "Einschalten",
      leave: "Ausschalten",
      idle: "Niemand schaut zu. Der Sendeplan läuft, ein Stream nicht.",
      running: "Stream läuft ab Minute {min} von „{title}“.",
      stopped: "Ausgeschaltet. Der Stream endet, der Sendeplan läuft weiter.",
    },
    savingTitle: "Traffic nur, wenn jemand schaut",
    saving: "Ein klassischer Dauersender streamt auch nachts um vier ins Leere. StreamCow hält nur den Sendeplan und einen kleinen Index der nächsten Folgen bereit. Erst wenn ein Gerät einschaltet, entstehen DASH- oder HLS-Segmente ab der richtigen Stelle. Schaltet das letzte ab, stoppt der Stream kurz darauf. So kannst du viele Sender anlegen, ohne dass sie Leitung und Plex-Server dauerhaft belasten.",
  },
  kodi: {
    title: "Ein Kodi-Plugin, das mitdenkt.",
    lead: "pvr.streamcow bringt Sender, Programm, Aufnahmen und Player in einem Add-on mit. Alle Bilder sind echte Aufnahmen aus Kodi 21, nur die Sender sind erfunden.",
    chapters: [
      {
        title: "Koppeln statt tippen",
        lead: "Kodi zeigt einen Code und einen QR-Code. Du bestätigst am Handy oder PC, fertig.",
        points: [
          "Ohne Kopplung gibt es weder Sender noch Programm noch Streams",
          "Jedes Gerät lässt sich einzeln umbenennen und sperren",
          "Updates kommen über das Kodi-Repository deines Servers"
        ],
        shots: [
          {
            img: "pair",
            title: "Code am Fernseher",
            body: "Kein Passwort mit der Fernbedienung.",
            alt: "Kodi zeigt einen Kopplungscode und einen QR-Code."
          },
          {
            img: "devices",
            title: "Geräte im Browser",
            body: "Hier vergibst und entziehst du den Zugang.",
            alt: "Seite „Meine Geräte“ mit dem gekoppelten Gerät."
          }
        ]
      },
      {
        title: "Senderliste und Programm",
        lead: "Nummern, Logos, Favoriten und Gruppen kommen fertig sortiert vom Server.",
        points: [
          "Grüner Punkt: Sendung lässt sich noch ansehen",
          "Blauer Punkt: lässt sich auch nachträglich noch aufnehmen",
          "Änderungen am Server erscheinen ohne Neustart"
        ],
        shots: [
          {
            img: "channels",
            title: "Senderliste",
            body: "Mit laufender Sendung, Bild und Fortschritt.",
            alt: "Kodi-Senderliste mit neun Sendern und Details zur laufenden Sendung."
          },
          {
            img: "guide",
            title: "Programm heute",
            body: "Die Punkte zeigen, was noch geht.",
            alt: "Kodi-Programmführer mit grünen und blauen Punkten an den Sendungen."
          }
        ]
      },
      {
        title: "Vorgestern verpasst? Einfach ansehen.",
        lead: "Blättere im Programm zurück, öffne die Sendung und wähle „Sendung ansehen“. Wie weit es zurückgeht, hängt von der Quelle ab, hier sind es sieben Tage.",
        points: [],
        shots: [
          {
            img: "past",
            title: "Zwei Tage zurück",
            body: "Auch alte Sendungen tragen ihre Punkte.",
            alt: "Kodi-Programmführer vom 23. Dezember, zwei Tage vor heute."
          },
          {
            img: "show",
            title: "Sendung ansehen",
            body: "Oder gleich daneben: aufnehmen.",
            alt: "Sendungsdetails in Kodi, die Schaltfläche zum Ansehen ist ausgewählt."
          },
          {
            img: "pastplay",
            title: "Läuft",
            body: "Ab dem Anfang der Sendung.",
            alt: "Die Sendung von vor zwei Tagen läuft in Kodi."
          }
        ]
      },
      {
        title: "Immer wissen, wie weit es zurückgeht",
        lead: "Rechts oben im Player steht die Rückspultiefe des Senders und welche Quelle gerade läuft. Die Rewind-Leiste springt sekundengenau oder von Sendung zu Sendung.",
        points: [],
        shots: [
          {
            img: "osd",
            title: "„7d 0h 0m“ rechts oben",
            body: "Sieben Tage zurück sind hier möglich.",
            alt: "Kodi-Player mit eingeblendeter Leiste, rechts oben steht die Rückspultiefe von sieben Tagen."
          },
          {
            img: "rewind",
            title: "Rewind-Leiste",
            body: "Ziel wählen, OK drücken, weiterschauen.",
            alt: "Rewind-Leiste über dem laufenden Bild mit Zielzeit und Fensteranfang."
          }
        ]
      },
      {
        title: "Videotext und Untertitel",
        lead: "Seite 100 lebt. Zahlen tippen, blättern, Links folgen, dazu Untertitel als normale Spur im Player.",
        points: [
          "Videotext für Sender mit passender Online-Quelle, auf dem Server einschaltbar",
          "Untertitel und Tonspuren der Quelle wählst du im Player"
        ],
        shots: [
          {
            img: "teletext",
            title: "Videotext",
            body: "Direkt über dem laufenden Sender.",
            alt: "Videotextseite 100 des erfundenen StallText mit Kuhkopf aus Blockgrafik."
          },
          {
            img: "subs",
            title: "Untertitel",
            body: "Farbig nach Sprecher, wenn die Quelle es liefert.",
            alt: "Filmszene mit gelbem Untertitel in Kodi."
          }
        ]
      },
      {
        title: "Qualität und Verbindung",
        lead: "Eine Einstellung für HLS und DASH, erreichbar mitten in der Wiedergabe.",
        points: [
          "Automatisch, beste, niedrigste oder fest von 240p bis 8K",
          "Zusätzlicher Puffer bis 60 Sekunden",
          "Modus für wackliges Hotel-WLAN",
          "Test für Latenz, Schwankung, Verlust und Tempo mit Empfehlung zum Übernehmen",
          "Prüfung, ob das Gerät Widevine und HDCP beherrscht"
        ],
        shots: [
          {
            img: "quality",
            title: "Verbindungstest im Player",
            body: "Messen, Empfehlung übernehmen, weiterschauen.",
            alt: "Fenster „Qualität & Verbindung“ über dem laufenden Film mit Messergebnis."
          },
          {
            img: "settings",
            title: "Dasselbe in den Einstellungen",
            body: "Gilt für alle Sender auf diesem Gerät.",
            alt: "Einstellungen des StreamCow-Add-ons in Kodi."
          }
        ]
      }
    ],
    note: "Punkte, Rückspultiefe und Zusatzknöpfe erscheinen in Kodis Standard-Skin Estuary. Der HDCP-Wert des Bildschirms ist nur unter Android messbar."
  },
  pool: {
    title: "Quelle weg? Das Bild bleibt.",
    lead: "Hast du einen Sender mehrfach, macht StreamCow daraus einen einzigen mit mehreren Quellen. Ist die erste offline oder schon belegt, übernimmt die nächste, und du schaust trotzdem.",
    imageAlt: "In einer Scheune fließen mehrere Lichtströme in einen kleinen Server im Kuhfleckenmuster und verlassen ihn als ein grünes Band.",
    relayTitle: "Beispiel für einen Wechsel",
    relay: [
      {
        name: "Quelle 1",
        text: "offline",
        state: "off"
      },
      {
        name: "Quelle 2",
        text: "belegt, alle Streams vergeben",
        state: "busy"
      },
      {
        name: "Quelle 3",
        text: "frei, liefert das Bild",
        state: "on"
      },
      {
        name: "Quelle 4",
        text: "wartet als Reserve",
        state: "wait"
      }
    ],
    points: [
      {
        title: "Beim Einschalten",
        body: "Antwortet die erste Quelle nicht zügig, wird die nächste schon parallel versucht."
      },
      {
        title: "Mitten im Film",
        body: "Fällt eine Quelle aus, lädt der Player von der nächsten weiter. Ein kurzes Stocken ist möglich."
      },
      {
        title: "Wenn alles belegt ist",
        body: "StreamCow kennt die erlaubten Streams je Zugang und weicht auf den nächsten Zugang oder die nächste Quelle aus."
      },
      {
        title: "Beim Zurückspulen",
        body: "Reicht die erste Quelle nicht weit genug zurück, kommt eine mit größerer Tiefe zum Zug."
      }
    ],
    shots: [
      {
        img: "pool",
        title: "Ein Sender, drei Quellen",
        body: "Ziehen ändert die Reihenfolge, jede Quelle zeigt Qualität und Rückspultiefe.",
        alt: "Senderliste im Browser, ein Sender ist aufgeklappt und zeigt drei Quellen mit Priorität."
      },
      {
        img: "prio",
        title: "Reihenfolge für alle",
        body: "Oben ist erste Wahl. Auf Wunsch sortiert StreamCow nach gemessener Qualität.",
        alt: "Prioritäten-Seite mit der Reihenfolge der Provider."
      }
    ]
  },
  recording: {
    title: "Aufnehmen, auch wenn es schon vorbei ist.",
    lead: "Bei unverschlüsselten Quellen holt StreamCow eine Sendung aus der Rückschau und speichert sie wie eine normale Aufnahme.",
    caption: "Was sich aufnehmen lässt",
    cols: [
      "Unverschlüsselte Quelle",
      "Nur mit Widevine"
    ],
    rows: [
      [
        "Kommende Sendung",
        [
          "yes",
          "Aus Kodi oder im Browser planen"
        ],
        [
          "no",
          "Ansehen ja, aufnehmen nein"
        ]
      ],
      [
        "Laufende Sendung",
        [
          "yes",
          "Der verpasste Anfang kommt aus der Rückschau dazu"
        ],
        [
          "no",
          "Ansehen und zurückspulen"
        ]
      ],
      [
        "Bereits gelaufen",
        [
          "yes",
          "In Kodi aus dem Programm, bis 3 Tage zurück, soweit die Quelle reicht"
        ],
        [
          "no",
          "Ansehen, solange die Quelle es anbietet"
        ]
      ],
      [
        "Ganze Serie",
        [
          "yes",
          "Regel nach Titel, Sender und Wochentag im Browser"
        ],
        [
          "no",
          "Keine Aufnahme"
        ]
      ]
    ],
    shots: [
      {
        img: "recordings",
        title: "Fertige Aufnahmen",
        body: "Drei Sendungen, die beim Aufnehmen schon gelaufen waren.",
        alt: "Aufnahmeliste in Kodi mit drei Sendungen der letzten Tage."
      },
      {
        img: "timers",
        title: "Geplante Aufnahmen",
        body: "Direkt aus dem Programm angelegt.",
        alt: "Timerliste in Kodi mit drei geplanten Aufnahmen."
      },
      {
        img: "autorec",
        title: "Serienregeln",
        body: "Im Browser, mit Vor- und Nachlauf.",
        alt: "Serienregeln im Browser mit einer Regel für eine Krimiserie."
      }
    ],
    note: "Ob du eine Sendung aufnehmen darfst, regeln Gesetz und die Bedingungen deines Anbieters."
  },
  network: {
    title: "Jeder Anbieter auf seinem eigenen Weg.",
    lead: "Vier Arten von Abrufen, vier Entscheidungen. Du stellst sie je Anbieter ein und kannst sie für jeden einzelnen Zugang überschreiben.",
    routes: [
      {
        title: "Anmeldung",
        body: "Login und Sitzung beim Anbieter",
        via: "z. B. Proxy Frankfurt"
      },
      {
        title: "Playlist, Manifest",
        body: "Die Beschreibung des Streams, wenige Kilobyte",
        via: "z. B. Proxy Frankfurt"
      },
      {
        title: "Videosegmente",
        body: "Der eigentliche Datenverkehr",
        via: "z. B. direkt, spart Proxy-Traffic"
      },
      {
        title: "Lizenz",
        body: "Die Widevine-Anfrage des Players",
        via: "z. B. Proxy Wien"
      }
    ],
    shots: [
      {
        img: "proxy",
        title: "Proxy je Abruf",
        body: "HTTP oder SOCKS5, mit Test von Adresse und Antwortzeit.",
        alt: "Proxy-Dialog mit getrennter Auswahl für Anmeldung, Manifest, Video und Lizenz."
      },
      {
        img: "dns",
        title: "DNS je Zugang",
        body: "SmartDNS statt Proxy, mit eigenem Server je Zugang.",
        alt: "DNS-Seite mit Standardserver, Testknopf und Einstellung je Zugang."
      }
    ],
    points: [
      {
        title: "SmartDNS",
        body: "Als IP-Adresse, über TCP oder verschlüsselt per DoH."
      },
      {
        title: "Standard und Ausnahme",
        body: "Ein Server für alle, ein anderer für den einen Zugang, der ihn braucht."
      },
      {
        title: "Test-Knopf",
        body: "Zeigt sofort, welche Adresse der DNS-Dienst liefert."
      },
      {
        title: "Geräte bleiben unberührt",
        body: "Alles gilt nur zwischen Server und Anbieter. Am Fernseher stellst du nichts um."
      }
    ]
  },
  features: {
    title: "Und hinter den Kulissen? Ordnung im Stall.",
    lead: "Einmal einrichten, dann grast sie von allein.",
    groups: [
      {
        title: "Ordnung",
        lead: "Hunderte Sender, kein Durcheinander.",
        items: [
          { title: "Automatische Zuordnung", body: "Gleiche Sender finden von selbst zusammen. Verschwindet einer und kommt zurück, landet er wieder an seinem Platz." },
          { title: "KI, wenn du willst", body: "Über einen OpenAI-kompatiblen Dienst schlägt sie Zuordnungen und Plex-Playlists vor. Du bestätigst." },
          { title: "Feste Nummern", body: "Etwa 1 bis 199 von Hand, 24/7-Sender ab 200 alphabetisch. Neue Sender werden einsortiert." },
          { title: "Täglicher Abgleich", body: "Senderlisten aktualisieren sich zur gewünschten Uhrzeit oder auf Knopfdruck." },
          { title: "Programmführer", body: "Daten von Anbietern, aus XMLTV und vom mitgelieferten easyEPG." },
          { title: "Senderlisten nach Maß", body: "Eigene Listen je Gerät als M3U oder Xtream-Zugang, in DASH oder HLS." },
        ],
      },
      {
        title: "Betrieb",
        lead: "Für alle, die den Server betreuen.",
        items: [
          { title: "Geräte per Code koppeln", body: "Ohne Kopplung gibt es keine Sender, kein Programm und keine Streams. Zugriff lässt sich jederzeit entziehen." },
          { title: "Nur HTTPS", body: "Selbst signiert, eigenes Zertifikat oder Let’s Encrypt, auch per DNS und mit Wildcard." },
          { title: "Netzwerkweg je Anbieter", body: "Direkt, über Proxy oder SmartDNS, mit Test-Knopf." },
          { title: "Telerising an Bord", body: "Läuft im Stack mit. Jeder dort eingerichtete Anbieter wird eine eigene Quelle." },
          { title: "Statistik", body: "Wiedergabezeit und Datenmenge nach Sender, Gerät und Anbieter, auch als CSV." },
          { title: "Docker Compose", body: "Datenbank, Server und HTTPS-Front starten mit einem Befehl." },
        ],
      },
    ],
    shots: [
    {
      img: "now",
      title: "Jetzt",
      body: "Was läuft, wer schaut, wie es den Quellen geht.",
      alt: "Startseite der Oberfläche mit Kacheln aller laufenden Sender."
    },
    {
      img: "webguide",
      title: "Programm im Browser",
      body: "Suchen, zoomen, anschauen, aufnehmen.",
      alt: "Programmraster im Browser mit zwölf Sendern."
    }
  ],
  },
  compare: {
    title: "Tvheadend und StreamCow im direkten Vergleich.",
    lead: "Tvheadend ist großartig, wenn dein Fernsehen vom Dach oder aus der Dose kommt. StreamCow ist ein eigenes Projekt für alles, was aus dem Internet kommt. Hier steht alles, was es kann, und auch, was nicht.",
    tones: {
      yes: "Ja",
      part: "Teilweise",
      no: "Nein"
    },
    groups: [
      {
        title: "Quellen",
        rows: [
          [
            "Antenne, Kabel, Satellit",
            [
              "yes",
              "Kernkompetenz, mit Tunern und TV-Karten"
            ],
            [
              "no",
              "Keine Tuner"
            ]
          ],
          [
            "Anmeldung bei Streaming-Anbietern",
            [
              "no",
              "Nicht eingebaut"
            ],
            [
              "yes",
              "12 Zugänge aus DE, AT und CH"
            ]
          ],
          [
            "M3U-Playlists",
            [
              "yes",
              "Als IPTV-Netzwerk"
            ],
            [
              "yes",
              "Per Link oder Datei, mit Gruppenfilter und Takt"
            ]
          ],
          [
            "Xtream-Zugänge",
            [
              "part",
              "Über deren M3U-Adresse"
            ],
            [
              "yes",
              "Direkt, auch mehrere Lines"
            ]
          ],
          [
            "Einzelne Streams",
            [
              "yes",
              "Von Hand als Mux"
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
              "Extern, über M3U"
            ],
            [
              "yes",
              "Läuft im Stack mit, jeder Anbieter wird eine Quelle"
            ]
          ],
          [
            "Eigene Sender aus Plex",
            [
              "no",
              "Nicht eingebaut"
            ],
            [
              "yes",
              "Aus jeder Video-Playlist, mit Programm"
            ]
          ],
          [
            "Widevine-Sender",
            [
              "no",
              "Nicht vorgesehen"
            ],
            [
              "yes",
              "Lizenz wird durchgereicht, der Player entschlüsselt"
            ]
          ]
        ]
      },
      {
        title: "Zurückspulen und Aufnehmen",
        rows: [
          [
            "Pause und Timeshift",
            [
              "yes",
              "Ab dem Einschalten, gepuffert auf dem Server"
            ],
            [
              "yes",
              "Auch vor dem Einschalten, aus dem Fenster der Quelle"
            ]
          ],
          [
            "Vergangene Sendung aus dem Programm starten",
            [
              "no",
              "Nur, was aufgenommen wurde"
            ],
            [
              "yes",
              "Je nach Quelle Stunden bis Tage zurück"
            ]
          ],
          [
            "Kommende Sendungen aufnehmen",
            [
              "yes",
              "Ja"
            ],
            [
              "yes",
              "Unverschlüsselte Quellen, aus Kodi und Browser"
            ]
          ],
          [
            "Bereits gelaufene Sendungen aufnehmen",
            [
              "no",
              "Nicht vorgesehen"
            ],
            [
              "yes",
              "Unverschlüsselte Quellen, in Kodi, bis 3 Tage zurück"
            ]
          ],
          [
            "Laufende Sendung ab Anfang aufnehmen",
            [
              "no",
              "Ab dem Moment der Aufnahme"
            ],
            [
              "yes",
              "Holt den Anfang aus der Rückschau"
            ]
          ],
          [
            "Serienregeln",
            [
              "yes",
              "Sehr ausgefeilt"
            ],
            [
              "yes",
              "Titel, Volltext, Sender, Wochentage, Anzahl; im Browser"
            ]
          ],
          [
            "Alte Aufnahmen aufräumen",
            [
              "yes",
              "Ja"
            ],
            [
              "yes",
              "Nach 30 Tagen, einstellbar, auch nie"
            ]
          ],
          [
            "Dateiformat",
            [
              "yes",
              "TS, MKV"
            ],
            [
              "yes",
              "TS, MKV oder MP4, ohne Neukodierung"
            ]
          ]
        ]
      },
      {
        title: "Senderliste und Ausfallschutz",
        rows: [
          [
            "Mehrere Quellen je Sender",
            [
              "yes",
              "Mehrere Services mit Priorität"
            ],
            [
              "yes",
              "Pool, gleiche Sender finden sich automatisch"
            ]
          ],
          [
            "Quelle belegt",
            [
              "yes",
              "Nächster freier Tuner"
            ],
            [
              "yes",
              "Nächster Zugang, dann nächste Quelle"
            ]
          ],
          [
            "Quelle fällt aus",
            [
              "yes",
              "Versucht den nächsten Service"
            ],
            [
              "yes",
              "Beim Einschalten und während der Wiedergabe"
            ]
          ],
          [
            "Quellen nach Qualität sortieren",
            [
              "part",
              "Priorität von Hand"
            ],
            [
              "yes",
              "Nach Auflösung, Bildrate, Bitrate, Ton und Tiefe"
            ]
          ],
          [
            "Feste Nummern und Favoriten",
            [
              "yes",
              "Nummern und Tags"
            ],
            [
              "yes",
              "Nummern, Favoriten, 24/7-Bereich"
            ]
          ],
          [
            "Verschwundene Sender",
            [
              "part",
              "Bleiben als Service stehen"
            ],
            [
              "yes",
              "Behalten ihren Platz und kommen von selbst zurück"
            ]
          ],
          [
            "KI-Vorschläge",
            [
              "no",
              "Nein"
            ],
            [
              "yes",
              "Optional, über deinen eigenen Dienst"
            ]
          ]
        ]
      },
      {
        title: "Programm, Videotext, Untertitel",
        rows: [
          [
            "Programmführer",
            [
              "yes",
              "Aus dem Sendesignal und XMLTV"
            ],
            [
              "yes",
              "Von Anbietern, aus XMLTV und easyEPG, Reihenfolge je Sender"
            ]
          ],
          [
            "Vergangene Tage im Programm",
            [
              "part",
              "Anzeige im Player, ohne Abspielen"
            ],
            [
              "yes",
              "Mit Punkten: noch ansehbar, noch aufnehmbar"
            ]
          ],
          [
            "Videotext",
            [
              "yes",
              "Aus dem Sendesignal"
            ],
            [
              "yes",
              "Aus Online-Quellen, in Kodi und im Browser"
            ]
          ],
          [
            "Untertitel",
            [
              "yes",
              "DVB und Videotext"
            ],
            [
              "yes",
              "Spuren der Quelle, teils auch aus Videotext"
            ]
          ]
        ]
      },
      {
        title: "Netzwerkweg je Anbieter",
        rows: [
          [
            "Proxy für die Anmeldung",
            [
              "no",
              "Keine Einstellung"
            ],
            [
              "yes",
              "Je Anbieter und je Zugang"
            ]
          ],
          [
            "Proxy für Playlist und Manifest",
            [
              "no",
              "Keine Einstellung"
            ],
            [
              "yes",
              "Eigene Auswahl"
            ]
          ],
          [
            "Proxy für Videosegmente",
            [
              "no",
              "Keine Einstellung"
            ],
            [
              "yes",
              "Eigene Auswahl, oder direkt"
            ]
          ],
          [
            "Proxy für Lizenzen",
            [
              "no",
              "Entfällt"
            ],
            [
              "yes",
              "Eigene Auswahl"
            ]
          ],
          [
            "SmartDNS",
            [
              "no",
              "Nur systemweit"
            ],
            [
              "yes",
              "Je Zugang, per IP, TCP oder DoH, mit Test"
            ]
          ]
        ]
      },
      {
        title: "Geräte und Wiedergabe",
        rows: [
          [
            "Kodi",
            [
              "yes",
              "pvr.hts"
            ],
            [
              "yes",
              "Eigenes Add-on pvr.streamcow"
            ]
          ],
          [
            "Gerät verbinden",
            [
              "part",
              "Adresse, Benutzer, Passwort"
            ],
            [
              "yes",
              "Code oder QR-Code bestätigen"
            ]
          ],
          [
            "Weg zum Gerät",
            [
              "yes",
              "HTSP und HTTP"
            ],
            [
              "yes",
              "DASH und HLS über HTTPS"
            ]
          ],
          [
            "Qualität wählen",
            [
              "part",
              "Über Streaming-Profile"
            ],
            [
              "yes",
              "Automatisch, 240p bis 8K, für HLS und DASH"
            ]
          ],
          [
            "Verbindungstest im Player",
            [
              "no",
              "Nein"
            ],
            [
              "yes",
              "Latenz, Schwankung, Verlust, Tempo und Empfehlung"
            ]
          ],
          [
            "Webplayer",
            [
              "part",
              "Einfach, je nach Browser und Profil"
            ],
            [
              "yes",
              "Zurückspulen, Videotext, Widevine, Dolby-Ton"
            ]
          ],
          [
            "Andere Apps",
            [
              "yes",
              "HTSP, M3U, XMLTV"
            ],
            [
              "yes",
              "M3U, XMLTV und Xtream-Zugang"
            ]
          ],
          [
            "Live umrechnen (Transcoding)",
            [
              "yes",
              "Ja, mit Profilen"
            ],
            [
              "part",
              "TV-Sender im Original, nur Plex bei Bedarf"
            ]
          ]
        ]
      },
      {
        title: "Betrieb",
        rows: [
          [
            "Benutzer und Rechte",
            [
              "yes",
              "Fein abgestuft"
            ],
            [
              "yes",
              "Vier Rollen, Sender je Nutzer, Gerätelimit"
            ]
          ],
          [
            "Zugriff entziehen",
            [
              "part",
              "Benutzer sperren"
            ],
            [
              "yes",
              "Je Gerät, sofort"
            ]
          ],
          [
            "Laufende Wiedergaben",
            [
              "yes",
              "Anzeigen und trennen"
            ],
            [
              "yes",
              "Anzeigen und beenden"
            ]
          ],
          [
            "Statistik",
            [
              "part",
              "Aktueller Zustand"
            ],
            [
              "yes",
              "Zeit und Datenmenge nach Sender, Gerät, Anbieter, als CSV"
            ]
          ],
          [
            "HTTPS",
            [
              "part",
              "Üblicherweise über einen Reverse-Proxy"
            ],
            [
              "yes",
              "Eingebaut, auch mit Let’s Encrypt"
            ]
          ],
          [
            "Installation",
            [
              "yes",
              "Pakete für viele Systeme"
            ],
            [
              "yes",
              "Docker Compose"
            ]
          ],
          [
            "Heute verfügbar",
            [
              "yes",
              "Ja, quelloffen"
            ],
            [
              "no",
              "Noch nicht veröffentlicht"
            ]
          ]
        ]
      }
    ],
    pickOther: "Du hast einen Tuner? Bleib bei Tvheadend.",
    pickUs: "Du hast Streaming-Abos? Willkommen auf der Weide.",
    note: "Stand Dezember 2026, Tvheadend ohne Zusatzprogramme betrachtet. Etwas falsch dargestellt? Dann korrigieren wir es."
  },
  how: {
    title: "So läuft die Lizenzanfrage.",
    lead: "Viele Anbieter schützen Sender mit Widevine. StreamCow ist dabei nur der Bote: Entschlüsselt wird auf deinem Gerät.",
    lanes: [
      "Dein Gerät",
      "StreamCow",
      "Anbieter"
    ],
    steps: [
      {
        from: 1,
        to: 2,
        title: "Sender öffnen",
        body: "Kodi oder Browser fragt nach dem Stream."
      },
      {
        from: 2,
        to: 3,
        title: "Stream holen",
        body: "Mit deinem Konto und dem Netzwerkweg dieses Anbieters."
      },
      {
        from: 2,
        to: 1,
        title: "Verschlüsselt weitergeben",
        body: "Die Videosegmente bleiben unverändert."
      },
      {
        from: 1,
        to: 2,
        title: "Lizenz anfragen",
        body: "Das Widevine-Modul des Geräts erstellt die Anfrage."
      },
      {
        from: 2,
        to: 3,
        title: "Anfrage durchreichen",
        body: "Auf Wunsch über einen eigenen Lizenz-Proxy."
      },
      {
        from: 3,
        to: 2,
        title: "Lizenz erteilen",
        body: "Der Anbieter prüft dein Abo und antwortet."
      },
      {
        from: 2,
        to: 1,
        title: "Antwort durchreichen",
        body: "StreamCow speichert sie nicht."
      },
      {
        from: 1,
        to: 1,
        title: "Entschlüsseln und zeigen",
        body: "Im Widevine-Modul, nur auf deinem Gerät."
      }
    ],
    facts: [
      "Keine Inhaltsschlüssel auf dem Server",
      "Keine gespeicherten Lizenzen",
      "Geräte ohne Widevine sehen nur Sender, die sie abspielen können"
    ],
    note: "Du brauchst eigene, aktive Abos. Prüfe in den Bedingungen deines Anbieters, wie du dein Konto nutzen darfst."
  },
  devices: {
    title: "Schau, wo du willst.",
    lead: "Gerät einmal koppeln, danach sind Sender, Programm und Aufnahmen da.",
    items: [
      { title: "Kodi", body: "Eigenes Add-on für Android TV, Fire TV, NVIDIA Shield, Windows und Linux. Updates kommen von deinem Server.", badge: "Auch Widevine-Sender", tone: "yes" },
      { title: "Browser", body: "Der Webplayer steckt in der Oberfläche. Für geschützte Sender nimmst du etwa Chrome oder Edge.", badge: "Auch Widevine-Sender", tone: "yes" },
      { title: "VLC und IPTV-Apps", body: "Per M3U oder Xtream-Zugang, etwa für TiviMate und IPTV Smarters.", badge: "Nur unverschlüsselte Sender", tone: "partial" },
    ],
    imageAlt: "Eine Kuh liegt mit Decke und Popcorn auf dem Sofa. Fernseher, Laptop und Handy zeigen dasselbe Bild.",
  },
  install: {
    title: "So einfach wird die Installation.",
    lead: "Du brauchst einen Linux-Rechner mit Docker und Docker Compose, den deine Geräte erreichen.",
    status: "Noch nicht verfügbar: Quellcode und Kodi-Add-on sind bisher nicht veröffentlicht. So läuft die Einrichtung danach ab.",
    serverTitle: "Server",
    server: [
      { title: "StreamCow holen", body: "Repository klonen und in den Ordner deploy wechseln. Die Adresse steht hier, sobald es öffentlich ist." },
      { title: "Grundwerte setzen", body: "Passwörter, geheimen Schlüssel und die Adresse deines Servers eintragen.", code: "cp .env.example .env\nnano .env" },
      { title: "Starten", body: "Alle Dienste laufen danach im Hintergrund.", code: "docker compose up -d --build" },
      { title: "Oberfläche öffnen", body: "Unter https://<server>:8443 trägst du Anbieter, Playlists und Plex ein." },
    ],
    pluginTitle: "Kodi",
    plugin: [
      { title: "Repository hinzufügen", body: "https://<server>/repo/ als Dateiquelle eintragen und StreamCow daraus installieren." },
      { title: "Server eintragen", body: "In den Add-on-Einstellungen, zum Beispiel https://<server>." },
      { title: "Code bestätigen", body: "Kodi zeigt einen Code, du bestätigst ihn in der Oberfläche. Fertig." },
    ],
    portsTitle: "Ports",
    ports: [
      { port: "443", body: "Geräte und Streams" },
      { port: "8443", body: "Verwaltung und Webplayer" },
      { port: "5000", body: "Telerising-Oberfläche" },
      { port: "4000", body: "easyEPG-Oberfläche" },
    ],
    copy: "Kopieren",
    copied: "Kopiert",
  },
  faq: {
    title: "Fragen von der Weide",
    items: [
      { q: "Welche Anbieter werden unterstützt?", a: "Joyn (DE, AT), PŸUR, waipu.tv, Zattoo (DE, AT, CH), ORF ON, simpliTV, xploreTV von A1 in Österreich, Teleboy und Yallo. Dazu kommen M3U- und Xtream-Quellen und Anbieter, die du in Telerising einrichtest." },
      { q: "Laufen Plex-Sender ständig und verbrauchen Traffic?", a: "Nein. Bereit liegen nur der Sendeplan und ein kleiner Index der nächsten Folgen. Der Stream startet auf Abruf und endet, kurz nachdem das letzte Gerät abgeschaltet hat." },
      { q: "Wann kann ich StreamCow herunterladen?", a: "Einen Termin gibt es noch nicht. Sobald Quellcode und Kodi-Add-on öffentlich sind, stehen die Links auf dieser Seite." },
      { q: "Brauche ich ein Abo?", a: "Für die Sender eines Anbieters ja, sofern er eines verlangt. StreamCow bringt keine Sender mit. Es nutzt deine eigenen Konten, deine Playlists und deinen Plex-Server." },
      { q: "Funktioniert mein pvr.hts in Kodi damit?", a: "Nein. StreamCow spricht kein HTSP. Für Kodi gibt es das eigene Add-on pvr.streamcow." },
      { q: "Kann ich meine SAT- oder DVB-Karte anschließen?", a: "Nein, Tuner unterstützt StreamCow nicht. Dafür ist Tvheadend die richtige Wahl." },
      { q: "Entschlüsselt StreamCow etwas?", a: "Nein. Widevine läuft im Player auf deinem Gerät. Der Server reicht nur die Lizenzanfrage an den Anbieter und die Antwort zurück." },
      { q: "Warum laufen in VLC nicht alle Sender?", a: "VLC und die meisten IPTV-Apps können kein Widevine. Geschützte Sender schaust du in Kodi oder im Browser." },
      { q: "Muss ich Ports ins Internet öffnen?", a: "Zu Hause nicht. Willst du von unterwegs schauen, leite nur den Geräte-Port 443 weiter. Verwaltung, Telerising und easyEPG sind auf lokale Netze und deine Freigabeliste beschränkt." },
    ],
  },
  footer: {
    tagline: "Das TV-Backend für Streaming-Abos.",
    disclaimer:
      "StreamCow ist ein unabhängiges Projekt ohne Verbindung zu Tvheadend, Kodi, Plex oder einem TV-Anbieter. Namen und Marken gehören ihren Inhabern. StreamCow stellt keine Sender oder Inhalte bereit. Die Kuhbilder sind KI-generiert, die Bildschirmfotos echt, mit erfundenen Sendern.",
    privacy: "Diese Seite setzt keine Cookies und lädt nichts von Dritten nach. Gehostet wird sie bei GitHub Pages; GitHub verarbeitet dabei technische Zugriffsdaten wie deine IP-Adresse.",
  },
  notFound: {
    title: "Diese Weide ist leer.",
    body: "Unsere beste Ermittlerin hat gesucht. Die Seite gibt es nicht.",
    back: "Zur Startseite",
  },
};

export default de;
