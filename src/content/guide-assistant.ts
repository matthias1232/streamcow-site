import type { Guide } from "./guides";
import type { Lang } from "./types";

/**
 * Themenseite zum MCP-Server: alle Bereiche mit Beispiel-Prompts.
 * Der Ablauf für ORF ON ist gegen den MCP-Server durchgespielt: Ein DNS-Set am Anbieter ersetzt den
 * Proxy, der bleibt zugewiesen und übernimmt, sobald DNS auf „system“ steht.
 * Adressen nur aus 192.0.2.0/24 (für Beispiele reserviert).
 */
export const assistantGuide: Record<Lang, Guide> = {
  de: {
    slug: "ki-assistent-mcp",
    label: "KI-Assistent und MCP-Server",
    title: "MCP-Server für IPTV: Funktionen und Beispiel-Prompts | StreamCow",
    description: "Alle Funktionen des MCP-Servers von StreamCow mit Prompts zum Kopieren: ORF ON samt Proxy und SmartDNS einrichten, Sender sortieren, EPG, Plex, Nutzer.",
    h1: "MCP-Server: Dein KI-Assistent verwaltet den Fernsehserver",
    lead: "Du beschreibst, was du haben willst, und dein Assistent richtet es in StreamCow ein. Hier steht, was er alles kann, mit Prompts zum Kopieren.",
    toc: "Auf dieser Seite",
    sections: [
      { id: "mcp", nav: "Was MCP ist", title: "Was MCP ist", body: ["Das Model Context Protocol ist ein offener Standard, über den KI-Assistenten andere Programme bedienen. StreamCow stellt darüber seine Verwaltung bereit. In StreamCow selbst steckt kein KI-Dienst, und ein API-Key wird dort nicht hinterlegt. Welches Modell arbeitet, bestimmt dein Assistent."] },
      { id: "verbinden", nav: "Verbinden", title: "In drei Schritten verbunden", body: ["Auf der Seite MCP legst du ein Token an, kopierst den fertigen Eintrag in deinen Assistenten und schreibst los. So sehen die Einträge aus:"], setup: true, after: "Viele Assistenten lehnen selbst signierte Zertifikate ab. Dann hilft ein Zertifikat von Let’s Encrypt oder die Verbindung über SSH, ganz ohne Token.", shot: "mcp" },
      {
        id: "orf-on",
        nav: "Beispiel: ORF ON",
        title: "Beispiel: ORF ON mit Proxy und SmartDNS in einem Prompt",
        body: [
          "ORF ON braucht keine Anmeldung, sendet vieles aber nur innerhalb von Österreich. Steht dein Server woanders, braucht er einen Weg dorthin: einen Proxy, einen SmartDNS-Dienst oder beides.",
          "Dieser Prompt legt beides an. Das SmartDNS wird benutzt, der Proxy steht als Reserve bereit. Ersetze nur die Namen und Adressen.",
        ],
        prompts: [
          {
            title: "ORF ON komplett einrichten",
            text: `Richte ORF ON in StreamCow ein. Mein Server steht nicht in Österreich.

Proxy "Wien": socks5h://192.0.2.10:1080
DNS-Set "SmartDNS AT": 192.0.2.53, zweiter Server 192.0.2.54

1. Sieh nach, welche Zugänge, Proxys und DNS-Sets es schon gibt. Leg nichts doppelt an.
2. Leg den Proxy an, teste ihn und nenn mir die Ausgangs-IP.
3. Leg das DNS-Set an, aber nicht als Standard für alle. Teste beide Server mit api-tvthek.orf.at und on.orf.at.
4. Leg den Zugang für ORF ON an, ohne Anmeldung.
5. Weise ORF ON beides zu: den Proxy für Anmeldung, Manifest und Lizenz, das Video direkt, dazu das DNS-Set. Das DNS-Set hat Vorrang, der Proxy ist die Reserve. Fällt einer der beiden im Test durch, lass ihn weg und sag es mir.
6. Lade die Sender, leg sie in die Gruppe "Österreich" und ergänze fehlendes Programm.
7. Ändere nichts an anderen Anbietern. Fass am Ende zusammen, was du angelegt hast.`,
          },
        ],
        stepsTitle: "Was der Assistent dabei tut",
        steps: [
          { text: "Bestand ansehen", tools: ["list_provider_accounts", "get_network_routes"] },
          { text: "Proxy speichern und eine Anfrage darüber schicken", tools: ["save_proxies", "test_proxy"] },
          { text: "DNS-Set speichern und die Antworten mit dem DNS des Systems vergleichen", tools: ["save_dns_sets", "test_dns_server"] },
          { text: "Zugang ohne Anmeldung anlegen", tools: ["add_provider_account"] },
          { text: "Proxy und DNS-Set in einem Aufruf zuweisen", tools: ["assign_network_routes"] },
          { text: "Sender laden, gruppieren und Programmlücken füllen", tools: ["load_provider_channels", "group_channels", "fill_guide_gaps"] },
        ],
      },
      {
        title: "Varianten und Fehlersuche für ORF ON",
        body: ["Hast du nur einen der beiden Wege, wird der Prompt kürzer. Und wenn ein Sender nicht startet, kann der Assistent selbst nachsehen:"],
        prompts: [
          { title: "Nur mit Proxy", text: `Richte ORF ON über den Proxy "Wien" ein: socks5h://192.0.2.10:1080. Teste ihn zuerst. Anmeldung, Manifest und Lizenz über den Proxy, das Video direkt. Lade danach die Sender.` },
          { title: "Nur mit SmartDNS", text: `Leg das DNS-Set "SmartDNS AT" an (192.0.2.53 und 192.0.2.54), teste es mit api-tvthek.orf.at und weise es nur ORF ON zu. Leg den Zugang ohne Anmeldung an und lade die Sender.` },
          { title: "ORF 1 bleibt schwarz", text: "ORF 1 startet nicht. Ich öffne den Sender jetzt noch einmal. Sieh im Protokoll nach, woran es liegt. Liegt es am SmartDNS, stell ORF ON auf System-DNS, damit der Proxy übernimmt." },
        ],
      },
      {
        title: "Gut zu wissen zu Proxy und SmartDNS",
        body: [],
        points: [
          "Ein DNS-Set am Anbieter ersetzt den Proxy, gleichzeitig wirken sie nicht. Mit System-DNS gilt wieder der Proxy.",
          "Der DNS-Test zeigt, ob der Dienst antwortet und andere Adressen liefert. Ob ein Sender wirklich läuft, siehst du erst beim Abspielen.",
          "SmartDNS-Dienste wollen oft deine öffentliche IP-Adresse freigeschaltet haben. Der Test nennt sie.",
          "Braucht dein Proxy ein Passwort, leg ihn selbst in der Oberfläche an und schreib im Prompt nur seinen Namen.",
          "Halte dich an die Bedingungen des Anbieters. Nicht jeder erlaubt den Zugriff über Proxy oder SmartDNS.",
        ],
      },
      {
        id: "anbieter",
        nav: "Anbieter",
        title: "Anbieter, Playlists und eigene Quellen",
        body: ["Der Assistent kennt die Anbieter und weiß, wie die Anmeldung bei jedem läuft. Kommt ein Code per E-Mail, SMS oder App, fragt er dich danach."],
        points: ["Zugänge anlegen, umbenennen, abschalten und die Zahl gleichzeitiger Streams setzen", "Sender eines Anbieters laden und in die Liste einsortieren", "M3U-Playlists, Xtream-Codes und einzelne Streams aufnehmen", "Anmeldungen prüfen und erneuern"],
        prompts: [
          { title: "Zugang schon angelegt", text: "Ich habe gerade meinen Zugang für waipu.tv in der Oberfläche angelegt. Lade die Sender und häng sie an die vorhandenen Sender an. Neue nur dort, wo es noch keinen passenden gibt. Zeig mir vorher den Plan." },
          { title: "Playlist aufnehmen", text: "Nimm die Playlist https://example.org/sender.m3u auf und ordne ihre Sender ein. Alles, was nicht deutsch ist, kommt in die Gruppe International." },
        ],
      },
      {
        id: "netzwerk",
        nav: "Proxys und DNS",
        title: "Proxys und DNS je Anbieter",
        body: ["Jeder Anbieter und jeder einzelne Zugang kann einen eigenen Weg nehmen. An deinen Geräten stellst du dafür nichts um."],
        points: ["Proxys mit HTTP, HTTPS und SOCKS5 anlegen und testen, mit Ausgangs-IP und Antwortzeit", "DNS-Sets mit einfacher Adresse oder DNS über HTTPS anlegen und testen", "Getrennt zuweisen für Anmeldung, Manifest, Video und Lizenz", "Viele Anbieter und Zugänge in einem Auftrag umstellen"],
        prompts: [
          { title: "Alle Proxys prüfen", text: "Teste alle Proxys und sortiere sie nach Antwortzeit. Sag mir, welche ausfallen und welche Anbieter daran hängen. Ändere noch nichts." },
          { title: "Verkehr sparen", text: "Welche Anbieter schicken das Video über einen Proxy? Stell bei Joyn nur das Video auf direkt, der Rest bleibt." },
        ],
      },
      {
        id: "sender",
        nav: "Senderliste",
        title: "Senderliste aufräumen",
        body: ["Hier sparst du am meisten Zeit, denn ein Auftrag umfasst beliebig viele Sender."],
        points: ["Freie Sender zuordnen und doppelte zusammenlegen, Timer und Aufnahmen ziehen mit um", "Umbenennen, Logos setzen, Gruppen bilden", "In Bereichen nummerieren oder eine genaue Reihenfolge vorgeben", "Quellen nach gemessener Bildqualität oder nach Anbieter ordnen", "Eigene Senderlisten mit eigener Adresse anlegen", "Sender für einzelne Zuschauer oder Geräte ausblenden"],
        prompts: [
          { title: "Liste komplett aufräumen", text: "Räum meine Senderliste auf. Leg nur zusammen, was sicher derselbe Sender ist, also keine Regionalfassungen und keine +1-Sender. Gruppen: Hauptsender, Nachrichten, Sport, Kinder, Filme, Doku, Musik, Regional. Hauptsender ab 1, Nachrichten ab 100, Sport ab 200, Kinder ab 300, der Rest ab 400. Bestes Bild zuerst. Zeig mir vor jeder Änderung eine kurze Vorschau." },
          { title: "Genaue Reihenfolge", text: "Sortiere so: Das Erste, ZDF, ORF 1, ORF 2, RTL, SAT.1, ProSieben, VOX. Die acht bekommen die Nummern 1 bis 8." },
        ],
      },
      {
        id: "programm",
        nav: "Programm und Videotext",
        title: "Programm, easyEPG und Videotext",
        body: ["Fehlt bei einem Sender das Programm, sucht der Assistent in deinen Quellen und bei allen Anbietern in easyEPG. Eindeutige Treffer ordnet StreamCow selbst zu, über den Rest entscheidet der Assistent oder du."],
        points: ["Lücken finden und in einem Durchgang füllen", "Sender in easyEPG suchen, hinzufügen und zuordnen", "XMLTV-Quellen aufnehmen und festlegen, welche Quelle Vorrang hat", "Sendungen nach Titel, Inhalt oder Mitwirkenden suchen", "Beim Videotext Quelle, Treffer und Reihenfolge wählen"],
        prompts: [
          { title: "Programmlücken schließen", text: "Welche Sender haben kein Programm? Fülle alles, was eindeutig ist. Beim Rest schlag mir passende Sender aus easyEPG vor und warte auf mein Ja." },
          { title: "Videotext ergänzen", text: "Welche Sender haben keinen Videotext? Ordne zu, was sicher passt. Regionalfassungen dürfen den Videotext des Hauptsenders nehmen." },
        ],
      },
      {
        id: "plex",
        nav: "Plex",
        title: "24/7-Sender aus Plex",
        body: ["Aus deiner Mediathek werden Sender, die rund um die Uhr laufen und im Programmführer stehen. Der Assistent wählt aus, du nickst ab."],
        points: ["Suchen nach Genre, Jahr, Studio, Altersfreigabe und Länge", "Ganze Serien, einzelne Staffeln, Folgen und Filme mischen", "Serien abwechseln lassen oder alles durchmischen", "Vorhandene Sender ergänzen, kürzen und umsortieren"],
        prompts: [
          { title: "Krimis der 90er", text: "Bau aus Plex einen 24/7-Sender mit Krimiserien der 90er. Die Serien sollen sich abwechseln. Zeig mir die Auswahl, bevor du ihn anlegst." },
          { title: "Kindersender", text: "Mach aus Plex einen Sender für Kinder: nur Titel ab 0 oder 6 Jahren, keine Folge länger als 30 Minuten. Nenn ihn Kinderkino." },
        ],
      },
      {
        id: "zuschauer",
        nav: "Zuschauer",
        title: "Zuschauer, Pakete und Geräte",
        body: ["Ein Paket bestimmt, was jemand sehen darf und auf wie vielen Geräten. Vergeben kannst du es an viele Zuschauer auf einmal."],
        points: ["Konten anlegen, sperren und löschen", "Pakete auf Anbieter oder Gruppen begrenzen, mit Rückschau, Aufnahmen und Plex-Sendern oder ohne", "Laufzeit, Geräte und gleichzeitige Streams festlegen", "Kodi per Code koppeln und Zugänge für Player wie VLC erstellen"],
        prompts: [
          { title: "Paket für die Familie", text: "Leg das Paket Familie an: Live-TV, Programm, Rückschau und Aufnahmen, 3 Geräte, 2 gleichzeitige Streams. Gib es Anna und Ben für ein Jahr." },
          { title: "Neue Box koppeln", text: "Kopple Annas Box, der Code ist ABCD-EFGH." },
        ],
      },
      {
        id: "server",
        nav: "Aufnahmen und Server",
        title: "Aufnahmen, Fehlersuche und Server",
        body: ["Für alles ohne eigenes Werkzeug sucht der Assistent die passende Funktion der Verwaltung selbst heraus."],
        points: ["Einzelne Sendungen und ganze Serien aufnehmen, laufende Aufnahmen beenden", "Laufende Streams, Bandbreite und Protokoll ansehen", "Statistik nach Sender, Tag und Monat auswerten", "Zertifikate, Kodi-Repository, Telerising und easyEPG verwalten"],
        prompts: [
          { title: "Serie aufnehmen", text: "Such im Programm nach „Universum“ und nimm auf ORF 2 ab jetzt jede Folge auf, mit 5 Minuten Vorlauf und 10 Minuten Nachlauf." },
          { title: "Server prüfen", text: "Prüf meinen Server und ändere nichts: Anmeldungen, Sender ohne Quelle, fehlendes Programm, Aufnahmen und Fehler im Protokoll. Nenn mir die drei wichtigsten Probleme und was du dagegen tun würdest." },
        ],
      },
      {
        id: "neuer-server",
        nav: "Neuer Server",
        title: "Ein neuer Server in einem Auftrag",
        body: ["Frisch installiert? Mit diesem Prompt geht dein Assistent alles der Reihe nach durch und fragt, wo er dich braucht:"],
        prompts: [
          {
            title: "Ersteinrichtung",
            text: `Mein StreamCow-Server ist neu. Richte ihn mit mir ein.

1. Verschaff dir einen Überblick, was schon da ist.
2. Frag mich, welche Anbieter ich habe. Zugänge mit Passwort trage ich selbst in der Oberfläche ein, warte dann auf mein "fertig".
3. Lade alle Sender und führ gleiche Sender verschiedener Anbieter zusammen.
4. Bilde sinnvolle Gruppen und nummeriere in Bereichen, Hauptsender ab 1.
5. Fülle fehlendes Programm, auch über easyEPG.
6. Leg ein Paket für meine Familie an und frag mich nach Rechten, Geräten und Laufzeit.

Zeig mir vor jedem Schritt, der etwas ändert, eine kurze Vorschau und warte auf mein Ja. Fass am Ende zusammen, was offen ist.`,
          },
        ],
        after: "Fünf solcher Aufträge bringt der Server schon mit: Senderliste aufräumen, Programm ergänzen, Sender aus Plex bauen, Anbieter einrichten und Server prüfen. Assistenten, die das unterstützen, zeigen sie als Befehl an.",
      },
      {
        id: "tipps",
        nav: "Gute Prompts",
        title: "So schreibst du gute Prompts",
        body: ["Die Beispiele sind keine festen Befehle. Schreib in deinen Worten, auch auf Deutsch. Das hilft:"],
        points: ["Sag, was am Ende herauskommen soll, und nenn Ausnahmen gleich mit.", "Lass dir bei großen Änderungen erst eine Vorschau zeigen. Viele Werkzeuge haben dafür einen Probelauf.", "Schreib dazu, was unangetastet bleiben soll, etwa andere Anbieter oder feste Nummern.", "Bitte um eine Zusammenfassung. Im Protokoll steht zusätzlich jede Änderung."],
      },
      { id: "werkzeuge", nav: "Alle Werkzeuge", title: "Alle Werkzeuge im Überblick", body: ["Du musst keinen dieser Namen kennen, der Assistent wählt selbst. Wer es genau wissen will, findet hier die ganze Liste:"], tools: true },
      {
        id: "sicherheit",
        nav: "Sicherheit",
        title: "Rechte und Datenschutz",
        body: ["Der Assistent sieht, was er abfragt, und damit auch sein Anbieter. Passwörter für TV-Konten trägst du deshalb besser selbst in der Oberfläche ein."],
        points: ["Ein Token darf nie mehr als dein Konto, und auf Wunsch nur lesen.", "Du kannst ein Ablaufdatum setzen und jedes Token sofort widerrufen.", "Jede Änderung steht im Protokoll, mit dem Namen des Tokens."],
      },
    ],
    faq: {
      title: "Häufige Fragen zum MCP-Server",
      items: [
        { q: "Welche KI-Assistenten funktionieren?", a: "Fertige Einträge gibt es für Claude Code, OpenCode, Codex, Cursor und VS Code. Andere gehen auch, wenn sie MCP über HTTP mit einem festen Token oder über einen SSH-Befehl können. Assistenten, die sich nur per OAuth anmelden, lassen sich nicht verbinden." },
        { q: "Brauche ich einen API-Key in StreamCow?", a: "Nein. StreamCow ruft kein KI-Modell auf. Du brauchst nur einen Assistenten, der MCP kann, und ein Token aus der Verwaltung." },
        { q: "Kann ich ORF ON mit Proxy und SmartDNS gleichzeitig nutzen?", a: "Du kannst beides zuweisen, aktiv ist immer nur eins. Ein DNS-Set am Anbieter hat Vorrang vor dem Proxy. Stellst du den Anbieter auf System-DNS, gilt der Proxy." },
        { q: "Kann der Assistent etwas kaputt machen?", a: "Mit einem Token ohne Leseschutz darf er alles, was dein Konto darf. Lass dir größere Änderungen vorher zeigen, oder leg ein Token an, das nur liest. Das Löschen eines Anbieters muss er zusätzlich bestätigen." },
        { q: "Was kann er nicht?", a: "Backups und Updates des Servers laufen nicht über MCP, dafür gibt es Befehle auf dem Server. Und ob ein Sender ein gutes Bild hat, sieht er nur an Messwerten." },
      ],
    },
    more: { anchor: "assistant", label: "Zum MCP-Abschnitt der Startseite" },
  },

  en: {
    slug: "ai-assistant-mcp",
    label: "AI assistant and MCP server",
    title: "MCP server for IPTV: features and example prompts | StreamCow",
    description: "Everything the StreamCow MCP server can do, with prompts to copy: set up ORF ON with proxy and smart DNS, sort channels, fill the TV guide, Plex, viewers.",
    h1: "MCP server: let your AI assistant run the TV server",
    lead: "You describe what you want, and your assistant sets it up in StreamCow. Here is everything it can do, with prompts to copy.",
    toc: "On this page",
    sections: [
      { id: "mcp", nav: "What MCP is", title: "What MCP is", body: ["The Model Context Protocol is an open standard that lets AI assistants operate other programs. StreamCow uses it to offer its administration. There is no AI service inside StreamCow, and no API key is stored there. Your assistant decides which model does the work."] },
      { id: "connect", nav: "Connect", title: "Connected in three steps", body: ["On the MCP page you create a token, copy the finished entry into your assistant and start writing. The entries look like this:"], setup: true, after: "Many assistants reject self-signed certificates. A certificate from Let’s Encrypt solves that, or connect over SSH without any token.", shot: "mcp" },
      {
        id: "orf-on",
        nav: "Example: ORF ON",
        title: "Example: ORF ON with proxy and smart DNS in one prompt",
        body: [
          "ORF ON, the streaming service of Austria’s public broadcaster, needs no login but shows much of its programme only within Austria. If your server is elsewhere, it needs a way in: a proxy, a smart DNS service or both.",
          "This prompt sets up both. Smart DNS does the work, the proxy stands by as a fallback. Just replace the names and addresses.",
        ],
        prompts: [
          {
            title: "Set up ORF ON completely",
            text: `Set up ORF ON in StreamCow. My server is not in Austria.

Proxy "Vienna": socks5h://192.0.2.10:1080
DNS set "SmartDNS AT": 192.0.2.53, second server 192.0.2.54

1. Check which accounts, proxies and DNS sets exist already. Don't create anything twice.
2. Create the proxy, test it and tell me the exit IP.
3. Create the DNS set, but not as the default for everything. Test both servers with api-tvthek.orf.at and on.orf.at.
4. Add the ORF ON account, no login needed.
5. Assign both to ORF ON: the proxy for login, manifest and license, the video direct, plus the DNS set. The DNS set takes priority, the proxy is the fallback. If one of them fails its test, leave it out and tell me.
6. Load the channels, put them in the group "Austria" and fill in missing guide data.
7. Don't change any other provider. Finish with a summary of what you created.`,
          },
        ],
        stepsTitle: "What the assistant does",
        steps: [
          { text: "Look at what is there", tools: ["list_provider_accounts", "get_network_routes"] },
          { text: "Save the proxy and send a request through it", tools: ["save_proxies", "test_proxy"] },
          { text: "Save the DNS set and compare its answers with the system DNS", tools: ["save_dns_sets", "test_dns_server"] },
          { text: "Add the account without a login", tools: ["add_provider_account"] },
          { text: "Assign proxy and DNS set in one call", tools: ["assign_network_routes"] },
          { text: "Load the channels, group them and fill gaps in the guide", tools: ["load_provider_channels", "group_channels", "fill_guide_gaps"] },
        ],
      },
      {
        title: "ORF ON: variations and troubleshooting",
        body: ["If you only have one of the two, the prompt gets shorter. And when a channel does not start, the assistant can look into it:"],
        prompts: [
          { title: "Proxy only", text: `Set up ORF ON through the proxy "Vienna": socks5h://192.0.2.10:1080. Test it first. Login, manifest and license through the proxy, the video direct. Then load the channels.` },
          { title: "Smart DNS only", text: `Create the DNS set "SmartDNS AT" (192.0.2.53 and 192.0.2.54), test it with api-tvthek.orf.at and assign it to ORF ON only. Add the account without a login and load the channels.` },
          { title: "ORF 1 stays black", text: "ORF 1 does not start. I am opening the channel again now. Check the log for the reason. If smart DNS is to blame, switch ORF ON to system DNS so the proxy takes over." },
        ],
      },
      {
        title: "Good to know about proxies and smart DNS",
        body: [],
        points: [
          "A DNS set on the provider replaces the proxy; they never work at the same time. With system DNS the proxy applies again.",
          "The DNS test shows whether the service answers and returns different addresses. Only playing a channel shows whether it really works.",
          "Smart DNS services often want your public IP address registered. The test tells you what it is.",
          "If your proxy needs a password, create it in the web interface yourself and only mention its name in the prompt.",
          "Follow the terms of the provider. Not every one allows access through a proxy or smart DNS.",
        ],
      },
      {
        id: "providers",
        nav: "Providers",
        title: "Providers, playlists and your own sources",
        body: ["The assistant knows the providers and how to log in to each of them. If a code arrives by email, text message or app, it asks you for it."],
        points: ["Add, rename and disable accounts and set the number of simultaneous streams", "Load a provider’s channels and sort them into the list", "Add M3U playlists, Xtream Codes and single streams", "Check and renew logins"],
        prompts: [
          { title: "Account already added", text: "I have just added my waipu.tv account in the web interface. Load the channels and attach them to the existing ones. Create new channels only where nothing matches. Show me the plan first." },
          { title: "Add a playlist", text: "Add the playlist https://example.org/channels.m3u and sort its channels into the list. Everything that is not in English goes into the group International." },
        ],
      },
      {
        id: "network",
        nav: "Proxies and DNS",
        title: "Proxies and DNS per provider",
        body: ["Every provider and every single account can take its own route. You change nothing on your devices."],
        points: ["Create and test HTTP, HTTPS and SOCKS5 proxies, with exit IP and response time", "Create and test DNS sets, plain or DNS over HTTPS", "Assign them separately for login, manifest, video and license", "Switch many providers and accounts in one request"],
        prompts: [
          { title: "Check all proxies", text: "Test all proxies and sort them by response time. Tell me which ones fail and which providers depend on them. Don't change anything yet." },
          { title: "Save traffic", text: "Which providers send the video through a proxy? For Joyn, switch only the video to direct and leave the rest as it is." },
        ],
      },
      {
        id: "channels",
        nav: "Channel list",
        title: "Tidy up the channel list",
        body: ["This is where you save the most time, because one request covers any number of channels."],
        points: ["Assign free channels and merge duplicates; timers and recordings move along", "Rename channels, set logos, create groups", "Number in blocks or give an exact order", "Order sources by measured picture quality or by provider", "Create separate channel lists with their own address", "Hide channels from single viewers or devices"],
        prompts: [
          { title: "Tidy up everything", text: "Tidy up my channel list. Merge only what is surely the same channel, so no regional versions and no +1 channels. Groups: Main, News, Sport, Kids, Films, Documentary, Music, Regional. Main from 1, News from 100, Sport from 200, Kids from 300, the rest from 400. Best picture first. Show me a short preview before each change." },
          { title: "Exact order", text: "Sort like this: Das Erste, ZDF, ORF 1, ORF 2, RTL, SAT.1, ProSieben, VOX. These eight get the numbers 1 to 8." },
        ],
      },
      {
        id: "guide",
        nav: "Guide and teletext",
        title: "TV guide, easyEPG and teletext",
        body: ["If a channel has no guide data, the assistant searches your sources and all providers in easyEPG. StreamCow assigns clear matches by itself; the assistant or you decide on the rest."],
        points: ["Find gaps and fill them in one go", "Search channels in easyEPG, add and assign them", "Add XMLTV sources and decide which source wins", "Search programmes by title, description or cast", "Choose source, match and order for teletext"],
        prompts: [
          { title: "Close gaps in the guide", text: "Which channels have no guide? Fill in everything that is clear. For the rest, suggest matching channels from easyEPG and wait for my yes." },
          { title: "Add teletext", text: "Which channels have no teletext? Assign what surely matches. Regional versions may use the teletext of the main channel." },
        ],
      },
      {
        id: "plex",
        nav: "Plex",
        title: "24/7 channels from Plex",
        body: ["Your library becomes channels that run around the clock and appear in the guide. The assistant picks, you approve."],
        points: ["Search by genre, year, studio, age rating and length", "Mix whole shows, single seasons, episodes and films", "Let shows take turns or shuffle everything", "Extend, shorten and reorder existing channels"],
        prompts: [
          { title: "90s crime", text: "Build a 24/7 channel from Plex with crime shows of the 90s. The shows should take turns. Show me the selection before you create it." },
          { title: "Kids channel", text: "Make a channel for kids from Plex: only titles rated for children up to 6, no episode longer than 30 minutes. Call it Kids Cinema." },
        ],
      },
      {
        id: "viewers",
        nav: "Viewers",
        title: "Viewers, packages and devices",
        body: ["A package decides what someone may watch and on how many devices. You can give it to many viewers at once."],
        points: ["Create, block and delete accounts", "Limit packages to providers or groups, with or without catch-up, recordings and Plex channels", "Set the running time, devices and simultaneous streams", "Pair Kodi by code and create access for players such as VLC"],
        prompts: [
          { title: "Family package", text: "Create the package Family: live TV, guide, catch-up and recordings, 3 devices, 2 simultaneous streams. Give it to Anna and Ben for one year." },
          { title: "Pair a new box", text: "Pair Anna's box, the code is ABCD-EFGH." },
        ],
      },
      {
        id: "server",
        nav: "Recordings and server",
        title: "Recordings, troubleshooting and server",
        body: ["For anything without a tool of its own, the assistant looks up the right function of the administration."],
        points: ["Record single programmes and whole series, stop running recordings", "View running streams, bandwidth and the log", "Evaluate statistics by channel, day and month", "Manage certificates, the Kodi repository, Telerising and easyEPG"],
        prompts: [
          { title: "Record a series", text: "Search the guide for “Universum” and from now on record every episode on ORF 2, starting 5 minutes early and ending 10 minutes late." },
          { title: "Check the server", text: "Check my server and don't change anything: logins, channels without a source, missing guide data, recordings and errors in the log. Name the three most important problems and what you would do about them." },
        ],
      },
      {
        id: "new-server",
        nav: "New server",
        title: "A new server in one request",
        body: ["Freshly installed? With this prompt your assistant goes through everything step by step and asks where it needs you:"],
        prompts: [
          {
            title: "First setup",
            text: `My StreamCow server is new. Set it up with me.

1. Get an overview of what is there.
2. Ask me which providers I have. I enter accounts with a password in the web interface myself; wait for my "done".
3. Load all channels and merge the same channel from different providers.
4. Create sensible groups and number them in blocks, main channels from 1.
5. Fill in missing guide data, also through easyEPG.
6. Create a package for my family and ask me about rights, devices and running time.

Show me a short preview before every step that changes something and wait for my yes. Finish with a summary of what is still open.`,
          },
        ],
        after: "The server already comes with five requests like this: tidy up the channel list, complete the guide, build a channel from Plex, set up a provider and check the server. Assistants that support it offer them as commands.",
      },
      {
        id: "tips",
        nav: "Good prompts",
        title: "How to write good prompts",
        body: ["The examples are not fixed commands. Use your own words, in your own language. This helps:"],
        points: ["Say what the result should look like, and name exceptions right away.", "Ask for a preview before large changes. Many tools have a trial run for that.", "Say what must stay untouched, such as other providers or fixed numbers.", "Ask for a summary. The audit log also shows every change."],
      },
      { id: "tools", nav: "All tools", title: "All tools at a glance", body: ["You don’t need to know any of these names, the assistant picks them itself. If you want the details, here is the full list:"], tools: true },
      {
        id: "security",
        nav: "Security",
        title: "Rights and privacy",
        body: ["The assistant sees what it asks for, and so does its provider. That is why it is better to enter passwords for TV accounts in the web interface yourself."],
        points: ["A token can never do more than your account, and can be limited to reading.", "You can set an expiry date and revoke any token at once.", "Every change is in the audit log, with the name of the token."],
      },
    ],
    faq: {
      title: "Frequently asked questions about the MCP server",
      items: [
        { q: "Which AI assistants work?", a: "There are ready-made entries for Claude Code, OpenCode, Codex, Cursor and VS Code. Others work too if they support MCP over HTTP with a fixed token or through an SSH command. Assistants that can only log in with OAuth cannot connect." },
        { q: "Do I need an API key in StreamCow?", a: "No. StreamCow does not call any AI model. All you need is an assistant that supports MCP and a token from the administration." },
        { q: "Can I use ORF ON with a proxy and smart DNS at the same time?", a: "You can assign both, but only one is active. A DNS set on the provider takes priority over the proxy. Switch the provider to system DNS and the proxy applies." },
        { q: "Can the assistant break something?", a: "With a token that is not read-only it may do everything your account may do. Ask to see larger changes first, or create a read-only token. Deleting a provider needs an extra confirmation." },
        { q: "What can it not do?", a: "Backups and updates of the server do not run through MCP; there are commands on the server for that. And it only knows from measurements whether a channel has a good picture." },
      ],
    },
    more: { anchor: "assistant", label: "See the MCP section on the home page" },
  },

  es: {
    slug: "asistente-ia-mcp",
    label: "Asistente de IA y servidor MCP",
    title: "Servidor MCP para IPTV: funciones y prompts de ejemplo | StreamCow",
    description: "Todo lo que puede el servidor MCP de StreamCow, con prompts para copiar: ORF ON con proxy y SmartDNS, ordenar canales, guía de TV, Plex y espectadores.",
    h1: "Servidor MCP: tu asistente de IA administra el servidor de TV",
    lead: "Tú describes lo que quieres y tu asistente lo configura en StreamCow. Aquí tienes todo lo que sabe hacer, con prompts para copiar.",
    toc: "En esta página",
    sections: [
      { id: "mcp", nav: "Qué es MCP", title: "Qué es MCP", body: ["El Model Context Protocol es un estándar abierto con el que los asistentes de IA manejan otros programas. StreamCow ofrece así su administración. Dentro de StreamCow no hay ningún servicio de IA ni se guarda una clave de API. Tu asistente decide qué modelo trabaja."] },
      { id: "conectar", nav: "Conectar", title: "Conectado en tres pasos", body: ["En la página MCP creas un token, copias la entrada lista en tu asistente y empiezas a escribir. Las entradas son así:"], setup: true, after: "Muchos asistentes rechazan los certificados autofirmados. Lo resuelve un certificado de Let’s Encrypt o la conexión por SSH, sin ningún token.", shot: "mcp" },
      {
        id: "orf-on",
        nav: "Ejemplo: ORF ON",
        title: "Ejemplo: ORF ON con proxy y SmartDNS en un solo prompt",
        body: [
          "ORF ON, el servicio de la radiotelevisión pública de Austria, no pide inicio de sesión, pero emite gran parte de su programación solo dentro del país. Si tu servidor está en otro lugar, necesita un camino: un proxy, un servicio SmartDNS o ambos.",
          "Este prompt configura los dos. Se usa el SmartDNS y el proxy queda de reserva. Solo tienes que cambiar los nombres y las direcciones.",
        ],
        prompts: [
          {
            title: "Configurar ORF ON por completo",
            text: `Configura ORF ON en StreamCow. Mi servidor no está en Austria.

Proxy "Viena": socks5h://192.0.2.10:1080
Conjunto DNS "SmartDNS AT": 192.0.2.53, segundo servidor 192.0.2.54

1. Mira qué cuentas, proxies y conjuntos DNS existen ya. No crees nada dos veces.
2. Crea el proxy, pruébalo y dime la IP de salida.
3. Crea el conjunto DNS, pero no como predeterminado para todo. Prueba los dos servidores con api-tvthek.orf.at y on.orf.at.
4. Añade la cuenta de ORF ON, sin inicio de sesión.
5. Asigna ambos a ORF ON: el proxy para el inicio de sesión, el manifiesto y la licencia, el vídeo directo, y además el conjunto DNS. El conjunto DNS tiene prioridad, el proxy es la reserva. Si uno de los dos falla en la prueba, déjalo fuera y dímelo.
6. Carga los canales, ponlos en el grupo "Austria" y completa la guía que falte.
7. No cambies nada en otros proveedores. Termina con un resumen de lo que has creado.`,
          },
        ],
        stepsTitle: "Qué hace el asistente",
        steps: [
          { text: "Mirar lo que ya existe", tools: ["list_provider_accounts", "get_network_routes"] },
          { text: "Guardar el proxy y enviar una petición a través de él", tools: ["save_proxies", "test_proxy"] },
          { text: "Guardar el conjunto DNS y comparar sus respuestas con el DNS del sistema", tools: ["save_dns_sets", "test_dns_server"] },
          { text: "Añadir la cuenta sin inicio de sesión", tools: ["add_provider_account"] },
          { text: "Asignar el proxy y el conjunto DNS en una sola llamada", tools: ["assign_network_routes"] },
          { text: "Cargar los canales, agruparlos y completar la guía", tools: ["load_provider_channels", "group_channels", "fill_guide_gaps"] },
        ],
      },
      {
        title: "ORF ON: variantes y solución de problemas",
        body: ["Si solo tienes uno de los dos caminos, el prompt es más corto. Y si un canal no arranca, el asistente puede investigarlo:"],
        prompts: [
          { title: "Solo con proxy", text: `Configura ORF ON a través del proxy "Viena": socks5h://192.0.2.10:1080. Pruébalo primero. Inicio de sesión, manifiesto y licencia por el proxy, el vídeo directo. Después carga los canales.` },
          { title: "Solo con SmartDNS", text: `Crea el conjunto DNS "SmartDNS AT" (192.0.2.53 y 192.0.2.54), pruébalo con api-tvthek.orf.at y asígnalo solo a ORF ON. Añade la cuenta sin inicio de sesión y carga los canales.` },
          { title: "ORF 1 se queda en negro", text: "ORF 1 no arranca. Ahora vuelvo a abrir el canal. Busca la causa en el registro. Si es culpa del SmartDNS, pon ORF ON en DNS del sistema para que entre el proxy." },
        ],
      },
      {
        title: "Conviene saber sobre proxies y SmartDNS",
        body: [],
        points: [
          "Un conjunto DNS en el proveedor sustituye al proxy; nunca actúan a la vez. Con el DNS del sistema vuelve a valer el proxy.",
          "La prueba de DNS muestra si el servicio responde y devuelve otras direcciones. Si un canal funciona de verdad solo se ve al reproducirlo.",
          "Los servicios SmartDNS suelen pedir que registres tu dirección IP pública. La prueba te la indica.",
          "Si tu proxy necesita contraseña, créalo tú mismo en la interfaz y pon en el prompt solo su nombre.",
          "Respeta las condiciones del proveedor. No todos permiten el acceso por proxy o SmartDNS.",
        ],
      },
      {
        id: "proveedores",
        nav: "Proveedores",
        title: "Proveedores, listas y fuentes propias",
        body: ["El asistente conoce los proveedores y sabe cómo se inicia sesión en cada uno. Si llega un código por correo, SMS o aplicación, te lo pide."],
        points: ["Añadir, renombrar y desactivar cuentas y fijar el número de streams simultáneos", "Cargar los canales de un proveedor y colocarlos en la lista", "Añadir listas M3U, Xtream Codes y streams sueltos", "Comprobar y renovar inicios de sesión"],
        prompts: [
          { title: "Cuenta ya añadida", text: "Acabo de añadir mi cuenta de waipu.tv en la interfaz. Carga los canales y únelos a los que ya existen. Crea canales nuevos solo donde no haya ninguno que encaje. Enséñame antes el plan." },
          { title: "Añadir una lista", text: "Añade la lista https://example.org/canales.m3u y coloca sus canales. Todo lo que no esté en español va al grupo Internacional." },
        ],
      },
      {
        id: "red",
        nav: "Proxies y DNS",
        title: "Proxies y DNS por proveedor",
        body: ["Cada proveedor y cada cuenta puede usar su propio camino. En tus dispositivos no cambias nada."],
        points: ["Crear y probar proxies HTTP, HTTPS y SOCKS5, con IP de salida y tiempo de respuesta", "Crear y probar conjuntos DNS, normales o con DNS sobre HTTPS", "Asignarlos por separado para inicio de sesión, manifiesto, vídeo y licencia", "Cambiar muchos proveedores y cuentas en un solo encargo"],
        prompts: [
          { title: "Revisar todos los proxies", text: "Prueba todos los proxies y ordénalos por tiempo de respuesta. Dime cuáles fallan y qué proveedores dependen de ellos. No cambies nada todavía." },
          { title: "Ahorrar tráfico", text: "¿Qué proveedores envían el vídeo por un proxy? En Joyn pon solo el vídeo en directo, sin proxy, y deja el resto como está." },
        ],
      },
      {
        id: "canales",
        nav: "Lista de canales",
        title: "Ordenar la lista de canales",
        body: ["Aquí es donde más tiempo ahorras, porque un encargo abarca todos los canales que quieras."],
        points: ["Asignar canales libres y unir duplicados; los temporizadores y las grabaciones se trasladan también", "Renombrar canales, poner logotipos y crear grupos", "Numerar por bloques o indicar un orden exacto", "Ordenar las fuentes por la calidad de imagen medida o por proveedor", "Crear listas de canales propias con su propia dirección", "Ocultar canales a espectadores o dispositivos concretos"],
        prompts: [
          { title: "Ordenar toda la lista", text: "Ordena mi lista de canales. Une solo lo que sea con seguridad el mismo canal, sin versiones regionales ni canales +1. Grupos: Principales, Noticias, Deportes, Infantil, Cine, Documentales, Música, Regionales. Principales desde el 1, Noticias desde el 100, Deportes desde el 200, Infantil desde el 300 y el resto desde el 400. La mejor imagen primero. Enséñame una vista previa corta antes de cada cambio." },
          { title: "Orden exacto", text: "Ordena así: Das Erste, ZDF, ORF 1, ORF 2, RTL, SAT.1, ProSieben, VOX. Estos ocho llevan los números del 1 al 8." },
        ],
      },
      {
        id: "guia",
        nav: "Guía y teletexto",
        title: "Guía de TV, easyEPG y teletexto",
        body: ["Si a un canal le falta la guía, el asistente busca en tus fuentes y en todos los proveedores de easyEPG. StreamCow asigna solo las coincidencias claras; del resto decide el asistente o decides tú."],
        points: ["Encontrar huecos y completarlos de una vez", "Buscar canales en easyEPG, añadirlos y asignarlos", "Añadir fuentes XMLTV y decidir cuál tiene prioridad", "Buscar programas por título, contenido o reparto", "Elegir fuente, coincidencia y orden del teletexto"],
        prompts: [
          { title: "Completar la guía", text: "¿Qué canales no tienen guía? Completa todo lo que esté claro. Para el resto, propónme canales de easyEPG que encajen y espera mi sí." },
          { title: "Añadir teletexto", text: "¿Qué canales no tienen teletexto? Asigna lo que encaje con seguridad. Las versiones regionales pueden usar el teletexto del canal principal." },
        ],
      },
      {
        id: "plex",
        nav: "Plex",
        title: "Canales 24/7 desde Plex",
        body: ["Tu biblioteca se convierte en canales que emiten todo el día y aparecen en la guía. El asistente elige y tú das el visto bueno."],
        points: ["Buscar por género, año, estudio, clasificación por edad y duración", "Mezclar series completas, temporadas, episodios y películas", "Alternar las series o mezclarlo todo", "Ampliar, acortar y reordenar canales existentes"],
        prompts: [
          { title: "Policíacas de los 90", text: "Crea desde Plex un canal 24/7 con series policíacas de los 90. Las series deben alternarse. Enséñame la selección antes de crearlo." },
          { title: "Canal infantil", text: "Haz un canal infantil desde Plex: solo títulos aptos para niños de hasta 6 años y ningún episodio de más de 30 minutos. Llámalo Cine Infantil." },
        ],
      },
      {
        id: "espectadores",
        nav: "Espectadores",
        title: "Espectadores, paquetes y dispositivos",
        body: ["Un paquete decide qué puede ver alguien y en cuántos dispositivos. Puedes dárselo a muchos espectadores a la vez."],
        points: ["Crear, bloquear y eliminar cuentas", "Limitar paquetes a proveedores o grupos, con o sin programas ya emitidos, grabaciones y canales de Plex", "Fijar duración, dispositivos y streams simultáneos", "Vincular Kodi con un código y crear accesos para reproductores como VLC"],
        prompts: [
          { title: "Paquete familiar", text: "Crea el paquete Familia: TV en directo, guía, programas ya emitidos y grabaciones, 3 dispositivos, 2 streams simultáneos. Dáselo a Ana y a Ben durante un año." },
          { title: "Vincular un equipo nuevo", text: "Vincula el equipo de Ana, el código es ABCD-EFGH." },
        ],
      },
      {
        id: "servidor",
        nav: "Grabaciones y servidor",
        title: "Grabaciones, errores y servidor",
        body: ["Para todo lo que no tiene herramienta propia, el asistente busca por sí mismo la función adecuada de la administración."],
        points: ["Grabar programas sueltos y series completas, detener grabaciones en curso", "Ver los streams activos, el ancho de banda y el registro", "Analizar estadísticas por canal, día y mes", "Administrar certificados, el repositorio de Kodi, Telerising y easyEPG"],
        prompts: [
          { title: "Grabar una serie", text: "Busca «Universum» en la guía y graba desde ahora todos los episodios en ORF 2, empezando 5 minutos antes y terminando 10 minutos después." },
          { title: "Revisar el servidor", text: "Revisa mi servidor y no cambies nada: inicios de sesión, canales sin fuente, guía que falta, grabaciones y errores del registro. Dime los tres problemas más importantes y qué harías." },
        ],
      },
      {
        id: "servidor-nuevo",
        nav: "Servidor nuevo",
        title: "Un servidor nuevo en un solo encargo",
        body: ["¿Recién instalado? Con este prompt tu asistente lo recorre todo paso a paso y pregunta donde te necesita:"],
        prompts: [
          {
            title: "Primera configuración",
            text: `Mi servidor StreamCow es nuevo. Configúralo conmigo.

1. Hazte una idea de lo que ya hay.
2. Pregúntame qué proveedores tengo. Las cuentas con contraseña las añado yo en la interfaz; espera a que diga "listo".
3. Carga todos los canales y une el mismo canal de distintos proveedores.
4. Crea grupos razonables y numera por bloques, los canales principales desde el 1.
5. Completa la guía que falte, también con easyEPG.
6. Crea un paquete para mi familia y pregúntame por permisos, dispositivos y duración.

Enséñame una vista previa corta antes de cada paso que cambie algo y espera mi sí. Termina con un resumen de lo que queda pendiente.`,
          },
        ],
        after: "El servidor ya trae cinco encargos así: ordenar la lista de canales, completar la guía, crear un canal desde Plex, configurar un proveedor y revisar el servidor. Los asistentes compatibles los ofrecen como comando.",
      },
      {
        id: "consejos",
        nav: "Buenos prompts",
        title: "Cómo escribir buenos prompts",
        body: ["Los ejemplos no son comandos fijos. Escribe con tus palabras y en tu idioma. Esto ayuda:"],
        points: ["Di qué resultado quieres y menciona las excepciones desde el principio.", "Pide una vista previa antes de los cambios grandes. Muchas herramientas tienen un modo de prueba.", "Indica qué no se debe tocar, por ejemplo otros proveedores o números fijos.", "Pide un resumen. Además, cada cambio queda en el registro."],
      },
      { id: "herramientas", nav: "Todas las herramientas", title: "Todas las herramientas de un vistazo", body: ["No necesitas conocer ninguno de estos nombres, el asistente elige solo. Si quieres los detalles, aquí está la lista completa:"], tools: true },
      {
        id: "seguridad",
        nav: "Seguridad",
        title: "Permisos y privacidad",
        body: ["El asistente ve lo que consulta, y por tanto también su proveedor. Por eso es mejor que escribas tú mismo en la interfaz las contraseñas de las cuentas de TV."],
        points: ["Un token nunca puede más que tu cuenta y se puede limitar a solo lectura.", "Puedes fijar una fecha de caducidad y revocar cualquier token al instante.", "Cada cambio queda en el registro, con el nombre del token."],
      },
    ],
    faq: {
      title: "Preguntas frecuentes sobre el servidor MCP",
      items: [
        { q: "¿Qué asistentes de IA funcionan?", a: "Hay entradas preparadas para Claude Code, OpenCode, Codex, Cursor y VS Code. Otros también funcionan si admiten MCP por HTTP con un token fijo o mediante un comando SSH. Los asistentes que solo inician sesión con OAuth no se pueden conectar." },
        { q: "¿Necesito una clave de API en StreamCow?", a: "No. StreamCow no llama a ningún modelo de IA. Solo necesitas un asistente compatible con MCP y un token de la administración." },
        { q: "¿Puedo usar ORF ON con proxy y SmartDNS a la vez?", a: "Puedes asignar los dos, pero solo uno está activo. Un conjunto DNS en el proveedor tiene prioridad sobre el proxy. Si pones el proveedor en DNS del sistema, vale el proxy." },
        { q: "¿Puede el asistente estropear algo?", a: "Con un token que no sea de solo lectura puede hacer todo lo que puede tu cuenta. Pide ver antes los cambios grandes o crea un token de solo lectura. Eliminar un proveedor exige además una confirmación." },
        { q: "¿Qué no puede hacer?", a: "Las copias de seguridad y las actualizaciones del servidor no pasan por MCP; para eso hay comandos en el servidor. Y solo sabe por mediciones si un canal se ve bien." },
      ],
    },
    more: { anchor: "assistant", label: "Ver la sección MCP de la página de inicio" },
  },
};
