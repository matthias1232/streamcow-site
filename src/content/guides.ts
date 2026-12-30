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
  sections: { title: string; body: string[]; points?: string[]; /** Bildschirmfoto der Startseite mit diesem img */ shot?: string }[];
  /** Abschnitt der Startseite, der das Thema vertieft */
  more: { anchor: string; label: string };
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
      label: "Tvheadend-Alternative für Streaming",
      title: "Tvheadend-Alternative für IPTV und Streaming-Abos | StreamCow",
      description: "Tvheadend oder StreamCow? Wann sich welches TV-Backend lohnt: Tuner und Satellit hier, Zattoo, waipu.tv, Joyn, M3U und Plex dort. Ehrlich verglichen.",
      h1: "Die Tvheadend-Alternative, wenn dein Fernsehen aus dem Internet kommt",
      lead: "Tvheadend macht aus Antenne, Kabel und Satellit ein TV-Backend. StreamCow macht dasselbe aus Streaming-Abos, Playlists und Plex. Welches passt, entscheidet deine Quelle.",
      sections: [
        { title: "Wann du bei Tvheadend bleibst", body: ["Hast du eine TV-Karte, einen USB-Tuner oder eine Satellitenanlage, ist Tvheadend die richtige Wahl. StreamCow unterstützt keine Tuner und spricht kein HTSP. Das Kodi-Add-on pvr.hts funktioniert mit StreamCow also nicht, dafür gibt es ein eigenes."] },
        { title: "Was StreamCow anders macht", body: ["Bei Streaming-Anbietern gibt es keinen Mux und keinen Service, sondern Konten, Sitzungen und Lizenzen. Darum kümmert sich StreamCow direkt:"], points: ["Anmeldung bei Joyn, waipu.tv, Zattoo, ORF ON und weiteren Anbietern, ohne Umweg über eine M3U-Datei", "Rückschau aus dem Archiv des Anbieters, auch für die Zeit vor dem Einschalten", "Bereits gelaufene Sendungen aufnehmen, bei unverschlüsselten Quellen", "Widevine-Sender: Der Server reicht nur die Lizenzanfrage durch, entschlüsselt wird auf deinem Gerät", "Proxy oder SmartDNS für jeden Anbieter einzeln"], shot: "add" },
        { title: "Ein Sender, mehrere Quellen", body: ["Wie bei Tvheadend kann ein Sender mehrere Quellen haben. StreamCow führt gleiche Sender von selbst zusammen und wechselt zur nächsten Quelle, wenn eine ausfällt oder belegt ist, auch während der Wiedergabe."], shot: "pool" },
      ],
      more: { anchor: "compare", label: "Zum vollständigen Vergleich" },
    },
    en: {
      slug: "tvheadend-alternative",
      label: "Tvheadend alternative for streaming",
      title: "Tvheadend alternative for IPTV and streaming TV | StreamCow",
      description: "Tvheadend or StreamCow? Which TV backend fits: tuners and satellite on one side, Zattoo, Joyn, M3U, Xtream and Plex on the other. An honest comparison.",
      h1: "The Tvheadend alternative for TV that comes from the internet",
      lead: "Tvheadend turns antenna, cable and satellite into a TV backend. StreamCow does the same for streaming subscriptions, playlists and Plex. Your source decides which one fits.",
      sections: [
        { title: "When to stay with Tvheadend", body: ["If you have a TV card, a USB tuner or a satellite dish, Tvheadend is the right choice. StreamCow does not support tuners and does not speak HTSP. The Kodi add-on pvr.hts therefore won’t work with StreamCow, which has its own add-on."] },
        { title: "What StreamCow does differently", body: ["Streaming providers have no muxes and services, but accounts, sessions and licenses. StreamCow handles those directly:"], points: ["Sign-in at Joyn, waipu.tv, Zattoo, ORF ON and other providers, without going through an M3U file", "Catch-up from the provider’s archive, including the time before you tuned in", "Recording shows that have already aired, from unencrypted sources", "Widevine channels: the server only passes the license request on, decryption happens on your device", "Proxy or SmartDNS for each provider separately"], shot: "add" },
        { title: "One channel, several sources", body: ["As with Tvheadend, a channel can have several sources. StreamCow matches identical channels by itself and moves to the next source when one fails or is busy, even during playback."], shot: "pool" },
      ],
      more: { anchor: "compare", label: "See the full comparison" },
    },
    es: {
      slug: "alternativa-tvheadend",
      label: "Alternativa a Tvheadend para streaming",
      title: "Alternativa a Tvheadend para IPTV y streaming | StreamCow",
      description: "¿Tvheadend o StreamCow? Qué backend de TV te conviene: sintonizadores y satélite en uno; Zattoo, Joyn, M3U, Xtream y Plex en el otro. Comparación honesta.",
      h1: "La alternativa a Tvheadend cuando tu TV llega por internet",
      lead: "Tvheadend convierte antena, cable y satélite en un backend de TV. StreamCow hace lo mismo con suscripciones de streaming, listas y Plex. La elección depende de tu fuente.",
      sections: [
        { title: "Cuándo quedarte con Tvheadend", body: ["Si tienes una tarjeta de TV, un sintonizador USB o una parabólica, Tvheadend es la opción correcta. StreamCow no admite sintonizadores ni habla HTSP. Por eso el add-on pvr.hts de Kodi no funciona con StreamCow, que tiene el suyo propio."] },
        { title: "Qué hace StreamCow de otra manera", body: ["Los proveedores de streaming no tienen múltiplex ni servicios, sino cuentas, sesiones y licencias. De eso se ocupa StreamCow directamente:"], points: ["Inicio de sesión en Joyn, waipu.tv, Zattoo, ORF ON y otros proveedores, sin pasar por un archivo M3U", "Programas ya emitidos desde el archivo del proveedor, incluso de antes de encender", "Grabar programas que ya se emitieron, con fuentes sin cifrar", "Canales con Widevine: el servidor solo pasa la petición de licencia, el descifrado ocurre en tu dispositivo", "Proxy o SmartDNS para cada proveedor por separado"], shot: "add" },
        { title: "Un canal, varias fuentes", body: ["Como en Tvheadend, un canal puede tener varias fuentes. StreamCow agrupa por sí solo los canales iguales y pasa a la siguiente fuente cuando una falla o está ocupada, también durante la reproducción."], shot: "pool" },
      ],
      more: { anchor: "compare", label: "Ver la comparación completa" },
    },
  },
  kodi: {
    de: {
      slug: "kodi-live-tv",
      label: "Live-TV in Kodi",
      title: "Live-TV in Kodi: Zattoo, waipu.tv, Joyn und IPTV | StreamCow",
      description: "Zattoo, waipu.tv, Joyn, ORF ON und M3U-Listen in Kodi 21 und 22 schauen: eine Senderliste mit Programmführer, Rückschau, Aufnahmen, Untertiteln und Videotext.",
      h1: "Live-TV in Kodi: alle Abos in einer Senderliste",
      lead: "Statt für jeden Anbieter ein eigenes Add-on zu pflegen, richtest du die Konten einmal auf deinem Server ein. In Kodi steht danach eine einzige Senderliste.",
      sections: [
        { title: "Ein PVR-Add-on für alle Quellen", body: ["pvr.streamcow zeigt Sender, Programm und Aufnahmen dort, wo Kodi sie erwartet: im Bereich TV. Umschalten funktioniert mit hoch, runter und Kanalnummer, egal von welchem Anbieter der Sender kommt."], shot: "channels" },
        { title: "Zurückspulen und verpasste Sendungen", body: ["Ein Druck nach links öffnet die Rewind-Leiste. Du springst zum Anfang der Sendung oder zur Sendung davor. Über das Programm startest du auch Sendungen von gestern. Wie weit es zurückgeht, bestimmt der Anbieter."], shot: "r-open" },
        { title: "Was du brauchst", body: ["Das Plugin läuft mit Kodi 21 und mit Kodi 22, das noch eine Vorabversion ist."], points: ["Einen StreamCow-Server im Heimnetz, der das Add-on gleich mitliefert", "Eigene Konten bei den Anbietern, sofern sie eines verlangen", "Für verschlüsselte Sender Widevine: Android hat es an Bord, unter Linux und Windows richtest du es in Kodi ein", "Kein Xbox, iPhone, iPad oder Apple TV: Dort lässt Kodi solche Add-ons nicht nachinstallieren"], shot: "pair" },
      ],
      more: { anchor: "kodi", label: "Das Kodi-Plugin im Detail" },
    },
    en: {
      slug: "kodi-live-tv",
      label: "Live TV in Kodi",
      title: "Live TV in Kodi: Zattoo, Joyn, IPTV and M3U | StreamCow",
      description: "Watch Zattoo, waipu.tv, Joyn, ORF ON and M3U playlists in Kodi 21 and 22: one channel list with guide, catch-up, recordings, subtitles and teletext.",
      h1: "Live TV in Kodi: all subscriptions in one channel list",
      lead: "Instead of maintaining a separate add-on for every provider, you set up the accounts once on your server. Kodi then shows a single channel list.",
      sections: [
        { title: "One PVR add-on for every source", body: ["pvr.streamcow puts channels, guide and recordings where Kodi expects them: in the TV section. You zap with up, down or the channel number, no matter which provider a channel comes from."], shot: "channels" },
        { title: "Rewind and missed shows", body: ["Press left to open the rewind bar. Jump to the start of the show or to the one before it. From the guide you can also start yesterday’s shows. The provider decides how far back you can go."], shot: "r-open" },
        { title: "What you need", body: ["The plugin runs on Kodi 21 and on Kodi 22, which is still a pre-release."], points: ["A StreamCow server in your home network, which delivers the add-on as well", "Your own accounts with the providers that require one", "Widevine for encrypted channels: Android has it built in, on Linux and Windows you set it up in Kodi", "No Xbox, iPhone, iPad or Apple TV: Kodi doesn’t allow add-ons like this to be added there"], shot: "pair" },
      ],
      more: { anchor: "kodi", label: "The Kodi plugin in detail" },
    },
    es: {
      slug: "tv-en-directo-kodi",
      label: "TV en directo en Kodi",
      title: "TV en directo en Kodi: Zattoo, Joyn, IPTV y M3U | StreamCow",
      description: "Zattoo, waipu.tv, Joyn, ORF ON y listas M3U en Kodi 21 y 22: una sola lista de canales con guía, programas ya emitidos, grabaciones, subtítulos y teletexto.",
      h1: "TV en directo en Kodi: todas tus suscripciones en una lista",
      lead: "En vez de mantener un add-on por proveedor, configuras las cuentas una vez en tu servidor. Kodi muestra después una única lista de canales.",
      sections: [
        { title: "Un add-on PVR para todas las fuentes", body: ["pvr.streamcow coloca canales, guía y grabaciones donde Kodi los espera: en la sección de TV. Cambias de canal con arriba, abajo o el número, venga del proveedor que venga."], shot: "channels" },
        { title: "Retroceder y ver lo que te perdiste", body: ["Pulsa izquierda para abrir la barra de rebobinado. Salta al principio del programa o al anterior. Desde la guía también puedes ver programas de ayer. Hasta dónde se puede retroceder lo decide el proveedor."], shot: "r-open" },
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
  assistant: {
    de: {
      slug: "ki-assistent-mcp",
      label: "KI-Assistent und MCP-Server",
      title: "MCP-Server für dein TV-Backend: IPTV per KI einrichten | StreamCow",
      description: "StreamCow bringt einen MCP-Server mit. Claude Code, Codex, Cursor und andere Assistenten sortieren Sender, ergänzen das Programm und bauen Plex-Sender.",
      h1: "Dein KI-Assistent verwaltet den Fernsehserver",
      lead: "Hunderte Sender sortieren ist Fleißarbeit. Über den eingebauten MCP-Server übernimmt sie der Assistent, den du ohnehin benutzt. Du beschreibst das Ergebnis.",
      sections: [
        { title: "Was MCP ist", body: ["Das Model Context Protocol ist ein offener Standard, über den KI-Assistenten andere Programme bedienen. StreamCow stellt darüber seine Verwaltung bereit. In StreamCow selbst steckt kein KI-Dienst, und ein API-Key wird dort nicht hinterlegt."] },
        { title: "In drei Schritten verbunden", body: ["Auf der Seite MCP legst du ein Token an, kopierst den fertigen Eintrag in deinen Assistenten und schreibst los. Fertige Einträge gibt es für Claude Code, OpenCode, Codex, Cursor und VS Code. Wer kein vertrauenswürdiges Zertifikat hat, verbindet sich über SSH."], shot: "mcp" },
        { title: "Senderliste und Programm", body: ["Das ist der größte Zeitgewinn, denn ein Auftrag umfasst beliebig viele Sender:"], points: ["Freie Sender zuordnen und doppelte zusammenlegen, Timer und Aufnahmen ziehen mit um", "Gruppen bilden und in Bereichen nummerieren, etwa Sport ab 200 und Kinder ab 300", "Quellen nach gemessener Bildqualität oder nach Anbieter ordnen", "Sender ohne Programm finden, in easyEPG suchen, dort hinzufügen und zuordnen", "Videotext zuordnen und festlegen, welche Quelle zuerst gilt"] },
        { title: "Plex, Proxys, Zuschauer", body: ["Auch der Rest der Verwaltung ist erreichbar:"], points: ["24/7-Sender aus Plex nach Genre, Jahrgang, Studio, Altersfreigabe und Länge zusammenstellen", "Proxys und DNS-Sets anlegen, testen und je Anbieter oder Zugang zuweisen", "Konten anlegen, Pakete schnüren und mit Laufzeit vergeben, Geräte per Code koppeln", "Aufnahmen planen und Fehler im Protokoll finden"] },
        { title: "Was du vorher wissen solltest", body: ["Der Assistent sieht, was er abfragt, und damit auch sein Anbieter. Passwörter für TV-Konten trägst du besser selbst in der Oberfläche ein. Ein Token darf nie mehr als dein Konto, und auf Wunsch nur lesen. Jede Änderung steht im Protokoll."] },
      ],
      more: { anchor: "assistant", label: "Zu den Beispielen auf der Startseite" },
    },
    en: {
      slug: "ai-assistant-mcp",
      label: "AI assistant and MCP server",
      title: "MCP server for your TV backend: set up IPTV with AI | StreamCow",
      description: "StreamCow comes with an MCP server. Claude Code, Codex, Cursor and other assistants sort channels, complete the guide and build channels from Plex.",
      h1: "Let your AI assistant run the TV server",
      lead: "Sorting hundreds of channels is tedious. Through the built-in MCP server, the assistant you already use does it for you. You describe the result.",
      sections: [
        { title: "What MCP is", body: ["The Model Context Protocol is an open standard that lets AI assistants operate other programs. StreamCow uses it to offer its administration. There is no AI service inside StreamCow, and no API key is stored there."] },
        { title: "Connected in three steps", body: ["On the MCP page you create a token, copy the finished entry into your assistant and start writing. There are ready-made entries for Claude Code, OpenCode, Codex, Cursor and VS Code. Without a trusted certificate, connect over SSH."], shot: "mcp" },
        { title: "Channel list and guide", body: ["This is where you save the most time, because one request covers any number of channels:"], points: ["Assign free channels and merge duplicates; timers and recordings move along", "Create groups and number them in blocks, such as sport from 200 and kids from 300", "Order sources by measured picture quality or by provider", "Find channels without a guide, look them up in easyEPG, add them there and assign them", "Assign teletext and decide which source comes first"] },
        { title: "Plex, proxies, viewers", body: ["The rest of the administration is within reach too:"], points: ["Put together 24/7 channels from Plex by genre, year, studio, age rating and length", "Create and test proxies and DNS sets and assign them per provider or account", "Create accounts, put packages together and assign them with an end date, pair devices by code", "Plan recordings and find errors in the log"] },
        { title: "Good to know beforehand", body: ["The assistant sees what it asks for, and so does its provider. It is better to enter passwords for TV accounts in the web interface yourself. A token can never do more than your account and can be limited to reading. Every change is in the audit log."] },
      ],
      more: { anchor: "assistant", label: "See the examples on the home page" },
    },
    es: {
      slug: "asistente-ia-mcp",
      label: "Asistente de IA y servidor MCP",
      title: "Servidor MCP para tu backend de TV: IPTV con IA | StreamCow",
      description: "StreamCow incluye un servidor MCP. Claude Code, Codex, Cursor y otros asistentes ordenan canales, completan la guía y crean canales desde Plex.",
      h1: "Tu asistente de IA administra el servidor de TV",
      lead: "Ordenar cientos de canales es pesado. Con el servidor MCP incluido lo hace el asistente que ya usas. Tú describes el resultado.",
      sections: [
        { title: "Qué es MCP", body: ["El Model Context Protocol es un estándar abierto con el que los asistentes de IA manejan otros programas. StreamCow ofrece así su administración. Dentro de StreamCow no hay ningún servicio de IA ni se guarda una clave de API."] },
        { title: "Conectado en tres pasos", body: ["En la página MCP creas un token, copias la entrada lista en tu asistente y empiezas a escribir. Hay entradas preparadas para Claude Code, OpenCode, Codex, Cursor y VS Code. Sin un certificado de confianza, conéctate por SSH."], shot: "mcp" },
        { title: "Lista de canales y guía", body: ["Aquí es donde más tiempo ahorras, porque un encargo abarca todos los canales que quieras:"], points: ["Asignar canales libres y unir duplicados; los temporizadores y las grabaciones se trasladan también", "Crear grupos y numerarlos por bloques, por ejemplo deportes desde el 200 e infantil desde el 300", "Ordenar las fuentes por la calidad de imagen medida o por proveedor", "Encontrar canales sin guía, buscarlos en easyEPG, añadirlos allí y asignarlos", "Asignar el teletexto y decidir qué fuente va primero"] },
        { title: "Plex, proxies, espectadores", body: ["El resto de la administración también está a su alcance:"], points: ["Componer canales 24/7 de Plex por género, año, estudio, clasificación por edad y duración", "Crear y probar proxies y conjuntos DNS y asignarlos por proveedor o cuenta", "Crear cuentas, preparar paquetes y asignarlos con fecha de fin, vincular dispositivos con un código", "Programar grabaciones y encontrar errores en el registro"] },
        { title: "Lo que conviene saber antes", body: ["El asistente ve lo que consulta, y por tanto también su proveedor. Es mejor que escribas tú mismo en la interfaz las contraseñas de las cuentas de TV. Un token nunca puede más que tu cuenta y se puede limitar a solo lectura. Cada cambio queda en el registro."] },
      ],
      more: { anchor: "assistant", label: "Ver los ejemplos en la página de inicio" },
    },
  },
};
