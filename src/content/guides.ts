import { assistantGuide } from "./guide-assistant";
import type { Lang } from "./types";

/** Themenseiten: je Thema eine eigene Adresse und ein Text je Sprache. Aussagen wie auf der Startseite belegen. */
export interface Guide {
  /** Letzter Teil der Adresse, z. B. /de/tvheadend-alternative/ */
  slug: string;
  /** Kurzer Name für Links */
  label: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** Überschrift der Sprungliste; Einträge sind die Abschnitte mit id und nav */
  toc?: string;
  sections: GuideSection[];
  faq?: { title: string; items: { q: string; a: string }[] };
  /** Abschnitt der Startseite, der das Thema vertieft */
  more: { anchor: string; label: string };
}

export interface GuideSection {
  id?: string;
  nav?: string;
  title: string;
  body: string[];
  /** Einrichtung je KI-Assistent */
  setup?: boolean;
  /** Aufträge zum Kopieren */
  prompts?: { title: string; text: string }[];
  /** Ablauf mit den Werkzeugen des MCP-Servers */
  stepsTitle?: string;
  steps?: { text: string; tools: string[] }[];
  points?: string[];
  /** Liste aller Werkzeuge des MCP-Servers */
  tools?: boolean;
  after?: string;
  /** Bildschirmfoto der Startseite mit diesem img */
  shot?: string;
}

export type GuideKey = "tvheadend" | "kodi" | "timeshift" | "plex" | "telerising" | "assistant";
export const guideKeys: GuideKey[] = ["tvheadend", "kodi", "timeshift", "plex", "telerising", "assistant"];

export const guideNav: Record<Lang, { title: string; home: string; install: string }> = {
  de: { title: "Themen", home: "Startseite", install: "So läuft die Installation" },
  en: { title: "Topics", home: "Home", install: "How installation works" },
  es: { title: "Temas", home: "Inicio", install: "Cómo se instala" },
};

export const guides: Record<GuideKey, Record<Lang, Guide>> = {
  tvheadend: {
    de: {
      slug: "tvheadend-alternative",
      label: "Von Tvheadend zu StreamCow",
      title: "Tvheadend oder StreamCow? Vergleich und Umstieg für Kodi | StreamCow",
      description: "Wann sich welches TV-Backend lohnt, was das Kodi-Plugin von StreamCow kann und wie du umsteigst: Streaming-Abos, M3U, Xtream Codes und Plex statt Tuner.",
      h1: "Die Tvheadend-Alternative, wenn dein Fernsehen aus dem Internet kommt",
      lead: "Tvheadend macht aus Antenne, Kabel und Satellit ein TV-Backend. StreamCow macht dasselbe aus Streaming-Abos, Playlists und Plex, mit einem eigenen Plugin für Kodi. Welches passt, entscheidet deine Quelle.",
      sections: [
        { title: "Wann du bei Tvheadend bleibst", body: ["Hast du eine TV-Karte, einen USB-Tuner oder eine Satellitenanlage, ist Tvheadend die richtige Wahl. StreamCow unterstützt keine Tuner, keine Radiosender und kein HTSP. Das Kodi-Add-on pvr.hts funktioniert mit StreamCow also nicht, dafür gibt es ein eigenes."] },
        { title: "Was StreamCow anders macht", body: ["Bei Streaming-Anbietern gibt es keinen Mux und keinen Service, sondern Konten, Sitzungen und Lizenzen. Darum kümmert sich StreamCow direkt:"], points: ["Anmeldung bei Joyn, waipu.tv, Zattoo, ORF ON und weiteren Anbietern, ohne Umweg über eine M3U-Datei", "HLS, DASH und Xtream Codes direkt als Quelle", "Bereits gelaufene Sendungen aufnehmen, bei unverschlüsselten Quellen", "Widevine-Sender: Der Server reicht nur die Lizenzanfrage durch, entschlüsselt wird auf deinem Gerät", "Proxy oder SmartDNS für jeden Anbieter einzeln"], shot: "add" },
        { title: "Ein Kodi-Plugin, das mehr kann als umschalten", body: ["pvr.streamcow bringt Sender, Gruppen, Programm, Timer und Aufnahmen in Kodis TV-Bereich. Der Player steckt im Plugin und ist auf den Server abgestimmt. Dazu kommt, was du sonst vom Fernseher kennst:"], points: ["Rewind-Leiste, auch zurück vor das Einschalten", "Werbeblöcke in der Leiste, wo der Anbieter Schnittmarken liefert", "Videotext mit Seitenwahl", "Untertitel und Tonspuren, live und in der Rückschau", "Verbindungstest mit passender Empfehlung"], shot: "r-ads" },
        { title: "Das Archiv steht im Programm", body: ["Tvheadend kennt vergangene Sendungen nur, wenn sie aufgenommen wurden. StreamCow nutzt das Archiv des Anbieters. Ein grüner Punkt heißt: noch ansehbar. Ein blauer: noch aufnehmbar. Rot mit Schloss heißt: Keine Quelle bietet die Sendung mehr an."], shot: "past" },
        { title: "Ein Sender, mehrere Quellen", body: ["Wie bei Tvheadend kann ein Sender mehrere Quellen haben. StreamCow führt gleiche Sender von selbst zusammen und wechselt zur nächsten Quelle, wenn eine ausfällt oder belegt ist, auch während der Wiedergabe."], shot: "pool" },
        { title: "So steigst du um", body: ["Beide Server können nebeneinander laufen. Du kannst StreamCow also in Ruhe ausprobieren. Eine Übernahme der Tvheadend-Einstellungen gibt es nicht, du richtest die Quellen neu ein."], points: ["StreamCow auf einem Linux-Rechner, als VM oder als Proxmox-Container installieren", "Anbieter anmelden, M3U-Listen und Xtream-Zugänge eintragen. IPTV-Playlists aus Tvheadend nimmst du einfach mit", "Kanalnummern und Gruppen festlegen, gleiche Sender finden von selbst zusammen", "In Kodi pvr.streamcow installieren und mit dem Code koppeln", "pvr.hts in Kodi abschalten, damit Sender nicht doppelt erscheinen"] },
      ],
      faq: {
        title: "Häufige Fragen zum Umstieg",
        items: [
          { q: "Kann ich Tvheadend und StreamCow gleichzeitig nutzen?", a: "Ja. Auf dem Server stören sie sich nicht, solange die Ports frei sind. Kodi kann auch beide Add-ons zugleich verwenden, die Sender beider Server stehen dann in einer Liste." },
          { q: "Kann ich Aufnahmen aus Tvheadend übernehmen?", a: "Nein, StreamCow liest sie nicht ein. Die Dateien bleiben aber normale Videos, die du in Kodi als Videoquelle einbinden kannst." },
          { q: "Erkennt StreamCow Werbung wie Comskip?", a: "Nein, anders. Comskip sucht Werbung im Bild fertiger Aufnahmen. StreamCow liest die Schnittmarken, die Sender selbst mitschicken, und zeigt sie schon live an. Das klappt derzeit, wenn Joyn oder xploreTV den Sender liefert." },
          { q: "Brauche ich eine TV-Karte?", a: "Nein. StreamCow nutzt nur Quellen aus dem Internet oder dem Heimnetz." },
        ],
      },
      more: { anchor: "compare", label: "Zum vollständigen Vergleich" },
    },
    en: {
      slug: "tvheadend-alternative",
      label: "From Tvheadend to StreamCow",
      title: "Tvheadend or StreamCow? Comparison and switching | StreamCow",
      description: "Which TV backend fits, what StreamCow’s Kodi plugin can do and how to switch: streaming subscriptions, M3U, Xtream Codes and Plex instead of a tuner.",
      h1: "The Tvheadend alternative for TV that comes from the internet",
      lead: "Tvheadend turns antenna, cable and satellite into a TV backend. StreamCow does the same for streaming subscriptions, playlists and Plex, with its own plugin for Kodi. Your source decides which one fits.",
      sections: [
        { title: "When to stay with Tvheadend", body: ["If you have a TV card, a USB tuner or a satellite dish, Tvheadend is the right choice. StreamCow does not support tuners, radio channels or HTSP. The Kodi add-on pvr.hts therefore won’t work with StreamCow, which has its own add-on."] },
        { title: "What StreamCow does differently", body: ["Streaming providers have no muxes and services, but accounts, sessions and licenses. StreamCow handles those directly:"], points: ["Sign-in at Joyn, waipu.tv, Zattoo, ORF ON and other providers, without going through an M3U file", "HLS, DASH and Xtream Codes directly as a source", "Recording shows that have already aired, from unencrypted sources", "Widevine channels: the server only passes the license request on, decryption happens on your device", "Proxy or SmartDNS for each provider separately"], shot: "add" },
        { title: "A Kodi plugin that does more than switch channels", body: ["pvr.streamcow brings channels, groups, guide, timers and recordings to Kodi’s TV section. The player is part of the plugin and tuned to the server. On top come the things you know from a TV set:"], points: ["A rewind bar that even goes back to before you tuned in", "Ad breaks on the bar where the provider passes on cue marks", "Teletext with page numbers", "Subtitles and audio tracks, live and in catch-up", "A connection test with a matching recommendation"], shot: "r-ads" },
        { title: "The archive is in the guide", body: ["Tvheadend only knows past shows if they were recorded. StreamCow uses the provider’s archive. A green dot means you can still watch the show, a blue one that you can still record it. Red with a padlock means no source offers it any more."], shot: "past" },
        { title: "One channel, several sources", body: ["As with Tvheadend, a channel can have several sources. StreamCow matches identical channels by itself and moves to the next source when one fails or is busy, even during playback."], shot: "pool" },
        { title: "How to switch", body: ["Both servers can run side by side, so you can try StreamCow at your own pace. Tvheadend settings can’t be imported; you set up your sources again."], points: ["Install StreamCow on a Linux machine, as a VM or as a Proxmox container", "Sign in to your providers and enter M3U playlists and Xtream accounts. IPTV playlists from Tvheadend simply move along", "Set channel numbers and groups; identical channels find each other", "Install pvr.streamcow in Kodi and pair it with the code", "Turn off pvr.hts in Kodi so that channels don’t show up twice"] },
      ],
      faq: {
        title: "Common questions about switching",
        items: [
          { q: "Can I use Tvheadend and StreamCow at the same time?", a: "Yes. They don’t get in each other’s way on the server as long as the ports are free. Kodi can also use both add-ons at once; the channels of both servers then appear in one list." },
          { q: "Can I bring my Tvheadend recordings along?", a: "No, StreamCow does not import them. The files remain normal videos, though, and you can add them to Kodi as a video source." },
          { q: "Does StreamCow detect adverts like Comskip?", a: "No, it works differently. Comskip looks for adverts in the picture of finished recordings. StreamCow reads the cue marks that channels send themselves and shows them while you watch live. This currently works when Joyn or xploreTV delivers the channel." },
          { q: "Do I need a TV card?", a: "No. StreamCow only uses sources from the internet or your home network." },
        ],
      },
      more: { anchor: "compare", label: "See the full comparison" },
    },
    es: {
      slug: "alternativa-tvheadend",
      label: "De Tvheadend a StreamCow",
      title: "¿Tvheadend o StreamCow? Comparación y cambio | StreamCow",
      description: "Qué backend de TV te conviene, qué puede hacer el plugin de Kodi de StreamCow y cómo cambiarte: streaming, M3U, Xtream Codes y Plex en vez de sintonizador.",
      h1: "La alternativa a Tvheadend cuando tu TV llega por internet",
      lead: "Tvheadend convierte antena, cable y satélite en un backend de TV. StreamCow hace lo mismo con suscripciones de streaming, listas y Plex, con un plugin propio para Kodi. La elección depende de tu fuente.",
      sections: [
        { title: "Cuándo quedarte con Tvheadend", body: ["Si tienes una tarjeta de TV, un sintonizador USB o una parabólica, Tvheadend es la opción correcta. StreamCow no admite sintonizadores, emisoras de radio ni HTSP. Por eso el add-on pvr.hts de Kodi no funciona con StreamCow, que tiene el suyo propio."] },
        { title: "Qué hace StreamCow de otra manera", body: ["Los proveedores de streaming no tienen múltiplex ni servicios, sino cuentas, sesiones y licencias. De eso se ocupa StreamCow directamente:"], points: ["Inicio de sesión en Joyn, waipu.tv, Zattoo, ORF ON y otros proveedores, sin pasar por un archivo M3U", "HLS, DASH y Xtream Codes directamente como fuente", "Grabar programas que ya se emitieron, con fuentes sin cifrar", "Canales con Widevine: el servidor solo pasa la petición de licencia, el descifrado ocurre en tu dispositivo", "Proxy o SmartDNS para cada proveedor por separado"], shot: "add" },
        { title: "Un plugin de Kodi que hace más que cambiar de canal", body: ["pvr.streamcow lleva canales, grupos, guía, temporizadores y grabaciones a la sección de TV de Kodi. El reproductor forma parte del plugin y está ajustado al servidor. Y se suma lo que conoces del televisor:"], points: ["Barra de rebobinado, incluso hasta antes de encender", "Bloques de publicidad en la barra, si el proveedor transmite las marcas", "Teletexto con números de página", "Subtítulos y pistas de audio, en directo y en programas ya emitidos", "Prueba de conexión con una recomendación adecuada"], shot: "r-ads" },
        { title: "El archivo está en la guía", body: ["Tvheadend solo conoce los programas pasados si se grabaron. StreamCow usa el archivo del proveedor. Un punto verde indica que todavía puedes ver el programa; uno azul, que todavía puedes grabarlo. Rojo con candado significa que ninguna fuente lo ofrece ya."], shot: "past" },
        { title: "Un canal, varias fuentes", body: ["Como en Tvheadend, un canal puede tener varias fuentes. StreamCow agrupa por sí solo los canales iguales y pasa a la siguiente fuente cuando una falla o está ocupada, también durante la reproducción."], shot: "pool" },
        { title: "Cómo cambiarte", body: ["Los dos servidores pueden funcionar en paralelo, así que puedes probar StreamCow con calma. Los ajustes de Tvheadend no se importan: las fuentes se configuran de nuevo."], points: ["Instala StreamCow en un equipo con Linux, como máquina virtual o como contenedor de Proxmox", "Inicia sesión en tus proveedores y añade listas M3U y accesos Xtream. Las listas IPTV de Tvheadend te las llevas tal cual", "Define números de canal y grupos; los canales iguales se encuentran solos", "Instala pvr.streamcow en Kodi y vincúlalo con el código", "Desactiva pvr.hts en Kodi para que los canales no aparezcan dos veces"] },
      ],
      faq: {
        title: "Preguntas frecuentes sobre el cambio",
        items: [
          { q: "¿Puedo usar Tvheadend y StreamCow a la vez?", a: "Sí. En el servidor no se molestan mientras los puertos estén libres. Kodi también puede usar los dos add-ons a la vez; los canales de ambos servidores aparecen entonces en una sola lista." },
          { q: "¿Puedo llevarme mis grabaciones de Tvheadend?", a: "No, StreamCow no las importa. Pero los archivos siguen siendo videos normales y puedes añadirlos a Kodi como fuente de video." },
          { q: "¿StreamCow detecta la publicidad como Comskip?", a: "No, lo hace de otra forma. Comskip busca la publicidad en la imagen de grabaciones terminadas. StreamCow lee las marcas que envían los propios canales y las muestra ya en directo. Por ahora funciona cuando el canal llega por Joyn o xploreTV." },
          { q: "¿Necesito una tarjeta de TV?", a: "No. StreamCow solo usa fuentes de internet o de tu red local." },
        ],
      },
      more: { anchor: "compare", label: "Ver la comparación completa" },
    },
  },
  kodi: {
    de: {
      slug: "kodi-live-tv",
      label: "Live-TV in Kodi",
      title: "Live-TV in Kodi mit eigenem PVR-Plugin: Zattoo, Joyn, IPTV | StreamCow",
      description: "Zattoo, waipu.tv, Joyn, ORF ON und M3U-Listen in Kodi 21 und 22 schauen: eine Senderliste mit Programmführer, Rückschau, Aufnahmen, Untertiteln und Videotext.",
      h1: "Live-TV in Kodi: alle Abos in einer Senderliste",
      lead: "Statt für jeden Anbieter ein eigenes Add-on zu pflegen, richtest du die Konten einmal auf deinem Server ein. In Kodi steht danach eine einzige Senderliste.",
      sections: [
        { title: "Ein PVR-Add-on für alle Quellen", body: ["pvr.streamcow zeigt Sender, Programm und Aufnahmen dort, wo Kodi sie erwartet: im Bereich TV. Umschalten funktioniert mit hoch, runter und Kanalnummer, egal von welchem Anbieter der Sender kommt."], shot: "channels" },
        { title: "Zurückspulen und verpasste Sendungen", body: ["Ein Druck nach links öffnet die Rewind-Leiste. Du springst zum Anfang der Sendung oder zur Sendung davor. Über das Programm startest du auch Sendungen von gestern. Wie weit es zurückgeht, bestimmt der Anbieter."], shot: "r-open" },
        { title: "Schnell umschalten", body: ["Plugin und Server sind aufeinander abgestimmt. Beim Umschalten laden Bild und Ton schon, während die Lizenz noch unterwegs ist, und der alte Sender wird im Hintergrund geschlossen. Die Nachbarsender hält der Server bereit, soweit der Anbieter das zulässt."], points: ["Der Player für DASH und HLS ist eingebaut, auf Basis von Kodis inputstream.adaptive", "Das Programm liegt auf dem Gerät, nachgeladen werden nur Änderungen", "Hängt ein Sender, öffnet ihn das Plugin von selbst neu"] },
        { title: "Videotext", body: ["Ein Knopf in der Player-Leiste öffnet Seite 100. Du tippst Seitenzahlen, blätterst mit hoch und runter oder folgst den Links. Ohne Zifferntasten gibst du die Seite über OK ein. Videotext gibt es für Sender mit passender Online-Quelle, du schaltest ihn einmal auf dem Server ein."], shot: "teletext" },
        { title: "Untertitel und Tonspuren", body: ["Beides wählst du im Player, live und in der Rückschau. Liefert die Quelle Farben je Sprecher, zeigt Kodi sie an. Bei einigen Sendern ohne passende Spur nimmt StreamCow die Untertitel aus dem Videotext."], shot: "subs" },
        { title: "Was du brauchst", body: ["Das Plugin läuft mit Kodi 21 und mit Kodi 22, das noch eine Vorabversion ist."], points: ["Einen StreamCow-Server im Heimnetz, der das Add-on gleich mitliefert", "Eigene Konten bei den Anbietern, sofern sie eines verlangen", "Für verschlüsselte Sender Widevine: Android hat es an Bord, unter Linux und Windows richtest du es in Kodi ein", "Kein Xbox, iPhone, iPad oder Apple TV: Dort lässt Kodi solche Add-ons nicht nachinstallieren"], shot: "pair" },
      ],
      more: { anchor: "kodi", label: "Das Kodi-Plugin im Detail" },
    },
    en: {
      slug: "kodi-live-tv",
      label: "Live TV in Kodi",
      title: "Live TV in Kodi with its own PVR plugin: Zattoo, Joyn, M3U | StreamCow",
      description: "Watch Zattoo, waipu.tv, Joyn, ORF ON and M3U playlists in Kodi 21 and 22: one channel list with guide, catch-up, recordings, subtitles and teletext.",
      h1: "Live TV in Kodi: all subscriptions in one channel list",
      lead: "Instead of maintaining a separate add-on for every provider, you set up the accounts once on your server. Kodi then shows a single channel list.",
      sections: [
        { title: "One PVR add-on for every source", body: ["pvr.streamcow puts channels, guide and recordings where Kodi expects them: in the TV section. You zap with up, down or the channel number, no matter which provider a channel comes from."], shot: "channels" },
        { title: "Rewind and missed shows", body: ["Press left to open the rewind bar. Jump to the start of the show or to the one before it. From the guide you can also start yesterday’s shows. The provider decides how far back you can go."], shot: "r-open" },
        { title: "Fast channel switching", body: ["Plugin and server are tuned to each other. When you switch, picture and sound are already loading while the license is still on its way, and the old channel is closed in the background. The server keeps neighbouring channels ready where the provider allows it."], points: ["The player for DASH and HLS is built in, based on Kodi’s inputstream.adaptive", "The guide is stored on the device, only changes are loaded again", "If a channel freezes, the plugin reopens it by itself"] },
        { title: "Teletext", body: ["A button in the player bar opens page 100. Type page numbers, flip with up and down or follow the links. Without number keys, press OK to enter a page. Teletext is available for channels with a matching online source; you switch it on once on the server."], shot: "teletext" },
        { title: "Subtitles and audio tracks", body: ["You choose both in the player, live and in catch-up. If the source provides a colour per speaker, Kodi shows it. On some channels without a suitable track, StreamCow takes the subtitles from teletext."], shot: "subs" },
        { title: "What you need", body: ["The plugin runs on Kodi 21 and on Kodi 22, which is still a pre-release."], points: ["A StreamCow server in your home network, which delivers the add-on as well", "Your own accounts with the providers that require one", "Widevine for encrypted channels: Android has it built in, on Linux and Windows you set it up in Kodi", "No Xbox, iPhone, iPad or Apple TV: Kodi doesn’t allow add-ons like this to be added there"], shot: "pair" },
      ],
      more: { anchor: "kodi", label: "The Kodi plugin in detail" },
    },
    es: {
      slug: "tv-en-directo-kodi",
      label: "TV en directo en Kodi",
      title: "TV en directo en Kodi con plugin PVR propio: Zattoo, M3U | StreamCow",
      description: "Zattoo, waipu.tv, Joyn, ORF ON y listas M3U en Kodi 21 y 22: una sola lista de canales con guía, programas ya emitidos, grabaciones, subtítulos y teletexto.",
      h1: "TV en directo en Kodi: todas tus suscripciones en una lista",
      lead: "En vez de mantener un add-on por proveedor, configuras las cuentas una vez en tu servidor. Kodi muestra después una única lista de canales.",
      sections: [
        { title: "Un add-on PVR para todas las fuentes", body: ["pvr.streamcow coloca canales, guía y grabaciones donde Kodi los espera: en la sección de TV. Cambias de canal con arriba, abajo o el número, venga del proveedor que venga."], shot: "channels" },
        { title: "Retroceder y ver lo que te perdiste", body: ["Pulsa izquierda para abrir la barra de rebobinado. Salta al principio del programa o al anterior. Desde la guía también puedes ver programas de ayer. Hasta dónde se puede retroceder lo decide el proveedor."], shot: "r-open" },
        { title: "Cambiar de canal rápido", body: ["Plugin y servidor están ajustados el uno al otro. Al cambiar, la imagen y el sonido ya se cargan mientras la licencia está en camino, y el canal anterior se cierra en segundo plano. El servidor tiene listos los canales vecinos, si el proveedor lo permite."], points: ["El reproductor para DASH y HLS viene incluido, basado en inputstream.adaptive de Kodi", "La guía se guarda en el dispositivo y solo se cargan los cambios", "Si un canal se bloquea, el plugin lo reabre solo"] },
        { title: "Teletexto", body: ["Un botón en la barra del reproductor abre la página 100. Escribe números de página, pasa páginas con arriba y abajo o sigue los enlaces. Si no tienes teclas numéricas, pulsa OK para escribir la página. Hay teletexto para canales con una fuente en línea adecuada; se activa una vez en el servidor."], shot: "teletext" },
        { title: "Subtítulos y pistas de audio", body: ["Ambos se eligen en el reproductor, en directo y en programas ya emitidos. Si la fuente ofrece un color por personaje, Kodi lo muestra. En algunos canales sin pista adecuada, StreamCow toma los subtítulos del teletexto."], shot: "subs" },
        { title: "Qué necesitas", body: ["El plugin funciona con Kodi 21 y con Kodi 22, que aún es una versión preliminar."], points: ["Un servidor StreamCow en tu red, que también te da el add-on", "Cuentas propias en los proveedores que las exijan", "Widevine para los canales cifrados: Android ya lo trae, en Linux y Windows se configura en Kodi", "Ni Xbox, ni iPhone, iPad o Apple TV: allí Kodi no permite instalar add-ons de este tipo"], shot: "pair" },
      ],
      more: { anchor: "kodi", label: "El plugin de Kodi en detalle" },
    },
  },
  timeshift: {
    de: {
      slug: "kodi-timeshift-werbung",
      label: "Timeshift und Werbung in Kodi",
      title: "Timeshift in Kodi: zurückspulen und Werbung erkennen | StreamCow",
      description: "Live-TV in Kodi zurückspulen, auch vor den Zeitpunkt des Einschaltens. Die Rewind-Leiste zeigt Sendungsgrenzen und, wo der Sender sie meldet, Werbeblöcke.",
      h1: "Timeshift in Kodi: zurückspulen und sehen, wo Werbung lief",
      lead: "Eine Zeitleiste unter dem laufenden Bild zeigt Sendungen, Werbeblöcke und wie weit es zurückgeht. Du wählst das Ziel und landest nicht auf gut Glück irgendwo.",
      sections: [
        { title: "Zurückspulen, auch vor das Einschalten", body: ["Klassisches Timeshift puffert erst ab dem Moment, in dem du einschaltest. StreamCow nutzt das Rückspulfenster des Anbieters. Du kannst also mitten in einen Film schalten und ihn trotzdem von vorn sehen. Wie weit es zurückgeht, reicht je nach Anbieter von 45 Minuten bis zu mehreren Tagen."], points: ["◀ und ▶ verschieben das Ziel um 10 Sekunden, gedrückt halten geht schneller", "▲ springt zum Anfang der Sendung, noch einmal zur Sendung davor", "OK springt, ■ bringt dich zurück zu Live"], shot: "r-open" },
        { title: "Werbeblöcke farbig in der Zeitleiste", body: ["Viele Sender kennzeichnen Beginn und Ende ihrer Werbung mit technischen Schnittmarken nach dem Standard SCTE-35. Reicht dein Anbieter sie weiter, zeichnet StreamCow die Blöcke lila in die Leiste. Steht das Ziel in einem Block, liest du „Werbung bis“ mit der Uhrzeit."], shot: "r-ads" },
        { title: "Am Ende der Werbung weiterschauen", body: ["Halte in einem Werbeblock ▶ gedrückt: Das Ziel stoppt genau an dessen Ende. Ein Druck auf OK, und die Sendung geht weiter. StreamCow springt nicht von selbst und schneidet nichts heraus, auch nicht aus Aufnahmen."], shot: "r-adend" },
        { title: "Bei welchen Sendern das klappt", body: ["Schnittmarken liefern derzeit Joyn (Deutschland und Österreich) und xploreTV, und auch dort nicht für jeden Sender. Schaust du denselben Sender über einen anderen Anbieter, kann StreamCow die Marken übernehmen, sofern Joyn oder xploreTV als weitere Quelle eingerichtet ist und sich beide Bilder zeitlich abgleichen lassen. Ohne Marken bleibt die Leiste einfarbig, zurückspulen kannst du trotzdem."], points: ["Kodi 21 oder 22 mit dem Plugin pvr.streamcow ab Version 1.4.3", "In der Leiste steht „Werbung“ als Legende, sobald Blöcke bekannt sind", "Eigene Sender aus Plex haben keine Werbung und deshalb keine Marken"] },
      ],
      more: { anchor: "rewind", label: "Die Rewind-Leiste im Video" },
    },
    en: {
      slug: "kodi-timeshift-ad-breaks",
      label: "Timeshift and ad breaks in Kodi",
      title: "Kodi timeshift: rewind live TV and see ad breaks | StreamCow",
      description: "Rewind live TV in Kodi, even to before you tuned in. The rewind bar shows where shows start and, if the channel signals them, where the ad breaks are.",
      h1: "Timeshift in Kodi: rewind live TV and see where the adverts were",
      lead: "A timeline below the running picture shows programmes, ad breaks and how far back you can go. You pick the target instead of skipping around blindly.",
      sections: [
        { title: "Rewind to before you tuned in", body: ["Classic timeshift only buffers from the moment you switch on. StreamCow uses the provider’s rewind window. You can tune in halfway through a film and still watch it from the start. Depending on the provider, you can go back from 45 minutes to several days."], points: ["◀ and ▶ move the target by 10 seconds, hold to go faster", "▲ jumps to the start of the show, press again for the one before", "OK jumps, ■ takes you back to live"], shot: "r-open" },
        { title: "Ad breaks in colour on the timeline", body: ["Many channels mark the start and end of their adverts with technical cue marks, using the SCTE-35 standard. If your provider passes them on, StreamCow draws the breaks in purple on the bar. When the target is inside one, you read “Adverts until” and the time."], shot: "r-ads" },
        { title: "Pick up where the adverts end", body: ["Hold ▶ inside an ad break and the target stops exactly at its end. Press OK and the show goes on. StreamCow never skips by itself and cuts nothing out, not from recordings either."], shot: "r-adend" },
        { title: "Which channels it works on", body: ["Cue marks currently come from Joyn (Germany and Austria) and xploreTV, and not for every channel there. If you watch the same channel through another provider, StreamCow can carry the marks over, as long as Joyn or xploreTV is set up as a further source and the two pictures can be aligned in time. Without marks the bar stays plain, and you can still rewind."], points: ["Kodi 21 or 22 with the pvr.streamcow plugin, version 1.4.3 or later", "The bar shows “Adverts” as a legend once breaks are known", "Your own channels from Plex have no adverts and therefore no marks"] },
      ],
      more: { anchor: "rewind", label: "See the rewind bar on video" },
    },
    es: {
      slug: "timeshift-kodi-publicidad",
      label: "Timeshift y publicidad en Kodi",
      title: "Timeshift en Kodi: rebobina y localiza la publicidad | StreamCow",
      description: "Rebobina la TV en directo en Kodi, incluso a antes de encender. La barra muestra dónde empieza cada programa y, si el canal lo indica, dónde hubo publicidad.",
      h1: "Timeshift en Kodi: rebobina y ve dónde hubo publicidad",
      lead: "Una línea de tiempo bajo la imagen muestra los programas, los bloques de publicidad y hasta dónde puedes retroceder. Tú eliges el destino, sin saltar a ciegas.",
      sections: [
        { title: "Rebobinar a antes de encender", body: ["El timeshift clásico solo guarda desde el momento en que enciendes. StreamCow usa la ventana de rebobinado del proveedor. Puedes llegar a mitad de una película y verla desde el principio. Según el proveedor, se puede retroceder desde 45 minutos hasta varios días."], points: ["◀ y ▶ mueven el destino 10 segundos; mantén pulsado para ir más rápido", "▲ salta al inicio del programa; otra vez, al anterior", "OK salta y ■ te devuelve al directo"], shot: "r-open" },
        { title: "La publicidad, en color en la línea de tiempo", body: ["Muchos canales señalan el inicio y el final de su publicidad con marcas técnicas según el estándar SCTE-35. Si tu proveedor las transmite, StreamCow dibuja los bloques en morado. Cuando el destino está dentro de uno, lees “Publicidad hasta las” y la hora."], shot: "r-ads" },
        { title: "Seguir donde termina la publicidad", body: ["Mantén pulsado ▶ dentro de un bloque y el destino se detiene justo en su final. Pulsa OK y sigue el programa. StreamCow no salta por su cuenta ni recorta nada, tampoco en las grabaciones."], shot: "r-adend" },
        { title: "En qué canales funciona", body: ["Por ahora transmiten marcas Joyn (Alemania y Austria) y xploreTV, y tampoco en todos sus canales. Si ves el mismo canal con otro proveedor, StreamCow puede trasladar las marcas, siempre que Joyn o xploreTV esté configurado como otra fuente y se puedan sincronizar ambas imágenes. Sin marcas, la barra se ve de un solo color y puedes rebobinar igual."], points: ["Kodi 21 o 22 con el plugin pvr.streamcow, versión 1.4.3 o posterior", "La barra muestra “Publicidad” como leyenda en cuanto se conocen los bloques", "Tus propios canales de Plex no tienen publicidad y, por tanto, tampoco marcas"] },
      ],
      more: { anchor: "rewind", label: "La barra de rebobinado en vídeo" },
    },
  },
  plex: {
    de: {
      slug: "plex-24-7-sender",
      label: "24/7-Sender aus Plex",
      title: "Eigene 24/7-Sender aus Plex-Playlists erstellen | StreamCow",
      description: "Aus einer Plex-Playlist wird ein TV-Sender mit Programmführer, der rund um die Uhr läuft. In Kodi, im Browser und in IPTV-Apps, ohne dauerhaft zu streamen.",
      h1: "Eigene 24/7-Sender aus deinen Plex-Playlists",
      lead: "Lieblingsserie einschalten statt aussuchen: StreamCow macht aus jeder Video-Playlist in Plex einen Sender, der nach festem Programm läuft.",
      sections: [
        { title: "In drei Schritten zum eigenen Sender", body: ["In StreamCow verbindest du einmal deinen Plex-Server. Danach genügt Plex:"], points: ["Playlist mit Folgen oder Filmen anlegen", "StreamCow gleicht alle zwei Minuten ab und legt den Sender an", "Sender einschalten, du landest mitten im laufenden Programm"], shot: "plexlist" },
        { title: "Mit echtem Programmführer", body: ["Aus den Laufzeiten entsteht ein Sendeplan für 14 Tage im Voraus, mit Bild, Beschreibung, Staffel und Folge aus Plex. Verpasstes holst du über die Rückschau nach. Nach dem letzten Titel beginnt die Playlist von vorn."], shot: "247" },
        { title: "Kein Dauerstream im Hintergrund", body: ["Schaut niemand zu, läuft auch nichts. StreamCow hält nur den Sendeplan und einen kleinen Index der nächsten Folgen bereit. Der Stream startet beim Einschalten an der richtigen Stelle und endet kurz nach dem letzten Zuschauer. Passende Formate werden kopiert, nur der Rest wird umgerechnet."] },
      ],
      more: { anchor: "plex", label: "Plex-Sender im Detail" },
    },
    en: {
      slug: "plex-24-7-channels",
      label: "24/7 channels from Plex",
      title: "Create your own 24/7 channels from Plex playlists | StreamCow",
      description: "Turn a Plex playlist into a TV channel with a guide that runs around the clock. In Kodi, in the browser and in IPTV apps, without streaming non-stop.",
      h1: "Your own 24/7 channels from Plex playlists",
      lead: "Switch on your favourite series instead of choosing an episode: StreamCow turns every video playlist in Plex into a channel with a fixed schedule.",
      sections: [
        { title: "Your own channel in three steps", body: ["You connect your Plex server to StreamCow once. After that, Plex is all you need:"], points: ["Create a playlist with episodes or films", "StreamCow syncs every two minutes and creates the channel", "Tune in and land in the middle of the current show"], shot: "plexlist" },
        { title: "With a real TV guide", body: ["The running times become a schedule for 14 days ahead, with image, description, season and episode from Plex. Catch-up lets you watch what you missed. After the last title the playlist starts over."], shot: "247" },
        { title: "No permanent stream in the background", body: ["When nobody watches, nothing runs. StreamCow keeps only the schedule and a small index of the next items ready. The stream starts at the right position when you tune in and ends shortly after the last viewer leaves. Suitable formats are copied, only the rest is converted."] },
      ],
      more: { anchor: "plex", label: "Plex channels in detail" },
    },
    es: {
      slug: "canales-plex-24-7",
      label: "Canales 24/7 con Plex",
      title: "Crea canales 24/7 con tus listas de Plex | StreamCow",
      description: "Convierte una lista de Plex en un canal de TV con guía que funciona las 24 horas. En Kodi, en el navegador y en apps IPTV, sin emitir todo el tiempo.",
      h1: "Tus propios canales 24/7 a partir de listas de Plex",
      lead: "Enciende tu serie favorita en lugar de elegir episodio: StreamCow convierte cada lista de vídeo de Plex en un canal con programación fija.",
      sections: [
        { title: "Tu canal en tres pasos", body: ["Conectas tu servidor Plex a StreamCow una sola vez. Después basta con Plex:"], points: ["Crea una lista con episodios o películas", "StreamCow la sincroniza cada dos minutos y crea el canal", "Enciende el canal y entra en mitad de lo que se está emitiendo"], shot: "plexlist" },
        { title: "Con una guía de verdad", body: ["Las duraciones se convierten en una programación de 14 días, con imagen, descripción, temporada y episodio de Plex. Lo que te perdiste lo puedes ver después. Tras el último título, la lista vuelve a empezar."], shot: "247" },
        { title: "Sin emisión permanente", body: ["Si nadie mira, no se emite nada. StreamCow solo mantiene la programación y un pequeño índice de lo que viene. El stream empieza en el punto correcto cuando enciendes y termina poco después del último espectador. Los formatos adecuados se copian; solo se convierte el resto."] },
      ],
      more: { anchor: "plex", label: "Los canales de Plex en detalle" },
    },
  },
  telerising: {
    de: {
      slug: "telerising-docker",
      label: "Telerising und easyEPG mit Docker",
      title: "Telerising und easyEPG mit Docker, fertig eingerichtet | StreamCow",
      description: "Telerising und easyEPG laufen im StreamCow-Image fertig eingerichtet mit: Anbieter hinzufügen, Sender und Programm erscheinen in Kodi und im Browser.",
      h1: "Telerising und easyEPG mit Docker, ohne Einrichtungsmarathon",
      lead: "Beide Projekte aus der Kodinerds-Community sind im StreamCow-Image vorinstalliert und mit der Senderliste verbunden. Playlists und Programm musst du nicht mehr von Hand verknüpfen.",
      sections: [
        { title: "Telerising: Anbieter hinzufügen, fertig", body: ["Du meldest dich in der Telerising-Oberfläche bei deinem Anbieter an. Sekunden später stehen seine Sender in StreamCow, als eigene Quelle mit Priorität, Ausfallschutz und Rückschau. Änderst oder löschst du den Anbieter, gleicht sich das von selbst ab."], shot: "telerising" },
        { title: "easyEPG: Programm für Sender ohne eigenes", body: ["Bringt eine Playlist kein Programm mit, holt easyEPG es aus einer seiner Quellen. StreamCow liest das Ergebnis automatisch ein."], shot: "easyepg" },
        { title: "Was StreamCow ergänzt", body: ["Untertitel, Audiodeskription, weitere Bildstufen oder Vorschaubilder fragt StreamCow selbst ab, wenn Telerising sie nicht liefert und die Quelle sie hergibt. Mit Teleboy ist das geprüft. Startet Telerising neu, überbrückt StreamCow laufende Sender."], shot: "services" },
      ],
      more: { anchor: "providers", label: "Alle Anbieter, auch über Telerising" },
    },
    en: {
      slug: "telerising-docker",
      label: "Telerising and easyEPG with Docker",
      title: "Telerising and easyEPG with Docker, ready to use | StreamCow",
      description: "Telerising and easyEPG come preconfigured in the StreamCow image: add a provider and its channels and guide appear in Kodi and in the browser.",
      h1: "Telerising and easyEPG with Docker, already set up",
      lead: "Both projects from the Kodinerds community are preinstalled in the StreamCow image and connected to the channel list. No more linking playlists and guide data by hand.",
      sections: [
        { title: "Telerising: add a provider, done", body: ["You sign in to your provider in the Telerising interface. Seconds later its channels are in StreamCow, as a source of its own with priority, failover and catch-up. Change or delete the provider and StreamCow follows by itself."], shot: "telerising" },
        { title: "easyEPG: a guide for channels without one", body: ["If a playlist has no guide data, easyEPG fetches it from one of its sources. StreamCow imports the result automatically."], shot: "easyepg" },
        { title: "What StreamCow adds", body: ["StreamCow requests subtitles, audio description, further quality levels or preview images itself when Telerising doesn’t deliver them and the source has them. This has been verified with Teleboy. If Telerising restarts, StreamCow bridges running channels."], shot: "services" },
      ],
      more: { anchor: "providers", label: "All providers, including Telerising" },
    },
    es: {
      slug: "telerising-docker",
      label: "Telerising y easyEPG con Docker",
      title: "Telerising y easyEPG con Docker, ya configurados | StreamCow",
      description: "Telerising y easyEPG vienen configurados en la imagen de StreamCow: añade un proveedor y sus canales y su guía aparecen en Kodi y en el navegador.",
      h1: "Telerising y easyEPG con Docker, ya configurados",
      lead: "Los dos proyectos de la comunidad Kodinerds vienen preinstalados en la imagen de StreamCow y conectados a la lista de canales. Ya no hay que enlazar listas y guías a mano.",
      sections: [
        { title: "Telerising: añade un proveedor y listo", body: ["Inicias sesión con tu proveedor en la interfaz de Telerising. Segundos después sus canales están en StreamCow, como fuente propia con prioridad, respaldo y programas ya emitidos. Si cambias o borras el proveedor, StreamCow se actualiza solo."], shot: "telerising" },
        { title: "easyEPG: guía para canales que no la traen", body: ["Si una lista no incluye programación, easyEPG la obtiene de una de sus fuentes. StreamCow importa el resultado automáticamente."], shot: "easyepg" },
        { title: "Qué añade StreamCow", body: ["StreamCow pide por su cuenta subtítulos, audiodescripción, más niveles de calidad o imágenes de vista previa cuando Telerising no los entrega y la fuente los tiene. Está comprobado con Teleboy. Si Telerising se reinicia, StreamCow mantiene los canales en marcha."], shot: "services" },
      ],
      more: { anchor: "providers", label: "Todos los proveedores, también con Telerising" },
    },
  },
  assistant: assistantGuide,
};
