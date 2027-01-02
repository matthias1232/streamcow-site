import { isoReady, released, umamiId } from "./release";
import { ifLikely, platformNames, usedOn } from "./platforms";
import { backupLines, vmBackupLines } from "../installer";
import type { LandingContent } from "./types";

const de: LandingContent = {
  lang: "de",
  zoom: "Bild vergrößern",
  play: "Video abspielen",
  pause: "Video anhalten",
  close: "Schließen",
  meta: {
    title: "Tvheadend-Alternative mit vollem Kodi-Support | StreamCow",
    description:
      "TV-Abos, M3U, Xtream Codes und Plex in Kodi: eigenes PVR-Plugin mit Rewind-Leiste, Werbeerkennung, Archiv im Programm, Videotext, Untertiteln, HLS und DASH.",
    ogTitle: "Die Tvheadend-Alternative mit vollem Kodi-Support.",
    ogSubtitle: "TV-Abos, M3U, Xtream Codes und Plex in einer Senderliste. Mit eigenem PVR-Plugin für Kodi, dazu Browser und IPTV-Apps.",
    locale: "de_DE",
  },
  nav: {
    skip: "Zum Inhalt springen",
    assistant: "KI",
    compare: "Vergleich",
    providers: "Anbieter",
    plex: "Plex",
    kodi: "Kodi",
    web: "Browser",
    pool: "Ausfallschutz",
    recording: "Aufnahmen",
    install: "Installation",
    faq: "Fragen",
    menu: "Menü",
    theme: "Dunkelmodus umschalten",
    language: "Sprache",
    home: "StreamCow Startseite",
  },
  hero: {
    title: "Die Tvheadend-Alternative mit vollem Kodi-Support.",
    lead: "TV-Abos, M3U-Playlists, Xtream Codes und Plex in einer Senderliste, ganz ohne Tuner. In Kodi schaust du mit einem eigenen PVR-Plugin, das genau dafür optimiert ist. Im Browser und in IPTV-Apps geht es auch.",
    primary: "In Aktion sehen",
    secondary: "Was das Kodi-Plugin kann",
    compare: "Vergleich mit Tvheadend",
    features: { title: "Was das Kodi-Plugin mitbringt", items: [{ to: "rewind", label: "Rewind-Leiste" }, { to: "ad-breaks", label: "Werbeerkennung" }, { to: "archive", label: "Archiv im Programm" }, { to: "teletext", label: "Videotext" }, { to: "subtitles", label: "Untertitel" }, { to: "audio", label: "Tonspuren" }, { to: "formats", label: "HLS und DASH" }, { to: "own-sources", label: "Xtream Codes" }, { to: "recording", label: "Nachträglich aufnehmen" }] },
    status: released
      ? "Quelloffen und kostenlos, unter MIT-Lizenz."
      : "Der Quellcode ist noch nicht öffentlich. Die Freigabe wird hier angekündigt.",
    devices: `Das Kodi-Plugin ist im Einsatz auf ${usedOn("de")}.`,
    imageAlt: "Eine braun-weiße Kuh steht nachts auf einer Blumenwiese und schaut zu einem Bogen aus leuchtenden Fernsehern am Himmel.",
    assistant: { text: "Neu: Dein KI-Assistent richtet alles ein.", link: "So geht’s" },
  },
  tvheadend: {
    title: "Wie Tvheadend. Nur für Fernsehen aus dem Internet.",
    lead: "Ein eigener Server, eine Senderliste, Programm und Aufnahmen in Kodi: Das Prinzip kennst du. Bei StreamCow kommen die Sender aus Streaming-Abos, Playlists und Plex statt aus Antenne, Kabel und Satellit.",
    knownTitle: "Das kennst du schon",
    known: [
      "Feste Kanalnummern, Gruppen und Favoriten",
      "Mehrere Quellen je Sender, mit Priorität",
      "Programm von der Quelle und aus XMLTV",
      "Timer und Serienregeln",
      "Benutzer, Rechte und Gerätelimits",
      "PVR-Add-on für Kodi",
    ],
    newTitle: "Das kommt dazu",
    items: [
      { title: "Zurück vor das Einschalten", body: "Das Rückspulfenster kommt von der Quelle. Du schaltest mitten in den Film und siehst ihn trotzdem von vorn." },
      { title: "Werbung in der Rewind-Leiste", body: "Werbeblöcke sind lila markiert, sofern einer deiner Anbieter die Schnittmarken des Senders liefert." },
      { title: "Archiv direkt im Programm", body: "Punkte zeigen an der Sendung, ob du sie noch ansehen oder nachträglich aufnehmen kannst." },
      { title: "Anmeldung beim Anbieter", body: "Joyn, ORF ON, waipu.tv, Zattoo und weitere sind eingebaut, ohne Umweg über eine M3U-Datei." },
      { title: "HLS, DASH und Xtream Codes", body: "Alles wird ein normaler Sender, mit Nummer, Programm und Ausfallschutz." },
      { title: "Player gleich im Plugin", body: "Senderliste, Programm und Player sind ein Add-on und auf den Server abgestimmt." },
    ],
    honest: "Bleib bei Tvheadend, wenn du einen Tuner nutzt oder Radiosender und HTSP-Apps brauchst. Das kann StreamCow nicht.",
    links: { compare: "Alle Punkte im Vergleich", guide: "So steigst du um" },
  },
  api: {
    title: "Alles geht auch per API.",
    lead: "Die Verwaltung im Browser und dein KI-Assistent nutzen dieselbe offene Schnittstelle. Was du dort einstellst, kannst du auch aus eigenen Skripten und Programmen steuern.",
    shots: [
      { img: "api-swagger", title: "Swagger UI: gleich ausprobieren", body: "Funktion aufklappen, Werte eintragen, ausführen.", alt: "Swagger UI von StreamCow: Die Funktion „Timer sofort aufnehmen“ ist aufgeklappt, mit Eingabefeld, blauem Knopf „Ausführen“ und Beispielantwort." },
      { img: "api-redoc", title: "ReDoc: in Ruhe nachlesen", body: "Mit Suche und fertigen Beispielen zum Kopieren.", alt: "ReDoc von StreamCow: links die Bereiche, in der Mitte die Funktion „Timer sofort aufnehmen“, rechts Beispiele für cURL, Python, JavaScript und weitere Sprachen." },
    ],
    points: [
      { title: "Schon eingebaut", body: "Swagger UI und ReDoc kommen von deinem eigenen Server und gehen auch ohne Internet. Es gibt sie auf Deutsch, Englisch und Spanisch." },
      { title: "Beispiele für 14 Sprachen und Werkzeuge", body: "Von cURL und Bash über Python, JavaScript, PHP und Go bis PowerShell. Die Adresse deines Servers steht schon drin." },
      { title: "Offener Standard", body: "Die ganze Schnittstelle ist nach OpenAPI 3.1 beschrieben. Lade die Datei herunter und erzeuge daraus einen Client für deine Sprache." },
      { title: "Nur mit Anmeldung", body: "Die API gehört zur Verwaltung. Ohne Anmeldung gibt es keinen Zugriff, und jeder darf nur, was seine Rolle erlaubt." },
    ],
    docs: "Mehr zur API in der Dokumentation",
  },
  demo: {
    title: "Einmal durchzappen, bitte.",
    lead: "Abos, Playlists und Plex fühlen sich an wie ein Fernseher: Taste drücken, nächster Sender, Bild da. Das ist echtes Kodi mit pvr.streamcow, live mitgeschnitten.",
    video: {
      name: "zap",
      alt: "Bildschirmaufnahme aus Kodi: Es wird durch fünf Sender geschaltet, von der Torhüterin über die Detektivin, die Astronautin und die Köchin bis zum Rockkonzert.",
      caption: "Aufnahme ohne Schnitt aus Kodi 21. Die Sender sind erfunden, das Umschalten nicht."
    },
    points: [
      {
        title: "Umschalten",
        body: "Hoch, runter oder Kanalnummer, quer durch alle Quellen."
      },
      {
        title: "Sofort im Bild",
        body: "Sendername, Nummer und laufende Sendung stehen beim Wechsel im Banner."
      },
      {
        title: "Quelle weg?",
        body: "StreamCow macht mit der nächsten Quelle weiter, die den Sender auch hat."
      }
    ],
    speed: {
      title: "Schnell, weil Plugin und Server zusammenspielen.",
      lead: "Sender, Programm und Player stecken in einem einzigen Add-on und sind auf unseren Server abgestimmt. Beim Umschalten muss deshalb kaum etwas aufeinander warten.",
      lanes: ["Eins nach dem anderen", "So macht es pvr.streamcow"],
      rows: ["Sender öffnen", "Lizenz", "Bild", "Ton"],
      caption: "Vereinfacht, nicht maßstäblich. Wie schnell das Bild da ist, hängt auch von Anbieter, Gerät und Leitung ab.",
      points: [
        { title: "Player eingebaut", body: "Der Player für DASH und HLS steckt im Plugin. Er basiert auf Kodis inputstream.adaptive und ist für schnelles Umschalten angepasst." },
        { title: "Nachbarn liegen bereit", body: "Während du schaust, bereitet der Server die Sender davor und danach vor, soweit der Anbieter das zulässt." },
        { title: "Der alte Sender bremst nicht", body: "Er wird im Hintergrund geschlossen, während der neue schon startet." },
        { title: "Programm ohne Wartezeit", body: "Der Programmführer liegt auf dem Gerät. Nachgeladen wird nur, was sich geändert hat." },
      ],
    },
  },
  assistant: {
    title: "Sag einfach, was du willst.",
    lead: "StreamCow hat einen MCP-Server eingebaut. Damit bedient dein KI-Assistent die ganze Verwaltung: Er sucht, sortiert und richtet ein, du liest mit und sagst Ja.",
    talks: [
      { say: "Räum meine Senderliste auf. Doppelte zusammenlegen, Sport und Kinder in eigene Gruppen, bestes Bild zuerst.", does: "Ordnet freie Sender zu, legt Dubletten zusammen, bildet Gruppen, nummeriert neu und sortiert die Quellen nach Bildqualität." },
      { say: "Bei einigen Sendern fehlt das Programm. Besorg es.", does: "Findet die Lücken, sucht die Sender bei den Anbietern in easyEPG, fügt sie dort hinzu und ordnet sie zu." },
      { say: "Bau mir aus Plex einen Sender mit Krimiserien der 90er, die sich abwechseln.", does: "Durchsucht deine Mediathek nach Genre und Jahr, stellt die Folgen zusammen und legt den 24/7-Sender an." },
      { say: "Anmeldung bei Joyn über den Proxy in Österreich, das Video direkt.", does: "Legt den Proxy an, testet ihn und weist ihn nur der Anmeldung zu." },
    ],
    points: [
      { title: "Senderliste", body: "Suchen, umbenennen, zusammenlegen, gruppieren, nummerieren. Hunderte Sender in einem Auftrag." },
      { title: "Quellen und Reihenfolge", body: "Welcher Anbieter zuerst spielt, für alle Sender oder für einen einzelnen. Auch nach gemessener Bildqualität." },
      { title: "Programm und Videotext", body: "Fehlende Sender in easyEPG und deinen XMLTV-Quellen finden, hinzufügen und zuordnen. Beim Videotext Quelle, Treffer und Reihenfolge wählen." },
      { title: "Plex", body: "Nach Genre, Jahrgang, Studio, Altersfreigabe und Länge suchen. 24/7-Sender bauen und später ändern." },
      { title: "Proxys und DNS", body: "Anlegen, testen und zuweisen, je Anbieter, je Zugang und getrennt nach Anmeldung, Manifest, Video und Lizenz." },
      { title: "Anbieter", body: "Zugang anlegen, Code nachreichen, Sender laden. Playlists und Xtream-Quellen auch." },
      { title: "Zuschauer und Pakete", body: "Konten anlegen, Pakete schnüren und vergeben, Geräte koppeln: „Kopple Annas Box, der Code ist …“ genügt." },
      { title: "Alles Übrige", body: "Aufnahmen planen, Protokolle lesen, Zertifikate, Statistik, Einstellungen. Was die Verwaltung kann, kann auch er." },
    ],
    setup: {
      title: "In drei Schritten verbunden",
      steps: [
        { title: "Token anlegen", body: "In der Oberfläche unter MCP einen Namen eintragen und auf Token anlegen klicken." },
        { title: "Beim Assistenten eintragen", body: "Die Oberfläche zeigt den fertigen Eintrag mit deiner Adresse und deinem Token. Hier als Muster:" },
        { title: "Loslegen", body: "Schreib, was du brauchst. Fünf fertige Aufträge bringt der Server mit, etwa Senderliste aufräumen und Programm ergänzen." },
      ],
      client: "Assistent wählen",
      terminal: "Im Terminal ausführen",
      file: "Eintragen in {file}",
      note: "Viele Assistenten lehnen selbst signierte Zertifikate ab. Dann hilft ein Zertifikat von Let’s Encrypt oder die Verbindung über SSH, ganz ohne Token.",
    },
    safeTitle: "Du behältst die Zügel",
    safe: [
      "In StreamCow ist kein KI-Dienst und kein API-Key hinterlegt. Welches Modell arbeitet, bestimmt dein Assistent.",
      "Ein Token kann nie mehr als dein Konto. Auf Wunsch darf es nur lesen.",
      "Große Änderungen lassen sich vorher als Vorschau ansehen.",
      "Jede Änderung steht im Protokoll, und ein Token widerrufst du mit einem Klick.",
    ],
    shot: { img: "mcp", title: "Token anlegen, Eintrag kopieren, fertig", body: "Die Seite MCP kennt das Format von Claude Code, OpenCode, Codex, Cursor und VS Code.", alt: "Seite MCP der Oberfläche: Formular für ein neues Token und die fertige Einrichtung für Claude Code." },
    guide: "Mehr über den MCP-Server",
    docs: "Anleitung in der Doku",
  },
  providers: {
    title: "Joyn, ORF ON, waipu.tv, Zattoo, o2 TV, blue TV und viele mehr. In einer Liste.",
    lead: "Du meldest dich mit deinem eigenen Konto an, StreamCow holt Sender und Programm. Danach zählt nur noch, was läuft, und nicht mehr, in welcher App. Anbieter mit dem Hinweis „über Telerising-Add-on“ richtest du im mitgelieferten Telerising ein, die Sender stehen danach genauso in deiner Liste.",
    points: [
      {
        title: "Zurückspulen",
        body: "So weit, wie der Anbieter es hergibt: bei manchen Stunden, bei anderen Tage."
      },
      {
        title: "Programm inklusive",
        body: "Der Programmführer kommt mit und wird mit weiteren Quellen ergänzt."
      },
      {
        title: "Springt füreinander ein",
        body: "Gibt es einen Sender bei mehreren Anbietern, übernimmt beim Ausfall der nächste."
      },
      {
        title: "Eigener Netzwerkweg",
        body: "Direkt, über Proxy oder SmartDNS, für jeden Anbieter einzeln."
      }
    ],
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
    viaTelerising: "über Telerising-Add-on",
    others: {
      title: "Weitere Länder",
      names: { lu: "Luxemburg", nl: "Niederlande", ie: "Irland", mc: "Monaco", mt: "Malta", cy: "Zypern", us: "USA" },
    },
    rewind: "Zurückspulen: rund",
    text: {
      title: "Untertitel, Videotext und Werbung mit dem Kodi-Plugin",
      body: "Untertitel wählst du im Player, der Videotext öffnet sich über dem Sender. Beides hängt vom Sender ab, denn nicht jeder bietet es an. Videotext schaltest du auf dem Server ein. Werbeblöcke zeigt die Rewind-Leiste farbig, wenn einer deiner Anbieter die Schnittmarken des Senders mitliefert.",
      inKodi: "Im Kodi-Plugin",
      subtitles: "Untertitel",
      teletext: "Videotext",
      depends: "je nach Sender",
      fromTeletext: "einige Sender, aus dem Videotext",
      ads: "Werbung in der Rewind-Leiste",
      adsState: { marks: "ja, je nach Sender", none: "nein, der Anbieter meldet sie nicht", unknown: "noch nicht geprüft" },
    },
    open: "Unverschlüsselt, läuft auch in VLC",
    widevine: "Widevine: Kodi oder Browser",
    partners: {
      title: "Telerising und easyEPG sind schon drin.",
      lead: "Zwei Projekte aus der Kodinerds-Community, vorinstalliert und voreingerichtet im StreamCow-Image. Die offiziellen Builds kommen unverändert von GitHub.",
      items: [
        {
          title: "Telerising",
          body: "Der Weg zu vielen weiteren TV-Anbietern.",
          points: ["Anbieter in Telerising hinzufügen, Sekunden später stehen die Sender in StreamCow", "Ändern und löschen gleicht sich genauso von selbst ab", "Jeder Anbieter wird eine eigene Quelle: mit Priorität, Ausfallschutz und Rückschau"],
          shot: { img: "telerising", title: "Telerising", body: "Hier meldest du dich bei deinem Anbieter an.", alt: "Telerising-Oberfläche mit eingerichtetem Anbieter Teleboy, Status OK.", lang: "en" },
        },
        {
          title: "easyEPG",
          body: "Das Programm für Sender, die keines mitbringen.",
          points: ["Holt Programmdaten aus vielen Quellen, von TV Spielfilm bis Swisscom", "StreamCow liest das Ergebnis automatisch ein", "Auf Knopfdruck neu laden"],
          shot: { img: "easyepg", title: "easyEPG", body: "Sender auswählen, Programm holen.", alt: "easyEPG lite mit Senderliste, das Programm wird gerade geladen.", lang: "en" },
        },
      ],
      extend: { title: "Wir legen noch etwas drauf", body: "StreamCow erweitert die Telerising-Einbindung. Was Telerising nicht liefert, etwa Untertitel, Audiodeskription, weitere Bildstufen oder Vorschaubilder, fragt StreamCow selbst ab und ergänzt es, wenn die Quelle es hergibt. Mit Teleboy ist das geprüft." },
      shots: [
        { img: "trcard", title: "So erscheint er in StreamCow", body: "Der Anbieter aus Telerising mit Zustand, Sendern und Rückschau. Hier Teleboy mit 319 übernommenen Sendern.", alt: "Provider-Seite von StreamCow: Karte des eingebauten Telerising mit dem Anbieter Teleboy, Status OK." },
        { img: "services", title: "Alles unter Einstellungen > Dienste", body: "Starten, anhalten, abschalten, Passwort und API-Code ändern. Laufende Sender überbrückt StreamCow.", alt: "Reiter Dienste mit Telerising und easyEPG, beide laufen." },
      ],
      thanks: "Danke an sunsettrack4 und DEvmIb für beide Projekte. Fragen dazu und Neuigkeiten findest du im Kodinerds-Forum.",
      original: "Originalprojekt",
      forum: "Kodinerds-Forum",
    },
    extrasTitle: "Dein Anbieter fehlt? Bring ihn mit.",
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
    note: "Die Auswahl entwickelt sich laufend weiter. Rückspulzeiten sind Messwerte aus der Entwicklung und können je Sender und Abo abweichen. Welche Sender du siehst, bestimmt dein Abo. Namen und Logos gehören ihren Inhabern; StreamCow ist unabhängig und mit keinem Anbieter verbunden.",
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
      alt: "Kodi-Programmführer mit drei 24/7-Sendern aus Plex mit Folgen und Filmen."
    }
  ],
    points: [
      { title: "Einschalten wie Live-TV", body: "Du landest mitten in der laufenden Folge, genau dort, wo der Sender gerade ist. Kein Aussuchen, kein „Noch eine Folge?“." },
      { title: "Programmführer inklusive", body: "StreamCow rechnet aus den Laufzeiten einen Sendeplan mit Titeln und Uhrzeiten. Verpasstes holst du über die Rückschau nach, ab Werk bis zu 14 Tage." },
      { title: "Pflegt sich selbst", body: "Neue Folge in der Playlist? Der Sender übernimmt sie nach der laufenden Sendung. Playlist gelöscht? Sender weg. Das gilt für alle Benutzer deines Plex-Servers." },
      { title: "Auf jedem Gerät", body: "Ausgeliefert als DASH und HLS, mit Tonspuren und Untertiteln, in Kodi, im Browser und in IPTV-Apps." },
    ],
    savingTitle: "Traffic nur, wenn jemand schaut",
    saving: "Ein klassischer Dauersender streamt auch nachts um vier ins Leere. StreamCow hält nur den Sendeplan und einen kleinen Index der nächsten Folgen bereit. Erst wenn ein Gerät einschaltet, entstehen DASH- oder HLS-Segmente ab der richtigen Stelle. Schaltet das letzte ab, stoppt der Stream kurz darauf. So kannst du viele Sender anlegen, ohne dass sie Leitung und Plex-Server dauerhaft belasten.",
  },
  kodi: {
    title: "Voller Kodi-Support. Mit eigenem, optimiertem PVR-Plugin.",
    lead: "StreamCow läuft auch im Browser und in IPTV-Apps, am meisten holst du aber mit Kodi heraus. Server und Plugin pvr.streamcow entstehen zusammen, deshalb kann Kodi hier Dinge, die du sonst vom Fernseher oder Receiver kennst. Alle Bilder sind echte Aufnahmen aus Kodi 21, nur die Sender sind erfunden.",
    overview: {
      title: "Das steckt alles drin",
      groups: [
        {
          title: "Zurückspulen und Archiv",
          items: [
            { to: "rewind", title: "Rewind-Leiste", body: "Zeitleiste unter dem laufenden Bild, auch zurück vor das Einschalten." },
            { to: "ad-breaks", title: "Werbeerkennung", body: "Werbeblöcke in Lila, mit der Uhrzeit, wann die Sendung weitergeht." },
            { to: "archive", title: "Archiv im Programm", body: "Du siehst gleich an der Sendung, ob sie noch abrufbar ist." },
            { to: "recording", title: "Nachträglich aufnehmen", body: "Auch wenn die Sendung schon vorbei ist, bei unverschlüsselten Quellen." },
          ],
        },
        {
          title: "Bild, Ton und Text",
          items: [
            { to: "subtitles", title: "Untertitel", body: "Als Spur im Player, farbig nach Sprecher, wenn die Quelle es liefert." },
            { to: "audio", title: "Tonspuren", body: "Alle Spuren der Quelle im Player, Dolby oder Stereo als Vorgabe." },
            { to: "teletext", title: "Videotext", body: "Mit Seitenwahl, Links und laufender Uhr, während der Sender weiterläuft." },
            { to: "hdcp", title: "Passend zum Bildschirm", body: "Unter Android misst das Plugin Widevine und HDCP, der Server wählt danach die Quelle." },
          ],
        },
        {
          title: "Quellen und Formate",
          items: [
            { to: "formats", title: "HLS und DASH", body: "Der Player dafür ist eingebaut, auch für Widevine-Sender." },
            { to: "own-sources", title: "Xtream Codes und M3U", body: "Auf dem Server eintragen, in Kodi schauen. Archivangaben kommen mit." },
            { to: "plex", title: "24/7-Sender aus Plex", body: "Aus einer Playlist wird ein Sender mit eigenem Programm." },
            { to: "source", title: "Quelle im Blick", body: "Rechts oben stehen Anbieter und Rückspultiefe des Senders." },
          ],
        },
        {
          title: "Bedienung und Betrieb",
          items: [
            { to: "channels", title: "Sender, Timer, Aufnahmen", body: "Alles in Kodis TV-Bereich, mit Gruppen, Favoriten und Fortsetzen." },
            { to: "connection", title: "Qualität und Verbindungstest", body: "Messen, Empfehlung übernehmen, weiterschauen. Von 240p bis 8K." },
            { to: "live", title: "Läuft von selbst weiter", body: "Hängt ein Sender, öffnet ihn das Plugin neu, notfalls über eine andere Quelle." },
            { to: "pairing", title: "Koppeln und Updates", body: "QR-Code statt Passwort. Updates kommen vom eigenen Server, nie mitten in der Sendung." },
          ],
        },
      ],
    },
    languages: {
      title: "Spricht Deutsch, Englisch und Spanisch",
      body: "Das ganze Plugin samt Rewind-Leiste folgt der Sprache, die du in Kodi eingestellt hast.",
      shots: [
        { img: "r-lang", lang: "de", title: "Deutsch", body: "Dieselbe Rewind-Leiste, Kodi auf Deutsch gestellt.", alt: "Rewind-Leiste in Kodi, Beschriftung auf Deutsch." },
        { img: "r-lang", lang: "en", title: "English", body: "Dieselbe Rewind-Leiste, Kodi auf Englisch gestellt.", alt: "Rewind-Leiste in Kodi, Beschriftung auf Englisch." },
        { img: "r-lang", lang: "es", title: "Español", body: "Dieselbe Rewind-Leiste, Kodi auf Spanisch gestellt.", alt: "Rewind-Leiste in Kodi, Beschriftung auf Spanisch." },
      ],
    },
    highlights: {
      rewind: {
        title: "Die Rewind-Leiste. Zurück, bis die Kuh wieder lacht.",
        lead: "Ein Druck nach links, und unter dem laufenden Bild erscheint die ganze Sendung als Zeitleiste. Du siehst, wo du bist, wohin du springst, wo Werbung lief und wie weit es überhaupt zurückgeht.",
        video: {
          name: "rewind",
          alt: "Bildschirmaufnahme aus Kodi: Die Rewind-Leiste geht auf und zeigt die Werbeblöcke farbig. Die Zielmarke wandert zurück in die Werbung, hält an deren Ende, springt dann zum Anfang der vorherigen Sendung und die Wiedergabe setzt dort fort.",
          caption: "Leiste öffnen, Werbung erkennen, Ziel wählen, OK. Echte Aufnahme aus Kodi."
        },
        keysTitle: "So bedienst du sie",
        keys: [
          [
            "◀ ▶",
            "Ziel um 10 Sekunden verschieben. Gedrückt halten beschleunigt: 30 Sekunden, dann 1, 2, 5, 10, 30 und 60 Minuten."
          ],
          [
            "▲",
            "Zum Anfang der Sendung. Noch einmal: zur Sendung davor."
          ],
          [
            "▼",
            "Zur nächsten Sendung."
          ],
          [
            "OK",
            "Springen. Ohne Taste passiert das nach anderthalb Sekunden von selbst."
          ],
          [
            "■",
            "Zurück zu Live."
          ]
        ],
        points: [
          "Hält an jeder Sendungsgrenze an, damit du den Anfang nicht überspringst",
          "Reicht über die ganze Rückspultiefe, auch über die laufende Sendung hinaus",
          "Geht auch mit dem Mausrad, „Zurück“ bricht ab"
        ],
        shots: [
          {
            img: "r-open",
            title: "Ziel wählen",
            body: "Weiß ist die Wiedergabe, Gelb das Ziel, Rot ist Live, Lila ist Werbung.",
            alt: "Rewind-Leiste mit Wiedergabezeit, gelber Zielmarke, Schrittweite, lila Werbeblöcken und Anfang des Rückspulfensters."
          },
          {
            img: "r-start",
            title: "▲ Sendungsanfang",
            body: "Ein Druck, und das Ziel steht auf der ersten Minute.",
            alt: "Rewind-Leiste, die Zielmarke steht ganz links am Anfang der Sendung."
          },
          {
            img: "r-prev",
            title: "▲ ▲ Sendung davor",
            body: "Weiter zurück, ohne das Programm zu öffnen.",
            alt: "Rewind-Leiste zeigt die vorherige Sendung mit ihrer Anfangszeit."
          }
        ],
        ads: {
          title: "Werbeerkennung: Du siehst den Block, bevor du landest.",
          lead: "Lila Balken zeigen, wann im Sender Werbung lief. Steht das Ziel in einem Block, sagt dir die Leiste, bis wann er dauert.",
          points: [
            "► gedrückt halten: Das Ziel stoppt am Ende der Werbung, die Sendung geht genau dort weiter",
            "Die Zeiten stammen aus den Schnittmarken der Sender, nicht aus einer Schätzung am Bild",
            "Nur eine Anzeige: StreamCow schneidet nichts heraus und springt nicht von selbst",
            "Klappt bei Sendern, für die einer deiner Anbieter Marken liefert, derzeit Joyn oder xploreTV"
          ],
          shots: [
            { img: "r-ads", title: "Mitten in der Werbung", body: "Die Leiste nennt das Ende des Blocks auf die Sekunde.", alt: "Rewind-Leiste in Kodi mit lila Werbeblöcken, die gelbe Zielmarke steht in einem Block, darüber „Werbung bis“ mit Uhrzeit." },
            { img: "r-adend", title: "► Ende der Werbung", body: "Hier hält das Ziel an. OK, und die Sendung läuft weiter.", alt: "Rewind-Leiste in Kodi, die Zielmarke steht am rechten Rand eines lila Werbeblocks, darüber „Ende der Werbung“." }
          ],
          links: { providers: "Welcher Anbieter Marken liefert", guide: "Mehr zu Timeshift und Werbung in Kodi" }
        },
      },
      archive: {
        title: "Das Programm weiß, was noch im Archiv liegt.",
        lead: "Blättere zurück, so weit die Quelle reicht. StreamCow gleicht die Sendungen mit dem Archiv deiner Anbieter ab und zeigt gleich im Programm, was noch geht.",
        legend: [
          { kind: "watch", title: "Grün: noch ansehbar", body: "Öffnen, „Sendung ansehen“ wählen, und sie läuft von Anfang an." },
          { kind: "record", title: "Blau: noch aufnehmbar", body: "Auch nach dem Ende, wenn eine unverschlüsselte Quelle sie bietet." },
          { kind: "locked", title: "Rot mit Schloss: nicht mehr da", body: "Keine deiner Quellen bietet sie noch an. Der Grund steht dabei." },
        ],
        points: [
          "Ist die Sendung zu Ende, geht es mit der nächsten weiter",
          "Klappt auch mit ▲ in der Rewind-Leiste, ohne das Programm zu öffnen",
          "Bei einigen Sendern zeigt erst der Abruf, ob es die Sendung gibt. Danach ist auch sie markiert",
        ],
        shots: [
          {
            img: "guide",
            title: "Programm heute",
            body: "Die Punkte zeigen, was noch geht.",
            alt: "Kodi-Programmführer mit grünen und blauen Punkten an den Sendungen."
          },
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
          },
        ],
      },
      teletext: {
        title: "Videotext. Seite 100 lebt.",
        lead: "Ein Knopf in der Player-Leiste öffnet den Videotext, der Sender läuft dahinter weiter. Alles wie am Fernseher, nur dass die Seiten hier aus dem Internet kommen.",
        video: {
          name: "teletext",
          alt: "Bildschirmaufnahme aus Kodi: Über einem laufenden Sender öffnet sich Videotextseite 100 des erfundenen StallText. Danach werden die Seiten 200 mit Fußballergebnissen und 101 mit Nachrichten aufgerufen, dann ist wieder das Fernsehbild zu sehen.",
          caption: "Öffnen, Seite 200 tippen, Seite 101 tippen, zurück zum Bild. Echte Aufnahme aus Kodi, der Videotext ist erfunden."
        },
        keysTitle: "So blätterst du",
        keys: [
          ["1 0 1", "Drei Ziffern, und die Seite ist da."],
          ["▲ ▼", "Nächste und vorige Seite."],
          ["◀ ▶", "Unterseiten, falls es welche gibt."],
          ["OK", "Links der Seite oder Seitennummer eingeben. So geht es auch ohne Zifferntasten, etwa am Fire TV."],
        ],
        points: [
          "Die Uhr läuft mit, geänderte Seiten erscheinen von selbst",
          "Farbtasten führen zu den Links der Seite",
          "Für Sender mit passender Online-Quelle, einmal auf dem Server einschalten",
        ],
        subs: {
          title: "Untertitel, die mitkommen.",
          lead: "Du wählst sie im Player wie jede andere Spur. Live, in der Rückschau und bei deinen Plex-Sendern.",
          points: [
            "Farbig nach Sprecher, wenn die Quelle es liefert",
            "Nach dem Zurückspulen sofort wieder da",
            "Bild und Ton warten nicht, während Untertitel laden",
            "Hat die Quelle keine passende Spur, nimmt StreamCow sie bei einigen Sendern aus dem Videotext",
          ],
        },
        still: { img: "teletext", title: "Videotext", body: "Startseite mit Links zu den Themen.", alt: "Videotextseite 100 des erfundenen StallText mit Kuhkopf aus Blockgrafik." },
        shot: { img: "subs", title: "Untertitel", body: "Im Player eingeschaltet, mitten im Film.", alt: "Filmszene mit Untertitel in Kodi." },
      },
      audio: {
        title: "Tonspuren: Du hast die Wahl.",
        lead: "Schickt die Quelle mehrere Spuren mit, etwa Originalton oder Audiodeskription, stehen sie alle im Player.",
        points: [
          "Automatisch startet Dolby nur, wenn deine Anlage es ausgibt, sonst Stereo",
          "Oder du legst Dolby oder Stereo in den Plugin-Einstellungen fest",
          "Gilt live und in der Rückschau",
        ],
      },
      formats: {
        title: "HLS, DASH, Xtream Codes. In Kodi einfach Sender.",
        lead: "Was die Quelle schickt, muss dich nicht kümmern. Du trägst sie einmal auf dem Server ein, danach steht alles in derselben Senderliste.",
        items: [
          { title: "DASH", body: "Die Vorgabe im Plugin, mit Widevine auf Geräten, die es können." },
          { title: "HLS", body: "Mit denselben Spuren. Umschalten geht in den Plugin-Einstellungen." },
          { title: "Xtream Codes", body: "Server, Benutzer, Passwort. Meldet der Zugang ein Archiv, geht auch die Rückschau." },
          { title: "M3U", body: "Per Link oder Datei, mit Gruppenfilter und Rückschau-Angaben." },
          { title: "MPEG-TS und RTSP", body: "Auch einzelne Streams werden Sender, mit Name, Logo und Gruppe." },
          { title: "Und wieder hinaus", body: "Für andere Apps gibt StreamCow selbst M3U-Listen und Xtream-Zugänge aus." },
        ],
      },
      test: {
        title: "Ruckelt’s? Einmal testen, weiterschauen.",
        lead: "Der Knopf „Qualität“ sitzt in der Player-Leiste. Er misst die Verbindung zu deinem Server, schlägt passende Werte vor und übernimmt sie auf Knopfdruck, mitten in der Sendung.",
        steps: [
          {
            title: "Testen",
            body: "Latenz, Schwankung, Verlust und Tempo, gemessen bis zu deinem Server."
          },
          {
            title: "Empfehlung übernehmen",
            body: "Qualität, Puffer und „Instabile Verbindung“ stellen sich passend ein."
          },
          {
            title: "Weiterschauen",
            body: "Der Sender öffnet kurz neu. In der Rückschau geht es an derselben Stelle weiter."
          }
        ],
        settings: [
          [
            "Qualität",
            "Automatisch, beste, niedrigste oder fest von 240p bis 8K"
          ],
          [
            "Zusätzlicher Puffer",
            "0 bis 60 Sekunden Vorrat gegen kurze Aussetzer"
          ],
          [
            "Instabile Verbindung",
            "Lädt geduldiger nach, wenn das WLAN wackelt"
          ],
          [
            "Automatik",
            "Schaltet nach mehreren Ladepausen selbst eine Stufe herunter"
          ]
        ],
        shots: [
          {
            img: "r-btn",
            title: "Immer in Reichweite",
            body: "Der Knopf liegt direkt in der Player-Leiste.",
            alt: "Kodi-Player mit eingeblendeter Leiste, der Knopf für Qualität ist blau markiert."
          },
          {
            img: "r-result",
            title: "Messung mit Empfehlung",
            body: "Eine absichtlich gebremste Verbindung, wie im Hotel.",
            alt: "Fenster „Qualität & Verbindung“ mit Messwerten und Empfehlung."
          },
          {
            img: "r-taken",
            title: "Übernommen",
            body: "Die empfohlenen Werte sind eingetragen.",
            alt: "Dasselbe Fenster, Qualität und Puffer stehen auf der Empfehlung."
          },
          {
            img: "settings",
            title: "Oder in Ruhe einstellen",
            body: "Gilt für alle Sender auf diesem Gerät.",
            alt: "Einstellungen des StreamCow-Add-ons in Kodi."
          }
        ]
      },
      corner: {
        title: "Wer liefert gerade? Steht rechts oben.",
        lead: "Unter der Uhr zeigt der Player zwei Dinge auf einen Blick: wie weit du bei diesem Sender zurückspulen kannst und über welchen Anbieter das Bild gerade kommt.",
        labels: [
          "So weit geht es zurück",
          "Diese Quelle spielt gerade"
        ],
        points: [
          "Die Tiefe gilt für genau diesen Sender",
          "Übernimmt eine andere Quelle, zieht der Name spätestens nach einer Minute nach",
          "So siehst du auch, ob gerade dein Ersatz-Anbieter einspringt"
        ],
        shot: {
          img: "r-corner",
          title: "Rechts oben im Player",
          body: "Sieben Tage zurück, geliefert von einer eigenen Playlist.",
          alt: "Ausschnitt aus dem Kodi-Player: Uhrzeit, Ende der Sendung, darunter „7d 0h 0m · Eigene Playlists“."
        }
      },
      limit: {
        title: "Limit erreicht? Kodi sagt dir, wer gerade schaut.",
        lead: "Hast du ein Stream-Limit gesetzt und es ist ausgeschöpft, rätselst du nicht vor einem schwarzen Bild. Nach wenigen Sekunden steht rechts oben der Grund, samt Gerät und Sender, die den Platz belegen.",
        points: [
          "Wird ein Platz frei, startet der Sender von selbst",
          "Das andere Gerät läuft weiter, niemand fliegt raus",
          "Keine Lust zu warten? Zurück bricht ab",
        ],
        shot: {
          img: "limit",
          title: "Ein Stream erlaubt, die Küche hat ihn",
          body: "Dort läuft Weide 2 HD. Zu sehen ist die Ecke rechts oben, vergrößert.",
          alt: "Ausschnitt aus Kodi, kleiner Text auf Schwarz: Limit erreicht, 1 von 1 Stream aktiv, läuft auf: Küche (Weide 2 HD).",
        },
      },
      live: {
        title: "Live läuft durch.",
        lead: "Das Plugin spult nie von selbst vor oder zurück, das machst nur du. Bleibt ein Sender hängen, bekommt er kurz Zeit und wird dann neu geöffnet, notfalls über die nächste Quelle. In der Rückschau geht es an derselben Stelle weiter.",
      },
    },
    chapters: [
      {
        id: "pairing",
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
        id: "channels",
        title: "Sender, Timer und Aufnahmen, wo Kodi sie erwartet",
        lead: "Das Plugin füllt Kodis eigenen TV-Bereich. Nummern, Logos, Favoriten und Gruppen kommen fertig sortiert vom Server.",
        points: [
          "Aufnahmen planst du direkt aus dem Programm",
          "Angefangene Aufnahmen setzt du dort fort, wo du aufgehört hast",
          "Neue Sender vom Server erscheinen im laufenden Kodi, ohne Neustart",
        ],
        shots: [
          {
            img: "channels",
            title: "Senderliste",
            body: "Mit laufender Sendung, Bild und Fortschritt.",
            alt: "Kodi-Senderliste mit neun Sendern und Details zur laufenden Sendung."
          },
          {
            img: "recordings",
            title: "Fertige Aufnahmen",
            body: "Drei Sendungen, die beim Aufnehmen schon gelaufen waren.",
            alt: "Aufnahmeliste in Kodi mit drei Sendungen der letzten Tage."
          },
        ],
      },
    ],
    note: "Punkte, Rückspultiefe und Zusatzknöpfe erscheinen in Kodis Standard-Skin Estuary. Welches HDCP der Bildschirm kann, lässt sich nur unter Android direkt messen; sonst lernt StreamCow es, wenn ein Sender stehen bleibt."
  },
  web: {
    title: "Kein Kodi zur Hand? Dann im Browser.",
    lead: "Deine Zuschauer bekommen eine eigene Seite, getrennt von der Verwaltung. Anmelden, Sender wählen, schauen. Ohne App und ohne Add-on.",
    main: { img: "w-player", title: "Links die Sender, rechts das Bild", body: "Suche nach Name, Nummer oder Sendung. Der Balken unter jedem Sender zeigt, wie weit die Sendung ist.", alt: "Webplayer im Browser: Senderliste mit erfundenen Sendern, daneben das laufende Bild mit Zeitleiste und Bedienknöpfen." },
    player: [
      { img: "w-back", title: "Zurückspulen auf der Zeitleiste", body: "Mit der Maus siehst du, was wann lief. Ein Klick startet die Sendung von vorn.", alt: "Webplayer in der Rückschau: Auf der Zeitleiste zeigt eine Vorschau Bild, Titel und Uhrzeit einer früheren Sendung." },
      { img: "w-panel", title: "Das Programm des Senders daneben", body: "Such dir eine gelaufene Sendung aus, und sie läuft.", alt: "Webplayer mit geöffnetem Programm; frühere Sendungen tragen den Hinweis Rückschau." },
    ],
    points: [
      { title: "Alles auf einer Leiste", body: "Pause, 10 Sekunden zurück, wieder live, nächster Sender, Lautstärke, Bild im Bild und Vollbild." },
      { title: "Auch Videotext und Untertitel", body: "Bei Sendern, die sie haben. Der Videotext öffnet sich über dem Bild, mit Seitenzahl und Farbtasten." },
      { title: "Ein eigener Bereich", body: "Dein Paket, was gerade läuft und deine eigenen Aufnahmen. Laufende Wiedergaben lassen sich hier beenden." },
      { title: "Zugang für andere Apps", body: "Wenn das Paket es erlaubt, legen Zuschauer selbst Zugänge für VLC und IPTV-Apps an." },
    ],
    phoneTitle: "Passt in die Hosentasche",
    phoneLead: "Am Handy rutscht das Menü nach unten, und die Senderliste kommt von der Seite.",
    phone: [
      { img: "m-login", title: "Anmelden", body: "Name und Passwort, mehr nicht.", alt: "Anmeldeseite für Zuschauer am Handy mit Benutzername und Passwort." },
      { img: "m-rail", title: "Senderliste", body: "Antippen schaltet um.", alt: "Senderliste des Webplayers am Handy." },
      { img: "m-player", title: "Player", body: "Mit Zeitleiste und allen Knöpfen.", alt: "Webplayer am Handy mit laufendem Bild, Zeitleiste und Bedienknöpfen." },
      { img: "m-guide", title: "Jetzt und danach", body: "Von hier direkt zum Sender.", alt: "Programm am Handy mit laufenden und folgenden Sendungen und dem Knopf Ansehen." },
    ],
    moreTitle: "Und alles drum herum",
    more: [
      { img: "w-guide", title: "Programm für alle Sender", body: "Jetzt und danach oder der ganze Tag als Raster.", alt: "Programmseite mit laufenden und folgenden Sendungen auf neun erfundenen Sendern." },
      { img: "w-devices", title: "Den Fernseher selbst koppeln", body: "Code vom Bildschirm eingeben, fertig. Geräte umbenennen oder entfernen geht auch hier.", alt: "Geräteseite mit Eingabefeld für den Code und zwei gekoppelten Geräten." },
      { img: "w-downloads", title: "Das Kodi-Plugin holen", body: "Die Adresse für Kodi, mit Anleitung Schritt für Schritt.", alt: "Download-Seite mit der Beispieladresse des Kodi-Repositorys und vier Schritten zur Installation." },
    ],
    note: "Welche Bereiche ein Zuschauer sieht, bestimmt das Paket, das du ihm gibst. Die Seite gibt es auf Deutsch und Englisch. Verschlüsselte Sender brauchen einen Browser mit Widevine.",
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
    hdcp: {
      title: "RTL bleibt schwarz? StreamCow nimmt eine andere Quelle.",
      lead: "Bei manchen Anbietern, etwa Yallo, verlangen RTL, RTLZWEI, VOX, NITRO, Super RTL und n-tv mindestens HDCP 2.0, einen Kopierschutz auf dem HDMI-Kabel zwischen Box und Fernseher. Kann der Fernseher oder ein AV-Receiver dazwischen nur HDCP 1.x, bleibt das Bild schwarz. StreamCow erkennt das und wechselt, wenn du den Sender noch über einen anderen Anbieter hast.",
      stepsTitle: "So läuft der Wechsel ab",
      steps: [
        { name: "Quelle 1 verlangt HDCP 2.0", text: "Das weiß StreamCow aus der Lizenz des Anbieters.", state: "off" },
        { name: "Dein Fernseher kann nur 1.x", text: "Unter Android meldet das Plugin, was angeschlossen ist.", state: "busy" },
        { name: "Quelle 2 liefert das Bild", text: "Der Sender startet gleich über den anderen Anbieter.", state: "on" },
      ],
      points: [
        "Meldet ein Gerät nichts, merkt StreamCow den Stillstand nach wenigen Sekunden, wechselt und merkt es sich für dieses Gerät",
        "Andere Geräte bleiben bei der ersten Quelle",
        "Verlangt jede deiner Quellen HDCP 2.0, läuft der Sender auf diesem Fernseher nicht",
      ],
      honest: "StreamCow umgeht HDCP nicht. Es wählt nur unter deinen eigenen Anbietern eine Quelle, die zu deinem Fernseher passt.",
      link: "Selbst nachsehen: „Widevine & HDCP testen“ in den Plugin-Einstellungen",
    },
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
        alt: "DNS-Seite mit einem DNS-Set aus zwei Servern und den Regeln dazu."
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
          { title: "Dein KI-Assistent hilft mit", body: "Über den eingebauten MCP-Server verwaltet er Sender, Programm, Plex, Proxys und Zuschauer. Ein API-Key in StreamCow ist dafür nicht nötig." },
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
      alt: "Programmraster im Browser."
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
              "Joyn, ORF ON, waipu.tv, Zattoo und weitere"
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
            "Xtream Codes",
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
          ["DASH und HLS als Quelle", ["part", "HLS ja, DASH nur über ein Hilfsprogramm"], ["yes", "Beides direkt"]],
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
          ["Zeitleiste zum Zurückspulen in Kodi", ["part", "Die von Kodi, ab dem Einschalten"], ["yes", "Eigene Rewind-Leiste mit Sendungsgrenzen und Werbeblöcken"]],
          [
            "Werbeblöcke anzeigen",
            [
              "part",
              "In Aufnahmen, mit Comskip als Zusatz"
            ],
            [
              "part",
              "Live und in der Rückschau in Kodi, wo der Sender sie meldet"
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
          ["Verwalten per KI-Assistent", ["no", "Nichts eingebaut"], ["yes", "MCP-Server eingebaut, für Claude Code, Codex, Cursor und andere"]]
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
          ["Tonspuren", ["yes", "Alle aus dem Sendesignal"], ["yes", "Alle der Quelle, Dolby oder Stereo als Vorgabe"]],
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
              "Eigenes Add-on pvr.streamcow, Player eingebaut"
            ]
          ],
          [
            "Sprachen des Kodi-Plugins",
            [
              "yes",
              "Viele, übersetzt von der Kodi-Community"
            ],
            [
              "yes",
              "Deutsch, Englisch und Spanisch, auch in der Rewind-Leiste"
            ]
          ],
          ["Geräte für das Kodi-Plugin", ["yes", "Überall, wo Kodi das Add-on anbietet"], ["part", usedOn("de")]],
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
          ["Radiosender in Kodi", ["yes", "Ja"], ["no", "Nur Fernsehen"]],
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
            released ? ["yes", "Ja, quelloffen"] : ["no", "Noch nicht veröffentlicht"]
          ]
        ]
      }
    ],
    pickOther: "Du hast einen Tuner? Bleib bei Tvheadend.",
    pickUs: "Du hast Streaming-Abos? Willkommen auf der Weide.",
    note: "Stand Januar 2027, Tvheadend ohne Zusatzprogramme betrachtet. Etwas falsch dargestellt? Dann korrigieren wir es."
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
      { title: "Kodi", body: "Eigenes Add-on für TV-Boxen, Sticks und PCs. Updates kommen von deinem Server.", badge: "Auch Widevine-Sender", tone: "yes" },
      { title: "Browser", body: "Zuschauer bekommen eine eigene Seite mit Webplayer: zurückspulen, Videotext und Dolby-Ton. Für geschützte Sender nimmst du etwa Chrome oder Edge.", badge: "Auch Widevine-Sender", tone: "yes" },
      { title: "VLC und IPTV-Apps", body: "Per M3U oder Xtream-Zugang, etwa für TiviMate und IPTV Smarters.", badge: "Nur unverschlüsselte Sender", tone: "partial" },
    ],
    imageAlt: "Eine Kuh liegt mit Decke und Popcorn auf dem Sofa. Fernseher, Laptop und Handy zeigen dasselbe Bild.",
    platforms: {
      title: "Läuft das auf meinem Gerät?",
      lead: "So weit ist das Kodi-Plugin heute. Du brauchst Kodi 21 oder Kodi 22. Kodi 22 ist noch eine Vorabversion, ausprobiert ist das Plugin dort bisher auf dem Linux-PC.",
      used: { title: "Im Einsatz", body: "Hier läuft das Plugin bereits." },
      likely: { title: "Sollte laufen", body: "Das Paket gibt es, auf solchen Geräten ausprobiert ist es noch nicht." },
      never: "Auf Xbox, iPhone, iPad und Apple TV geht es nicht: Dort lässt Kodi solche Plugins nicht nachinstallieren.",
      note: "Verschlüsselte Sender brauchen Widevine: Android hat es an Bord, unter Linux und Windows muss das Widevine-Modul in Kodi eingerichtet sein. Unverschlüsselte Sender laufen auch ohne. Gerätenamen gehören ihren Inhabern und sagen nur, wo das Plugin läuft.",
    },
  },
  docs: {
    button: "Zur Dokumentation",
    title: "Schritt für Schritt, mit Bildern",
    body: "Die Dokumentation führt dich von der Installation bis zum ersten Sender und erklärt danach jede Seite der Oberfläche.",
  },
  install: {
    title: released
      ? "In drei Schritten auf Sendung."
      : "So einfach wird die Installation.",
    lead: "Du hast fünf Möglichkeiten: ein Befehl auf einem Linux-Rechner, eine fertige VM, ein fertiger Container für Proxmox, ein Linux, das sich samt StreamCow selbst installiert, oder eine Compose-Datei mit deinen Angaben. Alles gibt es für Intel/AMD und ARM, jeweils 64 Bit.",
    status: released
      ? "Telerising, easyEPG, Datenbank und HTTPS sind immer dabei."
      : "Du kannst dir hier schon alles ansehen und ausfüllen. Installieren und herunterladen geht erst ab der Veröffentlichung.",
    serverTitle: "Server",
    server: [
      { title: "ISO herunterladen", body: "Das ISO bringt Fedora CoreOS und StreamCow gleich mit und ist rund 1,6 GB groß. Es läuft auch unverändert, dann mit Adresse vom Router (DHCP), Berliner Zeit und ohne SSH-Zugang. Passt das, überspringe die nächsten beiden Schritte.", slot: "original", way: "vm" },
      { title: "Angaben eintragen", body: "Für die meisten passen die Vorgaben. Ändere nur, was bei dir anders ist.", slot: "form" },
      { title: "Auf dem Server einfügen", body: "Lädt StreamCow und startet es zusammen mit Telerising und easyEPG. Das dauert ein paar Minuten. Fehlt Docker oder Podman, installiert der Befehl es gleich mit: unter Ubuntu ab 22.04, Debian ab 12 sowie RHEL, AlmaLinux und Rocky Linux 9 und 10. Bist du schon root, lass sudo weg.", slot: "command", guide: "install", way: "linux" },
      { title: "Anmelden", body: "Am Ende stehen im Terminal die Adresse und das Passwort für den Benutzer admin. Es wird nur einmal angezeigt. Die Warnung zum selbst signierten Zertifikat ist beim ersten Mal normal.", way: "linux" },
      { title: "Später aktualisieren", body: "Derselbe Befehl noch einmal. Daten, Konten und Einstellungen bleiben, neue Versionen von Telerising und easyEPG kommen mit.", way: "linux" },
      { title: "Sichern und wiederherstellen", body: "Der erste Befehl schreibt Datenbank, Einstellungen, Schlüssel und Zertifikate in eine Datei, mit --with-recordings auch die Aufnahmen. Kopiere sie auf ein anderes Gerät. Der zweite spielt sie zurück, auch auf einem neuen Rechner ohne StreamCow.", code: backupLines, way: "linux" },
      { title: "Angaben ins ISO schreiben", body: "Wähle das heruntergeladene ISO aus. Dein Browser trägt die Angaben ein und speichert es als neue Datei. Übertragen wird dabei nichts.", slot: "iso", way: "vm" },
      { title: "VM starten", body: "ISO einlegen und einschalten. Die VM installiert sich auf ihre Platte und startet StreamCow. Alles Nötige ist auf dem ISO, Internet braucht sie dafür nicht. Das ISO kann eingelegt bleiben. Die Platte wird dabei gelöscht; sind schon Daten darauf, fragt sie vorher nach.", guide: "proxmox", way: "vm" },
      { title: "Anmelden", body: "Der Bildschirm der VM zeigt die Adresse und das Passwort für den Benutzer admin. Es entsteht erst dort und steht nicht im ISO.", way: "vm" },
      { title: "Updates kommen von selbst", body: "Hat die VM Internet, holt sie gleich nach der Einrichtung die neuesten Fassungen von StreamCow und Fedora CoreOS. Danach prüft sie jede Nacht. Für ein Update startet sie neu, läuft gerade eine Aufnahme, wartet sie.", way: "vm" },
      { title: "Sichern und wiederherstellen", body: "In Proxmox sicherst du die ganze VM unter „Backup“ und holst sie dort auch zurück. Ohne Proxmox geht es per SSH: Der erste Befehl schreibt alles Wichtige in eine Datei, der zweite spielt sie zurück, auch in einer neuen VM.", code: vmBackupLines, way: "vm" },
      { title: "In die Proxmox-Shell einfügen", body: "Klicke in Proxmox links auf deinen Host, öffne „Shell“ und füge den Befehl ein. Er lädt das Template (rund 1 GB), legt den Container mit deinen Angaben an und startet ihn.", slot: "proxmox", guide: "proxmox", way: "lxc" },
      { title: "Anmelden", body: "Nach ein paar Minuten stehen in der Shell die Adresse und das Passwort für den Benutzer admin. Beides zeigt auch die Konsole des Containers.", way: "lxc" },
      { title: "Updates kommen von selbst", body: "Im Container läuft Fedora CoreOS. Hat er Internet, holt er gleich nach der Einrichtung die neuesten Fassungen von StreamCow und CoreOS, danach prüft er jede Nacht. Für ein Update startet er neu, nie während einer Aufnahme. Läuft eine neue Fassung nicht, kehrt er zur vorigen zurück.", way: "lxc" },
      { title: "Sichern und wiederherstellen", body: "Wähle in Proxmox den Container, dann „Backup“ und „Backup starten“. Die Sicherung enthält alles, auch Aufnahmen. Zum Wiederherstellen fährst du den Container herunter und klickst an derselben Stelle auf „Zurückspielen“.", way: "lxc" },
      { title: "Lieber ohne Shell?", body: "Lade das Template in Proxmox unter Container-Templates mit „Von URL herunterladen“ und klicke dann auf „Erstelle CT“. Gut sind 32 GB Platte, 2 Kerne und 4096 MB Speicher, „Unprivilegierter Container“ und „Nesting“ bleiben angehakt. Name und Netzwerk wählst du dabei selbst. Ports und Zertifikat haben dann die Vorgaben. Ein Zertifikat von Let's Encrypt holst du später in der Verwaltung.", slot: "template", way: "lxc" },
      { title: "Datei für die Installation", body: "Sie enthält alle Antworten, die das Installationsprogramm sonst von dir wissen will, und richtet beim ersten Start StreamCow ein. Speichere sie als kleines ISO. Für einen gemieteten Server kopierst du den Text stattdessen in das Feld „User data“ oder „Cloud-init“ deines Anbieters.", slot: "setup", way: "auto" },
      { title: "Linux starten", body: "Lade das normale Installations-ISO deiner Distribution herunter, bei RHEL, AlmaLinux und Rocky Linux die Fassung „minimal“ oder „DVD“. Lege beide ISOs in zwei Laufwerke der VM ein und starte vom großen. Ubuntu fragt einmal, ob es loslegen soll, tippe yes ein. Die Frage rutscht manchmal hinter andere Meldungen, mit Enter kommt sie wieder. Alle anderen fragen nichts. Die Platte wird dabei gelöscht.", guide: "unattended", way: "auto" },
      { title: "Anmelden", body: "Nach dem Neustart lädt der Rechner StreamCow, das dauert ein paar Minuten. Adresse und Passwort für den Benutzer admin stehen danach auf dem Bildschirm und in dieser Datei:", code: "sudo cat /root/streamcow-install.log", way: "auto" },
      { title: "Sichern und wiederherstellen", body: "Der erste Befehl schreibt Datenbank, Einstellungen, Schlüssel und Zertifikate in eine Datei, mit --with-recordings auch die Aufnahmen. Kopiere sie auf ein anderes Gerät. Der zweite spielt sie zurück, auch auf einem neuen Rechner ohne StreamCow.", code: backupLines, way: "auto" },
      { title: "Compose-Datei", body: "Sie ist fertig ausgefüllt. Kopiere sie oder speichere sie als compose.yaml.", slot: "compose", way: "compose" },
      { title: "Datei mit den Schlüsseln", body: "Dein Browser hat sie gerade zufällig erzeugt, sie werden nirgends gespeichert. Hebe sie gut auf: Ohne sie sind Datenbank und Zugangsdaten nicht lesbar.", slot: "env", way: "compose" },
      { title: "Container starten", body: "Die Befehle legen die Ordner an und öffnen die Dateien im Editor nano. Füge den kopierten Text ein, speichere mit Strg+O und Enter und schließe mit Strg+X. Docker oder Podman mit Compose muss schon installiert sein. In Portainer oder Dockge fügst du die Compose-Datei als neuen Stack ein. Wähle dafür oben „Direkt in der Compose-Datei“ und lege nur die Ordner mit den Befehlen an.", slot: "start", guide: "compose", way: "compose" },
      { title: "Anmelden", body: "Öffne nach ein bis zwei Minuten https://<server>:8443, bei geändertem Port für die Verwaltung deinen. Dort legst du den ersten Benutzer an. Mach das gleich, denn bis dahin kann es jeder im Netz. Die Warnung zum selbst signierten Zertifikat ist normal.", way: "compose" },
      { title: "Aktualisieren", body: "Holt die neuesten Images und startet die Container neu. Die Daten bleiben.", slot: "update", way: "compose" },
      { title: "Sichern", body: "Danach liegt alles im Ordner backup neben der Compose-Datei, außer den Aufnahmen. Kopiere ihn auf ein anderes Gerät und bewahre ihn geschützt auf, denn er enthält deine Schlüssel.", slot: "backup", way: "compose" },
      { title: "Wiederherstellen", body: "Auf demselben oder einem neuen Rechner: Lege den Ordner backup in den Ordner der Compose-Datei und führe die Befehle aus. Sie ersetzen vorhandene Daten von StreamCow. Hat der Rechner eine neue Adresse, trage sie danach unter Einstellungen > Zugang ein.", slot: "restore", way: "compose" },
    ],
    builder: {
      soon: "StreamCow ist noch nicht veröffentlicht.",
      locked: "Ab Veröffentlichung verfügbar",
      guides: { proxmox: "Anleitung für Proxmox mit Bildern", compose: "Ausführliche Anleitung für Docker Compose", unattended: "Ausführliche Anleitung für die unbeaufsichtigte Installation", install: "Alle Optionen und unterstützten Systeme" },
      ways: {
        label: "Wie möchtest du StreamCow betreiben?",
        linux: {
          title: "Auf vorhandenem Linux",
          body: "Ein Befehl, mit Docker oder Podman",
        },
        vm: {
          title: "Als fertige VM",
          body: "ISO für x86 und ARM, richtet sich selbst ein",
        },
        lxc: {
          title: "Als Proxmox-Container",
          body: "Ein Befehl in der Proxmox-Shell, mit deinen Angaben",
        },
        auto: {
          title: "Linux, das sich selbst installiert",
          body: "Unbeaufsichtigt: Ubuntu, Debian, RHEL und Verwandte",
        },
        compose: {
          title: "Als Compose-Datei",
          body: "Fertig ausgefüllt, auch für Portainer",
        },
      },
      template: { x86: "Intel/AMD", arm: "ARM" },
      lxc: {
        needs: "Der Container bekommt 2 Kerne und 4 GB Speicher. Beides änderst du jederzeit in Proxmox.",
        disk: "Platte in GB, für Aufnahmen mehr",
        keys: "SSH-Schlüssel für den Benutzer root",
        noKey: "Ohne Schlüssel gibt es keinen SSH-Zugang. In den Container kommst du trotzdem, mit pct enter auf dem Proxmox-Host.",
      },
      engine: "Container-Dienst",
      engines: { docker: "Docker", podman: "Podman" },
      providers: "Gleich einrichten, ohne Konto",
      providersHint: "Nach dem ersten Start legt StreamCow diese Anbieter an, lädt ihre Sender und füllt das Programm. Manches läuft nur im jeweiligen Land.",
      setup: {
        needs: "Der Rechner braucht 2 Kerne, 4 GB RAM und eine Platte ab 20 GB, für Aufnahmen mehr. Alle Platten darin werden gelöscht.",
        system: "System",
        systems: {
          ubuntu: "Ubuntu Server (22.04, 24.04, 26.04)",
          rhel: "RHEL, AlmaLinux, Rocky Linux (9, 10)",
          cloud: "Gemieteter Server oder Cloud-Image (auch Debian)",
        },
        keyboard: "Tastatur",
        keyboards: { de: "Deutsch", at: "Deutsch (Österreich)", ch: "Deutsch (Schweiz)", us: "Englisch (USA)", gb: "Englisch (UK)", es: "Spanisch" },
        user: "Benutzername",
        password: "Passwort",
        passwordHint: "Leer lassen, wenn du nur den SSH-Schlüssel nutzt.",
        keys: "SSH-Schlüssel für diesen Benutzer",
        noKey: "Ohne Schlüssel meldest du dich per SSH mit dem Passwort an.",
        download: "Kleines ISO speichern",
        about: "Ein Passwort steht lesbar in der Datei. Ändere es nach dem ersten Anmelden mit dem Befehl passwd.",
      },
      compose: {
        needs: "Alles ist vorausgefüllt. Nur die Adresse deines Servers fehlt noch.",
        hostHint: "Domain oder IP-Adresse, so wie du sie im Browser eingibst.",
        dir: "Ordner für die Compose-Datei",
        storage: "Daten",
        volumes: "In Volumes, die Docker oder Podman verwaltet",
        folder: "In einem eigenen Ordner",
        data: "Ordner für die Daten",
        recordings: "Eigener Ordner für Aufnahmen (freiwillig)",
        recordingsHint: "Zum Beispiel auf einer großen Platte. Leer lassen: bei den übrigen Daten.",
        secrets: "Schlüssel",
        file: "In einer eigenen Datei",
        inline: "Direkt in der Compose-Datei",
        envFile: "Datei mit den Schlüsseln (env)",
        renew: "Neue Schlüssel erzeugen",
        download: "Als Datei speichern",
      },
      host: "Adresse des Servers",
      hostHint: "Domain oder IP-Adresse. Leer lassen: die IP-Adresse wird erkannt.",
      tls: "Zertifikat",
      selfsigned: "Selbst signiert (Heimnetz)",
      letsencrypt: "Let's Encrypt (eigene Domain)",
      letsencryptHint: "Die Domain muss auf deinen Anschluss zeigen, und dein Router muss Port 443 aus dem Internet an den Server weiterleiten.",
      email: "E-Mail für Let's Encrypt (freiwillig)",
      ports: "Ports",
      port: {
        port: "Geräte und Streams",
        "admin-port": "Verwaltung",
        "telerising-port": "Telerising",
        "easyepg-port": "easyEPG",
      },
      problems: {
        host: "Bitte nur den Namen oder die IPv4-Adresse, ohne https:// und ohne Port.",
        domain: "Let's Encrypt braucht eine Domain, keine IP-Adresse.",
        email: "Diese E-Mail-Adresse ist ungültig.",
        port: "Ein Port ist eine Zahl von 1 bis 65535.",
        twice: "Dieser Port ist doppelt vergeben.",
        reserved: "Diesen Port braucht StreamCow intern.",
        disk: "Die Platte braucht mindestens 20 GB.",
        needHost: "Trage noch die Adresse deines Servers ein. Bis dahin steht hier ein Beispiel.",
        path: "Bitte einen vollständigen Pfad zu einem eigenen Ordner, zum Beispiel /opt/streamcow. Erlaubt sind Buchstaben, Ziffern, Punkt, Binde- und Unterstrich.",
        user: "Der Benutzername beginnt mit einem Kleinbuchstaben. Erlaubt sind Kleinbuchstaben, Ziffern, Binde- und Unterstrich. Namen wie root oder admin gehen nicht.",
        password: "Das Passwort braucht 8 bis 64 Zeichen, ohne Leerzeichen, Umlaute, Anführungszeichen und \\.",
        access: "Trage ein Passwort oder einen SSH-Schlüssel ein, sonst kommst du nicht auf den Rechner.",
      },
      local: "Deine Eingaben bleiben im Browser.",
      source: "Skript ansehen",
      docs: "Quellcode und Anleitung auf GitHub",
      vm: {
        needs: "Die VM braucht 2 Kerne, 4 GB RAM und genau eine leere Platte ab 20 GB, für Aufnahmen mehr.",
        x86: "Intel/AMD (x86, 64 Bit)",
        arm: "ARM (64 Bit, mit UEFI)",
        hostname: "Rechnername",
        network: "Netzwerk",
        dhcp: "Automatisch (DHCP)",
        fixed: "Feste IP-Adresse",
        address: "IP-Adresse mit Netz",
        gateway: "Gateway",
        dns: "DNS-Server",
        dnsHint: "Mehrere mit Komma trennen. Bei DHCP leer lassen: vom Router.",
        ntp: "Zeitserver (NTP)",
        ntpHint: "Leer lassen: die Vorgabe von Fedora.",
        timezone: "Zeitzone",
        hour: "Updates nachts",
        hourHint: "In diesen zwei Stunden darf der Server neu starten, außerdem gleich nach der Einrichtung.",
        keys: "SSH-Schlüssel für den Benutzer core",
        keysHint: "Nur öffentliche Schlüssel, einer pro Zeile wie in authorized_keys.",
        keysFile: ".pub-Datei wählen",
        noKey: "Ohne Schlüssel gibt es keinen SSH-Zugang. Ein vergessenes admin-Passwort lässt sich dann nicht so einfach zurücksetzen.",
        problems: {
          hostname: "Der Rechnername darf nur Buchstaben, Ziffern, Punkte und Bindestriche enthalten.",
          address: "Bitte eine IPv4-Adresse mit Netz, zum Beispiel 192.168.1.50/24.",
          gateway: "Bitte die IPv4-Adresse des Gateways eintragen, meist die des Routers.",
          subnet: "Das Gateway liegt nicht im selben Netz wie die IP-Adresse.",
          dns: "DNS-Server bitte als IPv4-Adresse eintragen, höchstens drei.",
          ntp: "Zeitserver bitte als Name oder IPv4-Adresse eintragen.",
          timezone: "Diese Zeitzone ist ungültig.",
          hour: "Diese Uhrzeit ist ungültig.",
          key: "Mindestens ein SSH-Schlüssel ist unvollständig oder unbekannt.",
          privateKey: "Das ist ein privater Schlüssel. Gib ihn niemals weiter und trage hier den öffentlichen aus der .pub-Datei ein.",
        },
        download: "ISO erstellen und speichern",
        choose: "ISO auswählen",
        chosen: "Ausgewählt: {name}",
        ready: "Fertig, dein ISO wird als {name} gespeichert. Nimm diese Datei für die VM.",
        wrong: "Das ist kein ISO von StreamCow. Nimm die Datei aus dem ersten Schritt.",
        short: "Diese Datei ist unvollständig. Warte, bis der Download fertig ist, oder lade das ISO noch einmal herunter.",
        failed: "Das hat nicht geklappt. Bitte wähle das ISO noch einmal aus.",
        about: "Das ISO enthält danach deine Netzwerkdaten und öffentlichen Schlüssel, aber keine Passwörter.",
      },
    },
    pluginTitle: "Kodi",
    plugin: [
      { title: "Repository hinzufügen", body: "https://<server>/repo/ als Dateiquelle eintragen und StreamCow daraus installieren. CoreELEC und andere 32-Bit-ARM-Systeme brauchen stattdessen das Repository-Add-on https://<server>/repo/linux-arm/repository.streamcow.zip. Bei selbst signiertem Zertifikat hängst du |verifypeer=false an, die Seite „Kodi einrichten“ zeigt dir die passende Adresse." },
      { title: "Server eintragen", body: "In den Add-on-Einstellungen, zum Beispiel https://<server>. Bei selbst signiertem Zertifikat zusätzlich „Jedem Zertifikat vertrauen“ einschalten." },
      { title: "Code bestätigen", body: "Kodi zeigt einen Code, du bestätigst ihn in der Oberfläche. Fertig." },
    ],
    pluginNote: `Nötig ist Kodi 21 oder 22, das Repository wählt das passende Paket. Das Plugin ist im Einsatz auf ${usedOn("de")}.${ifLikely(" Pakete für weitere Systeme gibt es auch, siehe Geräteliste.")}`,
    portsTitle: "Ports",
    ports: [
      { port: "443", body: "Geräte, Streams und die Zuschauerseite mit Webplayer" },
      { port: "8443", body: "Verwaltung, mit eigenem Webplayer" },
      { port: "5000", body: "Telerising-Oberfläche" },
      { port: "4000", body: "easyEPG-Oberfläche" },
    ],
    copy: "Kopieren",
    copied: "Kopiert",
  },
  faq: {
    title: "Fragen von der Weide",
    items: [
      { q: "Ist StreamCow ein Ersatz für Tvheadend?", a: "Ja, wenn dein Fernsehen aus dem Internet kommt: aus Streaming-Abos, M3U-Listen, Xtream Codes oder Plex. Senderliste, Programm, Timer und Aufnahmen stehen wie gewohnt in Kodi, dazu kommen Rewind-Leiste, Werbeerkennung und das Archiv im Programm. Für Antenne, Kabel und Satellit bleibt Tvheadend die richtige Wahl, denn Tuner, Radiosender und HTSP kann StreamCow nicht." },
      { q: "Welche Anbieter werden unterstützt?", a: "Direkt eingebaut: Joyn (DE, AT), PŸUR, waipu.tv, Zattoo (DE, AT, CH), ORF ON, simpliTV, xploreTV von A1 in Österreich, Teleboy und Yallo. Über das mitgelieferte Telerising kommen viele dazu, etwa o2 TV, 1&1 TV, M-net, blue TV Air und Salt TV; die ganze Liste steht im Abschnitt Anbieter. Dazu M3U- und Xtream-Quellen." },
      { q: "Auf welchen Geräten läuft das Kodi-Plugin?", a: `Im Einsatz ist es auf ${usedOn("de")}.${ifLikely(` Pakete gibt es auch hierfür, ausprobiert sind sie dort noch nicht: ${platformNames("likely", "de").join(", ")}.`)} Nötig ist Kodi 21 oder Kodi 22. Kodi 22 ist noch eine Vorabversion, dort ist das Plugin bisher auf dem Linux-PC ausprobiert. Auf Xbox, iPhone, iPad und Apple TV geht es nicht, weil Kodi dort solche Plugins nicht nachinstallieren lässt. Für verschlüsselte Sender hat Android Widevine an Bord, unter Linux und Windows muss das Modul in Kodi eingerichtet sein.` },
      { q: "Welche Sprachen spricht StreamCow?", a: "Das Kodi-Plugin gibt es auf Deutsch, Englisch und Spanisch, samt Rewind-Leiste. Es folgt der Sprache von Kodi. Die Web-Oberfläche des Servers gibt es auf Deutsch und Englisch." },
      { q: "Brauche ich eine KI oder einen API-Key?", a: "Nein. StreamCow läuft komplett ohne KI, gleiche Sender ordnet es nach Namen zu. Wenn du magst, verbindest du deinen eigenen Assistenten über den eingebauten MCP-Server. Ein API-Key wird in StreamCow nicht hinterlegt. Bedenke: Was der Assistent liest oder du ihm schreibst, geht an dessen Anbieter. Passwörter gibst du deshalb besser selbst in der Oberfläche ein." },
      { q: "Laufen Plex-Sender ständig und verbrauchen Traffic?", a: "Nein. Bereit liegen nur der Sendeplan und ein kleiner Index der nächsten Folgen. Der Stream startet auf Abruf und endet, kurz nachdem das letzte Gerät abgeschaltet hat." },
      released
        ? { q: "Wo bekomme ich StreamCow?", a: "Auf GitHub, kostenlos und quelloffen. Der schnellste Weg ist der Befehl aus dem Abschnitt Installation. Das Kodi-Plugin bringt dein Server gleich mit." }
        : { q: "Wann kann ich StreamCow herunterladen?", a: "Einen Termin gibt es noch nicht. Sobald der Quellcode öffentlich ist, steht der Link auf dieser Seite. Das Kodi-Plugin bringt dein Server dann gleich mit." },
      { q: "Muss ich Telerising oder easyEPG extra installieren?", a: "Nein. Beide sind im Image vorinstalliert und voreingerichtet. Brauchst du eines nicht, schaltest du es unter Einstellungen > Dienste ab." },
      { q: "Brauche ich ein Abo?", a: "Für die Sender eines Anbieters ja, sofern er eines verlangt. StreamCow bringt keine Sender mit. Es nutzt deine eigenen Konten, deine Playlists und deinen Plex-Server." },
      { q: "Warum ein eigenes Kodi-Plugin und nicht einfach eine M3U-Liste?", a: "Weil eine Liste nur Adressen kennt. Rewind-Leiste, Werbeblöcke, Videotext, Verbindungstest, Aufnahmen über den Server und der automatische Wechsel zu einer Quelle, die dein Bildschirm abspielen darf, brauchen ein Plugin, das mit dem Server spricht. Eine M3U-Liste und einen Xtream-Zugang gibt StreamCow für andere Apps trotzdem aus." },
      { q: "Funktioniert mein pvr.hts in Kodi damit?", a: "Nein. StreamCow spricht kein HTSP. Für Kodi gibt es das eigene Add-on pvr.streamcow." },
      { q: "Kann ich meine SAT- oder DVB-Karte anschließen?", a: "Nein, Tuner unterstützt StreamCow nicht. Dafür ist Tvheadend die richtige Wahl." },
      { q: "Entschlüsselt StreamCow etwas?", a: "Nein. Widevine läuft im Player auf deinem Gerät. Der Server reicht nur die Lizenzanfrage an den Anbieter und die Antwort zurück." },
      { q: "Gibt es Untertitel und Videotext?", a: "Ja, mit dem Kodi-Plugin und bei allen genannten Anbietern, sofern der Sender sie hat. Untertitel wählst du im Player. PŸUR schickt eigene nur als Bilder, die das Plugin nicht anzeigt; bei einigen Sendern nimmt StreamCow sie stattdessen aus dem Videotext. Videotext musst du auf dem Server einschalten." },
      { q: "Zeigt StreamCow Werbeblöcke an?", a: "Ja, im Kodi-Plugin ab Version 1.4.3. Die Rewind-Leiste färbt Werbeblöcke lila und hält beim Vorspulen an ihrem Ende an. Voraussetzung ist, dass einer deiner Anbieter für den Sender Schnittmarken liefert, derzeit Joyn oder xploreTV. Automatisch übersprungen wird nichts." },
      { q: "Warum bleibt RTL auf meinem Fernseher schwarz?", a: "Manche Anbieter verlangen für die RTL-Gruppe mindestens HDCP 2.0, einen Kopierschutz am HDMI-Ausgang. Kann dein Fernseher oder ein AV-Receiver dazwischen nur HDCP 1.x, kommt kein Bild. StreamCow erkennt das und nimmt eine andere Quelle, sofern du den Sender bei einem weiteren Anbieter hast, der das nicht verlangt. Sonst geht der Sender auf diesem Fernseher nicht. HDCP wird dabei nicht umgangen." },
      { q: "Warum laufen in VLC nicht alle Sender?", a: "VLC und die meisten IPTV-Apps können kein Widevine. Geschützte Sender schaust du in Kodi oder im Browser." },
      { q: "Muss ich Ports ins Internet öffnen?", a: "Zu Hause nicht. Willst du von unterwegs schauen, leite nur den Geräte-Port 443 weiter. Verwaltung, Telerising und easyEPG sind auf lokale Netze und deine Freigabeliste beschränkt." },
    ],
  },
  footer: {
    tagline: "Die Tvheadend-Alternative für Streaming-Abos, IPTV und Plex.",
    disclaimer:
      "StreamCow ist ein unabhängiges Projekt ohne Verbindung zu Tvheadend, Kodi, Plex oder einem TV-Anbieter. Namen und Marken gehören ihren Inhabern. StreamCow stellt keine Sender oder Inhalte bereit. Die Kuhbilder sind KI-generiert, die Bildschirmfotos echt, mit erfundenen Sendern.",
    privacy:
      (umamiId ? "Statistik gibt es nur, wenn du zustimmst. Gehostet" : "Diese Seite setzt keine Cookies und lädt nichts von Dritten nach. Gehostet") +
      " wird sie bei GitHub Pages; GitHub verarbeitet dabei technische Zugriffsdaten wie deine IP-Adresse." +
      (isoReady ? " Das ISO für die fertige VM und das Template für Proxmox liegen ebenfalls bei GitHub. Was du ins Formular einträgst, verlässt deinen Browser nicht." : ""),
  },
  notFound: {
    title: "Diese Weide ist leer.",
    body: "Unsere beste Ermittlerin hat gesucht. Die Seite gibt es nicht.",
    back: "Zur Startseite",
  },
};

export default de;
