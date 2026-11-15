import type { LandingContent } from "./types";

const de: LandingContent = {
  lang: "de",
  meta: {
    title: "StreamCow – dein eigener TV-Server für deine TV-Abos",
    description:
      "StreamCow bringt deine bestehenden TV-Abos, eigene M3U-/Xtream-Playlists und Plex-24/7-Sender in eine Senderliste mit Programmführer, Rückschau und Aufnahmen – selbst betrieben mit Docker.",
    ogTitle: "Dein eigener TV-Server für deine TV-Abos",
    ogSubtitle: "Alle Sender in einer Liste – mit EPG, Rückschau und Aufnahmen. Selbst betrieben mit Docker.",
    locale: "de_DE",
  },
  nav: {
    skip: "Zum Inhalt springen",
    what: "Was ist das?",
    how: "So funktioniert’s",
    devices: "Geräte",
    features: "Funktionen",
    install: "Installation",
    faq: "FAQ",
    menu: "Menü",
    theme: "Dunkelmodus umschalten",
    otherLang: "EN",
    otherLangLabel: "English",
    home: "StreamCow Startseite",
  },
  hero: {
    eyebrow: "TV-Server zum Selbstbetreiben",
    title: "Dein ganzes Fernsehen in einer ruhigen Senderliste.",
    lead:
      "StreamCow ist dein eigener TV-Server für die Abos, die du ohnehin bezahlst. Er bringt Anbieter, eigene Playlists und Plex-24/7-Sender zusammen – mit Programmführer, Rückschau und Aufnahmen, auf dem Fernseher, in Kodi und im Browser.",
    primary: "Mit Docker installieren",
    secondary: "So funktioniert’s",
    points: ["Deine eigenen Abos", "Keine Entschlüsselung auf dem Server", "Kein Tracking"],
    imageAlt: "Eine braun-weiße Kuh auf einer Weide neben einem kleinen Server, der ein Signal an Fernseher, Tablet und Smartphone sendet.",
  },
  sources: {
    title: "Funktioniert mit deinen Konten bei",
    providers: ["waipu.tv", "Zattoo", "Teleboy", "Yallo", "PŸUR", "XploreTV", "simpliTV", "ORF ON", "Joyn"],
    extras: ["M3U-Playlists", "Xtream-Zugänge", "Plex 24/7"],
    note: "Die Namen gehören ihren jeweiligen Inhabern. StreamCow ist ein unabhängiges Projekt und mit keinem Anbieter verbunden.",
  },
  what: {
    kicker: "Was ist StreamCow?",
    title: "Ein Server zu Hause. Eine Liste für alle Geräte.",
    lead:
      "StreamCow meldet sich mit deinen Zugangsdaten bei deinen Anbietern an, sammelt die Sender und baut daraus eine gemeinsame Senderliste mit Programmführer. Deine Geräte sprechen nur mit deinem eigenen Server.",
    points: [
      {
        title: "Alle Quellen in einer Liste",
        body: "Sender deiner Anbieter, eigene M3U- und Xtream-Playlists und Plex-Playlists als 24/7-Sender – sortiert, wie du willst, einmal nummeriert für alle Geräte.",
      },
      {
        title: "EPG, Rückschau und Aufnahmen",
        body: "Ein Programmführer für alle Sender, Rückspulen im laufenden Programm und Aufnahmen – überall dort, wo die Quelle es erlaubt.",
      },
      {
        title: "Läuft auf deiner eigenen Hardware",
        body: "Ein kleiner Linux-Rechner oder eine VM mit Docker genügt. Deine Daten, deine Einstellungen, dein Server.",
      },
    ],
    imageAlt: "Drei Senderquellen fließen in eine gemeinsame Senderliste auf einem Fernseher.",
  },
  how: {
    kicker: "Geschützte Sender",
    title: "Entschlüsselt wird im Player. Nicht auf dem Server.",
    lead:
      "Viele Anbieter schützen ihre Sender mit Widevine. StreamCow spielt sie genauso ab wie die Apps der Anbieter: über das Widevine-Modul des Geräts, auf dem du schaust.",
    steps: [
      {
        title: "Dein Player öffnet den Sender",
        body: "Kodi (mit inputstream.adaptive über das StreamCow-Plugin) oder dein Browser lädt den Stream über StreamCow.",
      },
      {
        title: "Die Lizenzanfrage wird weitergereicht",
        body: "Das Widevine-Modul des Players fragt eine Lizenz an. StreamCow reicht diese Anfrage nur an deinen Anbieter weiter und gibt die Antwort zurück.",
      },
      {
        title: "Dein Gerät spielt ab",
        body: "Nur das Widevine-Modul auf deinem Gerät kann die Lizenz verwenden. Das Video bleibt bis zum Player verschlüsselt.",
      },
    ],
    facts: [
      "Der Server entschlüsselt nichts und speichert keine Inhaltsschlüssel.",
      "Nichts wird umgangen oder „gehackt“ – es wird der normale Wiedergabeweg des Anbieters genutzt.",
      "Verschlüsselte Sender brauchen einen Player mit Widevine: das Kodi-Plugin oder einen Browser.",
    ],
    note: "Du brauchst eigene, aktive Abos. Bitte prüfe in den Bedingungen deines Anbieters, wie du dein Konto nutzen darfst.",
    imageAlt: "Eine Lizenzanfrage wandert vom Fernseher über den kleinen StreamCow-Server zur Cloud des Anbieters.",
  },
  devices: {
    kicker: "Geräte",
    title: "Schau, wo du willst.",
    lead: "Gerät einmal koppeln – danach sind Sender, Programmführer und Aufnahmen einfach da.",
    items: [
      {
        title: "Kodi-Plugin",
        body: "Für nahezu jedes Android-TV-Gerät und jede Box – Fire TV, NVIDIA Shield, Google TV und Android-Boxen – sowie für Windows. Sender, EPG, Rückschau und Aufnahmen direkt in Kodi.",
        badge: "Alle Sender, auch mit Widevine",
        tone: "yes",
      },
      {
        title: "Webplayer im Browser",
        body: "Schau direkt in der StreamCow-Oberfläche am Computer – in einem Browser mit Widevine-Unterstützung, etwa Chrome oder Edge.",
        badge: "Alle Sender, auch mit Widevine",
        tone: "yes",
      },
      {
        title: "VLC und andere M3U-Player",
        body: "Lege eine eigene Senderliste mit dem Filter „nur unverschlüsselt“ oder der VLC-Voreinstellung an. Für verschlüsselte Sender nimmst du das Kodi-Plugin oder den Browser.",
        badge: "Nur unverschlüsselte Sender",
        tone: "partial",
      },
    ],
    imageAlt: "Ein Fernseher mit Streaming-Box, ein Laptop und ein Smartphone zeigen denselben Sender.",
  },
  features: {
    kicker: "Funktionen",
    title: "Alles, was ein ruhiges TV-Setup braucht.",
    lead: "Einmal einrichten, dann grast StreamCow von allein.",
    items: [
      {
        icon: "pool",
        title: "Sender-Pools mit automatischem Wechsel",
        body: "Fasse denselben Sender aus mehreren Quellen zusammen. Fällt eine Quelle aus, wechselt StreamCow zur nächsten. Geräte ohne Widevine bekommen automatisch die beste unverschlüsselte Quelle.",
      },
      {
        icon: "rewind",
        title: "Rückspulen und Rückschau",
        body: "Live-TV pausieren und zurückspulen, verpasste Sendungen ansehen – überall dort, wo die Quelle es anbietet.",
      },
      {
        icon: "guide",
        title: "Programmführer (EPG)",
        body: "Ein EPG für alle Sender – in Kodi, im Webplayer und in deinen Senderlisten.",
      },
      {
        icon: "record",
        title: "Aufnahmen",
        body: "Aufnahmen direkt aus dem Programmführer planen und auf jedem gekoppelten Gerät ansehen.",
      },
      {
        icon: "lists",
        title: "Flexible Senderlisten",
        body: "Beliebig viele Listen mit eigenem Namen und eigener Adresse: DASH oder HLS, alle Sender, nur unverschlüsselt oder nur Widevine – mit Voreinstellungen für gängige Player.",
      },
      {
        icon: "numbers",
        title: "Nummerierungsregeln",
        body: "Eine Regel für alle Geräte, z. B. 1–199 fest, 24/7-Sender ab 200 alphabetisch. Neue Sender werden einsortiert, feste Plätze bleiben reserviert.",
      },
      {
        icon: "refresh",
        title: "Tägliche automatische Aktualisierung",
        body: "Die Senderlisten der Anbieter werden täglich zur gewünschten Uhrzeit aktualisiert – oder sofort per Knopfdruck. Sender verschwinden erst nach einer Wartefrist, nie wegen eines fehlgeschlagenen Logins.",
      },
      {
        icon: "plex",
        title: "Plex-Playlists als 24/7-Sender",
        body: "Die Playlists aller Benutzer deines Plex-Servers werden automatisch zu Sendern, mit Programmführer. Löschst du eine Playlist in Plex, ist auch der Sender weg.",
      },
      {
        icon: "pair",
        title: "Geräte-Kopplung mit Code",
        body: "Ein neues Gerät zeigt einen Code, du bestätigst ihn in der Oberfläche. Ohne Kopplung sieht ein Gerät nichts – keine Sender, kein EPG, keine Streams.",
      },
      {
        icon: "lock",
        title: "Nur HTTPS",
        body: "Selbst signiert, eigenes Zertifikat oder Let’s Encrypt – über TLS-ALPN oder DNS (Cloudflare, Hetzner, deSEC, DuckDNS, AutoDNS), auch mit Wildcard.",
      },
      {
        icon: "globe",
        title: "SmartDNS oder Proxy pro Anbieter",
        body: "Lege pro Anbieterkonto fest, ob es direkt, über einen Proxy oder über einen SmartDNS-Server verbindet – mit Test-Knopf.",
      },
      {
        icon: "box",
        title: "Installation mit Docker",
        body: "Datenbank, Server und HTTPS-Front laufen als Docker-Compose-Dienste. Ein Befehl zum Start.",
      },
    ],
  },
  install: {
    kicker: "Installation",
    title: "In wenigen Schritten startklar.",
    lead: "Du brauchst einen Linux-Rechner mit Docker und Docker Compose, den deine Geräte erreichen.",
    serverTitle: "Server",
    server: [
      {
        title: "StreamCow holen",
        body: "Repository klonen und in den Ordner deploy wechseln.",
        code: "git clone https://github.com/<owner>/streamcow.git\ncd streamcow/deploy",
      },
      {
        title: "Grundwerte setzen",
        body: "Beispieldatei kopieren und Datenbank-Passwort, geheimen Schlüssel und die Adresse deines Servers eintragen.",
        code: "cp .env.example .env\nnano .env   # STREAMCOW_DB_PASSWORD, STREAMCOW_SECRET_KEY, STREAMCOW_PUBLIC_HOST",
      },
      {
        title: "Starten",
        body: "StreamCow baut und startet seine Dienste im Hintergrund.",
        code: "docker compose up -d --build",
      },
      {
        title: "Oberfläche öffnen",
        body: "Verwaltung und Webplayer unter https://<server>:8443 – Geräte verbinden sich mit https://<server>. Dort trägst du Anbieterkonten, Playlists und Plex ein.",
      },
    ],
    pluginTitle: "Kodi-Plugin",
    plugin: [
      {
        title: "ZIP herunterladen",
        body: "Lade das Plugin in der StreamCow-Oberfläche herunter und installiere es in Kodi über „Aus ZIP-Datei installieren“.",
      },
      {
        title: "Server-Adresse eintragen",
        body: "Trage in den Plugin-Einstellungen die Geräte-Adresse deines Servers ein, z. B. https://<server>.",
      },
      {
        title: "Code bestätigen",
        body: "Kodi zeigt einen Kopplungscode. Bestätige ihn in der StreamCow-Oberfläche – Sender und EPG erscheinen sofort.",
      },
    ],
    portsTitle: "Ports",
    ports: [
      { port: "443", body: "Geräte: Kopplung, Senderlisten, EPG, Streams" },
      { port: "8443", body: "Verwaltung und Webplayer" },
    ],
    placeholderNote: "Die Repositories sind noch nicht öffentlich. <owner> ist ein Platzhalter – die endgültigen Adressen folgen hier.",
    copy: "Kopieren",
    copied: "Kopiert",
    imageAlt: "Ein Terminalfenster neben drei gestapelten Containern mit Kuhflecken.",
  },
  faq: {
    kicker: "FAQ",
    title: "Fragen von der Weide",
    items: [
      {
        q: "Brauche ich ein Abo?",
        a: "Ja. StreamCow bringt keine Sender mit. Es nutzt deine eigenen Abos bei den Anbietern, deine eigenen M3U-/Xtream-Playlists und deinen eigenen Plex-Server.",
      },
      {
        q: "Entschlüsselt StreamCow etwas?",
        a: "Nein. Widevine läuft im Player – in Kodi über inputstream.adaptive oder im Browser. Der Server reicht nur die Lizenzanfrage des Players an den Anbieter weiter und sieht das entschlüsselte Video nie.",
      },
      {
        q: "Warum geht VLC nicht bei allen Sendern?",
        a: "VLC und die meisten M3U-Player haben kein Widevine. Sie können nur unverschlüsselte Sender abspielen. Lege eine Senderliste mit dem Filter „nur unverschlüsselt“ oder der VLC-Voreinstellung an; verschlüsselte Sender schaust du über das Kodi-Plugin oder im Browser.",
      },
      {
        q: "Welche Ports braucht StreamCow?",
        a: "Zwei HTTPS-Ports: 443 für Geräte und 8443 für die Verwaltung. Beide lassen sich in der Oberfläche ändern. Für Let’s Encrypt über TLS-ALPN muss Port 443 aus dem Internet erreichbar sein, sonst nimmst du das DNS-Verfahren. Alles andere lauscht nur lokal.",
      },
      {
        q: "Welche Hardware brauche ich?",
        a: "Einen 64-Bit-Linux-Rechner oder eine VM mit Docker und Docker Compose, den deine Geräte im Netz erreichen.",
      },
      {
        q: "Kann ein Fremder meinen Server nutzen?",
        a: "Nicht ohne Kopplung. Bevor ein Gerät in der Oberfläche bestätigt ist, bekommt es keine Sender, kein EPG, keine Aufnahmen und keine Streams.",
      },
      {
        q: "Welche Geräte werden unterstützt?",
        a: "Das Kodi-Plugin läuft auf nahezu jedem Android-TV-Gerät und jeder Box (Fire TV, NVIDIA Shield, Google TV, Android-Boxen) und unter Windows. Dazu gibt es den Webplayer im Browser und Senderlisten für M3U-Player.",
      },
    ],
  },
  footer: {
    tagline: "Dein eigener TV-Server für deine TV-Abos.",
    disclaimer:
      "StreamCow ist ein unabhängiges Projekt. Die Namen der Anbieter sind Marken ihrer Inhaber; es besteht keine Verbindung zu einem Anbieter. StreamCow stellt keine Sender oder Inhalte bereit.",
    privacy: "Diese Website verwendet keine Cookies, kein Tracking und keine externen Ressourcen.",
  },
  notFound: {
    title: "Diese Weide ist leer.",
    body: "Die gesuchte Seite gibt es nicht – oder sie ist auf eine andere Weide gezogen.",
    back: "Zur Startseite",
  },
};

export default de;
