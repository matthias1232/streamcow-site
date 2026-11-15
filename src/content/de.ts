import type { LandingContent } from "./types";

const de = {
  lang: "de",
  meta: {
    title: "StreamCow – Fernsehen von deinen Anbietern, in Kodi und im Browser",
    description:
      "StreamCow ist die Tvheadend-Alternative für Streaming-Anbieter: Fernsehen in Kodi und im Browser. DRM wird auf dem Gerät entschlüsselt, nicht auf dem Server.",
    ogTitle: "StreamCow – Fernsehen von deinen Anbietern",
    ogDescription:
      "Provider-natives TV-Backend für Kodi und den Browser. Der Server reicht verschlüsselte Segmente und Lizenzanfragen durch; entschlüsselt wird auf dem Gerät.",
    locale: "de_DE",
  },
  nav: {
    skip: "Zum Inhalt springen",
    features: "Funktionen",
    how: "So funktioniert es",
    legal: "Rechtshinweis",
    compare: "Vergleich",
    install: "Installation",
    faq: "Fragen",
    github: "GitHub",
    theme: "Darstellung",
    themeLight: "Hell",
    themeDark: "Dunkel",
    menu: "Menü",
    langLabel: "Sprache",
    githubLabel: "Repository auf GitHub öffnen",
  },
  hero: {
    badge: "Public Edition · Server entschlüsselt nicht",
    title: "Fernsehen von deinen Anbietern –",
    accent: "auf deiner Hardware, in Kodi und im Browser",
    lead: "StreamCow bündelt die Zugänge zu Streaming-Anbietern in einem eigenen Backend. Der Server normalisiert Manifeste, reicht verschlüsselte Segmente durch und überlässt die Entschlüsselung dem Gerät.",
    primary: "Loslegen",
    secondary: "GitHub",
    note: "Quelloffen, MIT-lizenziert, ohne Tracker.",
    panelTitle: "Senderliste",
    panelNote: "Neutrale Vorschau, keine Anbieter-Logos.",
    stats: [
      { value: "9", label: "Anbieter in der Registry" },
      { value: "2", label: "Clients: Kodi und Browser" },
      { value: "0", label: "Inhaltsschlüssel auf dem Server" },
    ],
    mockChannels: [
      "Sender 1",
      "Sender 2",
      "Sender 3",
      "Sender 4",
      "Sender 5",
      "Sender 6",
    ],
  },
  idea: {
    kicker: "Die Idee",
    title: "Für Streaming-Anbieter gebaut, nicht für Antennen",
    lead: "Tvheadend ist um DVB herum entstanden: Tuner, Mux, Service. StreamCow geht von einem anderen Ausgangspunkt aus – einer Sitzung bei einem Anbieter, einem Manifest und der Frage, wie weit sich eine Sendung zurückspulen lässt.",
    points: [
      {
        title: "Anbieter statt Tuner",
        body: "Jede Quelle ist ein eigener Adapter mit Sitzung, Manifest und Geo-Regel. Ein Sender kann aus mehreren Quellen bestehen; die Pool-Logik entscheidet, welche antwortet.",
      },
      {
        title: "Sitzung und Token statt Frequenz",
        body: "Ein DVB-Tuner stimmt eine Frequenz ab. StreamCow hält stattdessen die Sitzung je Anbieter und löst die Tokens auf, die Manifest und Segmente verlangen.",
      },
      {
        title: "Rückspultiefe wird gemessen",
        body: "Wie weit eine Quelle zurückreicht, wird pro Anbieter geprüft und nicht angenommen. Liegt die angefragte Zeit tiefer, wechselt der Pool auf die Quelle, die sie noch führt.",
      },
      {
        title: "Zwei Clients, ein Backend",
        body: "Kodi spricht HTSP mit dem nativen Server, der Browser nutzt denselben Gateway über den Web-Player. Konfiguration, EPG und Aufnahmen liegen an einer Stelle.",
      },
    ],
    quote: "Der Server hält das Signal zusammen. Entschlüsselt wird auf dem Gerät.",
  },
  features: {
    kicker: "Funktionen",
    title: "Was das Backend übernimmt",
    lead: "Neun Bereiche, in denen sich ein provider-natives Backend von einem DVB-Backend unterscheidet. Jeder Punkt ist in der Dokumentation des Repositories beschrieben.",
    items: [
      {
        tag: "Anbieter",
        title: "Anbieter-nativ statt Tuner-Ersatz",
        body: "ORF on, Joyn AT/DE, Zattoo AT/CH/DE, Teleboy CH, Yallo CH, Xplore TV, simpliTV, Waipu und PŸUR sind in der Registry. Jeder Anbieter hat einen eigenen Adapter mit Sitzung, Manifest und Geo-Regel. Eigene Playlists laufen über denselben Weg.",
      },
      {
        tag: "Rewind",
        title: "Rückspulen über Sendungsgrenzen",
        body: "Catch-up und Rewind-Tiefe werden je Quelle gemessen. Reicht die laufende Quelle nicht weit genug zurück, wechselt der Pool auf die tiefere. Die Leiste im Browser bietet Sprünge bis zur tiefsten Quelle und einen Weg zurück zu Live.",
      },
      {
        tag: "Plex",
        title: "24/7-Sender aus Plex",
        body: "Aus einer Plex-Playlist werden laufende Sender mit Vorschau und Sendeplan. Der Plex-Zustand wird dabei mitgeführt, Kapitel werden als Sendungsgrenzen gelesen. Die Bausteine liegen in apps/channels/plex_*.",
      },
      {
        tag: "Teletext",
        title: "Teletext als Bild und Overlay",
        body: "Teletext-Seiten werden als DVB-Bitmap-Untertitel für Kodi gerendert. Im Web-Player erscheint derselbe Inhalt als Overlay. Die Seiten liefert die API unter /api/teletext.",
      },
      {
        tag: "Spuren",
        title: "Tonspuren und Untertitel",
        body: "DASH- und HLS-Varianten werden mit ihren Tonspuren zusammengeführt. Untertitel kommen als DVB-, Medien- oder gerenderte Teletext-Untertitel an den Client.",
      },
      {
        tag: "DVR",
        title: "Aufnahmen und Regeln",
        body: "Der DVR läuft auf dem Server, mit Aufnahmeplänen, automatischen Regeln und Konfliktauflösung. Verschlüsselte Sender werden als Ciphertext aufgezeichnet, weil der Server nichts anderes hat. Auf dem Client ist die Aufnahme von DRM-Kanälen gesperrt.",
      },
      {
        tag: "Playlists",
        title: "Eigene Playlists",
        body: "M3U per URL oder Datei und Xtream Codes werden eingelesen, mit Vorschau, Gruppenauswahl und Scan. Die Catch-up-Tiefe wird je Sender erfasst, damit Rewind auch für eigene Quellen funktioniert.",
      },
      {
        tag: "Routing",
        title: "Pools und Proxy-Routing",
        body: "Live-Priorität und Rewind-Auswahl sind getrennt, damit ein Sender für beides die passende Quelle nimmt. Fällt eine Quelle aus, greift der Failover. Proxies lassen sich je Anbieter und Rolle setzen – Login, Manifest, Medien, Lizenz.",
      },
      {
        tag: "Clients",
        title: "Kodi und Browser",
        body: "Der native HTSP-Server liefert Timeshift, EPG, DVR und Stream-Profile an Kodi. Der Web-Player nutzt dash.js, hls.js und mpegts.js; DRM läuft im Browser nur über EME, sonst erscheint ein klarer Hinweis. Stock pvr.hts kann DRM-Kanäle nicht selbst starten – dafür gibt es das Companion-Add-on oder IPTV Simple Pro.",
      },
    ],
  },
  how: {
    kicker: "So funktioniert es",
    title: "Ein Pfad vom Anbieter bis zum Gerät",
    lead: "Der Gateway sitzt zwischen Anbieter und Client, weil die Streams geobunden sind, die Lizenz-Endpunkte bestimmte Header verlangen und die Manifest-URLs auf lokale Routen zeigen müssen. Entschlüsselt wird an keiner Stelle dieses Pfades.",
    diagram: {
      providerTitle: "Anbieter",
      providerBody: "Sitzung, Manifest, Lizenzserver",
      gatewayTitle: "StreamCow-Gateway",
      gatewayBody: "hält das Signal zusammen, entschlüsselt nicht",
      lanes: [
        {
          title: "Manifest normalisieren",
          body: "Provider-URLs werden zu lokalen Routen, die Zeitangaben geglättet.",
        },
        {
          title: "Segmente verschlüsselt durchreichen",
          body: "Ciphertext geht unverändert an den Client, ohne Zwischenspeicher für Klartext.",
        },
        {
          title: "Lizenzanfrage durchreichen",
          body: "Challenge und Antwort laufen byteweise durch, ohne Auswertung.",
        },
      ],
      clientTitle: "Kodi oder Browser",
      clientBody: "eigenes DRM-Modul entschlüsselt lokal",
      clientNote: "inputstream.adaptive bzw. EME",
      legendManifest: "Manifest + Metadaten",
      legendCiphertext: "Ciphertext",
      legendLicense: "Lizenz-Request/-Response",
      caption:
        "Datenfluss der Public Edition. Der Server sieht verschlüsselte Segmente und undurchsichtige Lizenz-Bytes.",
    },
    cards: [
      {
        title: "Manifest-Normalisierung",
        body: "Der Gateway holt das Manifest beim Anbieter und schreibt absolute Provider-URLs in lokale Routen um. Die Zeitangaben werden normalisiert, damit der Client ein stimmiges Raster sieht.",
        detail:
          "Die DRM-Signale bleiben erhalten: ContentProtection, cenc:default_KID, cenc:pssh und ms:laurl. Letzteres zeigt auf den Relay, damit der Client ihn ohne Anbieter-Kenntnis findet.",
      },
      {
        title: "Zeitleiste und Rewind",
        body: "Aus timeShiftBufferDepth und dem Catch-up der Quelle entsteht die nutzbare Zeitleiste. Auf dem Segmentraster wird rückwärts gerechnet, wenn eine Zeit vor dem Live-Fenster liegt.",
        detail:
          "Die Tiefe wird pro Quelle gemessen, nicht angenommen. Reicht eine Quelle nicht, wechselt die Wiedergabe über den Quellen-Parameter auf die tiefere.",
      },
      {
        title: "Lizenz-Relay",
        body: "Die Lizenzanfrage des Clients geht byteweise an den Lizenzserver des Anbieters, die Antwort byteweise zurück. Der Relay ergänzt nur die Header und Query-Parameter, die der Anbieter verlangt.",
        detail:
          "Nichts wird gespeichert oder geloggt: kein Schlüssel, keine Challenge, keine Antwort. Im Log stehen Kanal, Anbieter und Ergebnis.",
      },
    ],
  },
  legal: {
    kicker: "Rechtshinweis",
    title: "Was StreamCow nicht tut",
    lead: "Die Public Edition ist gegenüber der privaten Ausgabe an einer Stelle bewusst kleiner: Der Server entschlüsselt nicht. Was daraus folgt, steht hier ohne Umschweife.",
    promises: [
      {
        title: "Kein Widevine-Bruch",
        body: "Im Repository liegt keine CDM, keine .wvd-Gerätedatei und kein gepatchtes ffmpeg. Verwendet wird das unveränderte ffmpeg-Binary ohne Multi-Key-Patch.",
      },
      {
        title: "Keine Schlüssel",
        body: "Es gibt keinen Key-Store, keine KID→Key-Datenbank und keine Schlüssel in der Datenbank oder in Logs. Der Server hat keinen Weg, einen Inhaltsschlüssel zu bilden.",
      },
      {
        title: "Keine Entschlüsselung",
        body: "CENC wird nicht entschlüsselt, und es werden keine Schlüssel extrahiert. Verschlüsselte Segmente gehen unverändert durch den Gateway.",
      },
      {
        title: "Keine Lizenz-Speicherung",
        body: "Der Relay ist transparent und statusfrei: Er reicht Challenge und Antwort als Bytes durch und schreibt keine Payload ins Log. Festgehalten werden Kanal, Anbieter und Ergebnis.",
      },
    ],
    warningTitle: "Grenzen und Verantwortung",
    warning:
      "Die Nutzung kann gegen die Nutzungsbedingungen einzelner Anbieter verstoßen. Die Verantwortung für eine Installation liegt beim Betreiber. StreamCow gewährt keine Rechte an Inhalten, und der Zugang ist nur dort zulässig, wo der Anbieter ihn erlaubt. Zugangsdaten stellt das Projekt nicht bereit.",
    rights:
      "Manche Anbieter binden eine Lizenz an das Gerät, das sie angefragt hat. Kommt die Challenge vom Client statt vom Server, kann der Anbieter den Austausch ablehnen; dann bleibt das Bild aus und der Client zeigt einen Lizenzfehler. DRM-Kanäle sind zudem DASH-only, weil die Anbieter DRM über HLS kaum ausliefern.",
    docsLabel: "DRM-Lieferung im Detail",
    docsHref:
      "https://github.com/matthias1232/streamcow-open/blob/main/docs/drm-delivery.md",
    selfTest:
      "Im Produkt zeigt der DRM-Selbsttest (/api/system/drm-audit) den Zustand: keine Gerätedateien, kein Key-Store, Relay nur mit Metadaten.",
  },
  compare: {
    kicker: "Vergleich",
    title: "Was Tvheadend abdeckt und was hier anders ist",
    lead: "Tvheadend ist ein ausgereiftes DVB-Backend und für Antenne, Kabel und Satellit die naheliegende Wahl. Die Zeilen unten beschreiben, wo StreamCow einen anderen Weg geht – ohne die eine Seite gegen die andere auszuspielen.",
    headers: {
      criterion: "Kriterium",
      streamcow: "StreamCow",
      tvheadend: "Tvheadend",
    },
    rows: [
      {
        criterion: "DVB",
        streamcow: "Kein DVB-Tuner; der Ausgangspunkt sind Anbieter-Sitzungen.",
        tvheadend: "DVB-Kernfunktion über Tuner, Mux und Service.",
      },
      {
        criterion: "IPTV/M3U",
        streamcow: "IPTV und eigene Playlists mit Catch-up-Tiefe je Sender.",
        tvheadend: "IPTV über M3U und Input.",
      },
      {
        criterion: "Anbieter-Logins",
        streamcow: "Neun Anbieter-Adapter mit Login, MFA und Sitzung.",
        tvheadend: "Keine Anbieter-Logins.",
      },
      {
        criterion: "DRM-Durchreichung",
        streamcow: "Relay; entschlüsselt wird auf dem Client.",
        tvheadend: "Keine DRM-Durchreichung; arbeitet mit klaren Streams.",
      },
      {
        criterion: "Rückspulen",
        streamcow:
          "Sendungsübergreifend, Tiefe je Quelle gemessen, Wechsel auf die tiefere Quelle.",
        tvheadend: "Timeshift, soweit die Quelle es hergibt.",
      },
      {
        criterion: "EPG",
        streamcow: "XMLTV und Anbieter-EPG.",
        tvheadend: "EPG über XMLTV.",
      },
      {
        criterion: "Aufnahmen (DVR)",
        streamcow:
          "DVR mit Regeln; DRM-Kanäle werden als Ciphertext aufgezeichnet.",
        tvheadend: "DVR mit Aufnahmeplanung.",
      },
      {
        criterion: "Kodi",
        streamcow:
          "Nativer HTSP-Server, Companion-Add-on für DRM-Kanäle.",
        tvheadend: "pvr.hts.",
      },
      {
        criterion: "Web-Player",
        streamcow: "Eigener Player mit dash.js, hls.js und mpegts.js.",
        tvheadend: "Kein integrierter Web-Player.",
      },
      {
        criterion: "Oberfläche",
        streamcow:
          "Web-GUI in Deutsch und Englisch, helle und dunkle Darstellung.",
        tvheadend: "Klassische Verwaltungsoberfläche.",
      },
    ],
    note: "Stand der Dokumentation; Tvheadend-Funktionen hängen von Version und Add-ons ab.",
  },
  gallery: {
    kicker: "Einblick",
    title: "Ansichten",
    lead: "Die Oberfläche ist in Arbeit. Die drei folgenden Ansichten sind Platzhalter; echte Screenshots folgen, sobald die GUI dafür stabil genug ist.",
    placeholder: "Platzhalter",
    items: [
      {
        title: "Live-Wand",
        caption: "Neutrale Vorschau – echte GUI-Screenshots folgen.",
      },
      {
        title: "Programmführer",
        caption: "Neutrale Vorschau – echte GUI-Screenshots folgen.",
      },
      {
        title: "Kodi-Ansicht",
        caption: "Neutrale Vorschau – echte GUI-Screenshots folgen.",
      },
    ],
  },
  install: {
    kicker: "Installation",
    title: "In drei Schritten zum laufenden Server",
    lead: "Der Server läuft als Container-Stack oder direkt aus dem Quellcode. Die folgenden Schritte beschreiben den Container-Weg; die vollständigen Befehle stehen in deploy/README.md.",
    steps: [
      {
        title: "Container-Stack starten",
        body: "Das Image wird aus dem Repository gebaut und als Podman-Quadlet installiert. Danach übernimmt systemd den Start; die weiteren Dienste liegen als eigene Quadlets daneben.",
        code: `git clone https://github.com/matthias1232/streamcow-open.git
cd streamcow-open
podman build -f deploy/Dockerfile -t localhost/streamcow:local .
sudo install -m 0644 deploy/streamcow.container /etc/containers/systemd/
sudo systemctl daemon-reload
sudo systemctl enable --now streamcow.service`,
        codeLabel: "bash",
        note: "Weitere Quadlets (db, web, htsp, dvr, front) und Umgebungsdateien: deploy/README.md.",
      },
      {
        title: "Plugin in Kodi installieren",
        body: "Das Kodi-Add-on pvr.streamcow kommt aus den GitHub Releases. Nach der Installation werden Serveradresse und Token eingetragen; für DRM-Kanäle kommen inputstream.adaptive und das Companion-Add-on dazu.",
        code: "https://github.com/matthias1232/pvr.streamcow/releases",
        codeLabel: "Release-Seite",
        note: "Noch kein Release veröffentlicht? Dann die Releases-Seite beobachten; der Server läuft unabhängig davon.",
      },
      {
        title: "Anbieter anmelden",
        body: "In der Oberfläche wird der Anbieter gewählt und ein Zugang angelegt – bei Anbietern mit Zwei-Faktor-Anmeldung inklusive MFA. Anschließend werden die Sender übernommen und Kodi verbunden.",
        note: "Zugangsdaten bleiben in der eigenen Installation und gehören nicht ins Repository.",
      },
    ],
    requirementsTitle: "Voraussetzungen",
    requirements: [
      "Podman mit systemd und Quadlet, etwa auf Fedora CoreOS – oder Python 3.11 oder neuer mit ffmpeg im PATH für den Start aus dem Quellcode.",
      "Kodi mit dem Add-on inputstream.adaptive für DRM-Kanäle.",
      "Für DRM im Browser ein sicherer Kontext (https oder localhost) und ein Browser mit Widevine: Chrome oder Edge; Firefox mit installierter CDM; Safari ohne Widevine.",
      "Ports 8247 (HTTP), 8443 (TLS, optional) sowie 9981 und 9982 (HTSP).",
      "Eigene Zugänge bei den Anbietern, deren Sender genutzt werden.",
    ],
    pluginNote: "Server MIT, Kodi-Plugin GPL-2.0. Beide getrennt gepflegt.",
  },
  faq: {
    kicker: "Fragen",
    title: "Häufige Fragen",
    lead: "Die Antworten nennen die Grenzen mit, auch dort, wo sie unbequem sind.",
    items: [
      {
        q: "Ist das rechtlich sicher?",
        a: "StreamCow ist eine Protokoll- und Gateway-Implementierung, kein Rechtevermittler. Ob eine Nutzung zulässig ist, hängt an den Nutzungsbedingungen des Anbieters und am Ort der Nutzung; die Verantwortung trägt der Betreiber. Das Projekt gewährt keine Rechte an Inhalten.",
      },
      {
        q: "Ist das ein Widevine-Bypass?",
        a: "Nein. Im Repository liegt keine CDM, keine .wvd-Datei und kein Code, der Schlüssel extrahiert. Der Server reicht Ciphertext und Lizenz-Bytes durch; die Entschlüsselung passiert im DRM-Modul des Clients.",
      },
      {
        q: "Warum entschlüsselt der Server nicht?",
        a: "Eine Lizenz ist an das CDM-Handle des Geräts gebunden, das sie angefragt hat. Ein Server dazwischen könnte sie nicht sinnvoll weitergeben, ohne Schlüsselmaterial zu halten – genau das schließt die Public Edition aus. Deshalb liegt die Grenze auf dem Gerät.",
      },
      {
        q: "Geoblock und Proxy?",
        a: "Der Gateway führt Medien- und Steuerverkehr über den Ausgang, den der Anbieter erwartet, mit Failover zwischen konfigurierten Proxies. Ob ein Zugang aus deiner Region erlaubt ist, entscheidet der Anbieter.",
      },
      {
        q: "Plex-Pflicht?",
        a: "Nein. Plex wird nur gebraucht, wenn 24/7-Sender aus einer Plex-Playlist kommen sollen. Die Anbieter-Adapter und eigene Playlists funktionieren ohne Plex.",
      },
      {
        q: "Aufnahmen von DRM-Sendern?",
        a: "Der Server zeichnet nur Ciphertext auf. Die Wiedergabe einer solchen Aufnahme braucht wieder eine Lizenz auf dem Client, und das Companion-Add-on sperrt die Aufnahme von DRM-Kanälen auf dem Gerät. Der Server allein kann das nicht verhindern.",
      },
      {
        q: "Welche Hardware?",
        a: "Ein kleiner Linux-Host mit Podman oder mit Python 3.11 und ffmpeg reicht; die Dokumentation nennt Fedora CoreOS als Beispiel. Wichtig sind der Netzwerkausgang für Geoblocking und Proxy-Routing sowie Platz für EPG-Daten und Aufnahmen.",
      },
      {
        q: "Wie Updates?",
        a: "Der Container-Stack wird über systemd und die Quadlets verwaltet; die Deploy-Dokumentation beschreibt Image-Bau, Neustart und den Update-Lauf. Der Quellcode lässt sich per git pull aktualisieren, ein Image-Neubau ist nur nach Änderungen an den Abhängigkeiten nötig.",
      },
      {
        q: "Warum brauche ich für DRM-Kanäle ein Zusatz-Add-on?",
        a: "Stock pvr.hts demuxt den HTSP-Stream selbst und kennt weder Manifest noch Lizenz-URL; es kann inputstream.adaptive nicht starten. Das Companion-Add-on liest die DRM-Metadaten vom Server und startet die Wiedergabe mit Manifest- und Lizenz-URL. Alternativ geht IPTV Simple Pro mit den Eigenschaften aus der Playlist.",
      },
      {
        q: "Was kostet StreamCow?",
        a: "Der Server steht unter MIT, das Kodi-Plugin unter GPL-2.0; das Projekt verlangt kein Entgelt. Kosten entstehen durch Hardware, Strom und die Abos bei den Anbietern.",
      },
    ],
  },
  footer: {
    tagline: "Provider-natives Fernsehen für Kodi und den Browser.",
    columns: [
      {
        title: "Projekt",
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
            label: "Lizenz",
            href: "https://github.com/matthias1232/streamcow-open/blob/main/LICENSE",
          },
        ],
      },
      {
        title: "Dokumentation",
        links: [
          {
            label: "DRM-Lieferung",
            href: "https://github.com/matthias1232/streamcow-open/blob/main/docs/drm-delivery.md",
          },
          {
            label: "Architektur",
            href: "https://github.com/matthias1232/streamcow-open/blob/main/docs/architecture.md",
          },
          {
            label: "Funktionsvergleich",
            href: "https://github.com/matthias1232/streamcow-open/blob/main/docs/features-vs-tvheadend.md",
          },
        ],
      },
      {
        title: "Sprache",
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
    license: "Server: MIT · Kodi-Plugin: GPL-2.0",
    imprint: "Impressum: folgt vor dem öffentlichen Anlauf.",
    madeNote: "Ohne Tracker, ohne Drittanbieter-Fonts.",
  },
} satisfies LandingContent;

export default de;
