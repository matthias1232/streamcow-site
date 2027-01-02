import { isoReady, released, umamiId } from "./release";
import { ifLikely, platformNames, usedOn } from "./platforms";
import { backupLines, vmBackupLines } from "../installer";
import type { LandingContent } from "./types";

const es: LandingContent = {
  lang: "es",
  zoom: "Ampliar imagen",
  play: "Reproducir video",
  pause: "Pausar video",
  close: "Cerrar",
  meta: {
    title: "Alternativa a Tvheadend con soporte completo para Kodi | StreamCow",
    description:
      "Suscripciones de TV, M3U, Xtream Codes y Plex en Kodi: plugin PVR propio con barra de rebobinado, publicidad marcada, archivo en la guía, teletexto, HLS y DASH.",
    ogTitle: "La alternativa a Tvheadend con soporte completo para Kodi.",
    ogSubtitle: "Suscripciones de TV, M3U, Xtream Codes y Plex en una sola lista. Con plugin PVR propio para Kodi, además de navegador y apps de IPTV.",
    locale: "es_ES",
  },
  nav: {
    skip: "Saltar al contenido",
    assistant: "IA",
    compare: "Comparativa",
    providers: "Proveedores",
    plex: "Plex",
    kodi: "Kodi",
    web: "Navegador",
    pool: "Respaldo",
    recording: "Grabaciones",
    install: "Instalación",
    faq: "Preguntas",
    menu: "Menú",
    theme: "Cambiar modo oscuro",
    language: "Idioma",
    home: "Inicio de StreamCow",
  },
  hero: {
    title: "La alternativa a Tvheadend con soporte completo para Kodi.",
    lead: "Suscripciones de TV, listas M3U, Xtream Codes y Plex en una sola lista de canales, sin sintonizador. En Kodi la ves con un plugin PVR propio, optimizado justo para eso. También funciona en el navegador y en apps de IPTV.",
    primary: "Verlo en acción",
    secondary: "Qué puede hacer el plugin de Kodi",
    compare: "Comparar con Tvheadend",
    features: { title: "Qué trae el plugin de Kodi", items: [{ to: "rewind", label: "Barra de rebobinado" }, { to: "ad-breaks", label: "Detección de publicidad" }, { to: "archive", label: "Archivo en la guía" }, { to: "teletext", label: "Teletexto" }, { to: "subtitles", label: "Subtítulos" }, { to: "audio", label: "Pistas de audio" }, { to: "formats", label: "HLS y DASH" }, { to: "own-sources", label: "Xtream Codes" }, { to: "recording", label: "Grabar después" }] },
    status: released
      ? "Gratis y de código abierto, con licencia MIT."
      : "El código fuente todavía no es público. Anunciaremos aquí la publicación.",
    devices: `El plugin de Kodi ya se usa en ${usedOn("es")}.`,
    imageAlt: "Una vaca marrón y blanca, de noche en un prado con flores, contempla un arco de televisores encendidos en el cielo.",
    assistant: { text: "Nuevo: tu asistente de IA lo configura todo.", link: "Ver cómo" },
  },
  tvheadend: {
    title: "Como Tvheadend. Pero para la TV por internet.",
    lead: "Un servidor propio, una lista de canales, guía y grabaciones en Kodi: la idea ya la conoces. En StreamCow, los canales llegan de suscripciones de streaming, listas y Plex, no de antena, cable o satélite.",
    knownTitle: "Lo que ya conoces",
    known: [
      "Números de canal fijos, grupos y favoritos",
      "Varias fuentes por canal, con prioridad",
      "Guía de la fuente y de XMLTV",
      "Temporizadores y reglas para series",
      "Usuarios, permisos y límite de dispositivos",
      "Un add-on PVR para Kodi",
    ],
    newTitle: "Lo que se suma",
    items: [
      { title: "Volver a antes de encender", body: "La ventana de rebobinado viene de la fuente. Llegas a mitad de la película y la ves desde el principio." },
      { title: "Publicidad en la barra", body: "Los bloques aparecen en morado si uno de tus proveedores transmite las marcas del canal." },
      { title: "El archivo, en la propia guía", body: "Unos puntos indican si todavía puedes ver el programa o grabarlo después." },
      { title: "Acceso a los proveedores", body: "Joyn, ORF ON, waipu.tv, Zattoo y otros vienen incluidos, sin pasar por un archivo M3U." },
      { title: "HLS, DASH y Xtream Codes", body: "Todo se convierte en un canal normal, con número, guía y fuentes de respaldo." },
      { title: "Reproductor en el plugin", body: "Lista de canales, guía y reproductor son un solo add-on, ajustado al servidor." },
    ],
    honest: "Quédate con Tvheadend si usas un sintonizador o necesitas emisoras de radio o apps HTSP. StreamCow no puede hacer eso.",
    links: { compare: "Ver la comparación completa", guide: "Cómo cambiarse" },
  },
  api: {
    title: "Todo funciona también con la API.",
    lead: "La interfaz web y tu asistente de IA usan la misma API abierta. Lo que ajustas allí también lo puedes controlar desde tus propios scripts y programas.",
    shots: [
      { img: "api-swagger", title: "Swagger UI: pruébalo al momento", body: "Abre una función, introduce los valores y ejecútala.", alt: "Swagger UI de StreamCow: la función «Grabar un temporizador ahora» abierta, con un campo de entrada, el botón azul «Ejecutar» y una respuesta de ejemplo." },
      { img: "api-redoc", title: "ReDoc: para consultar con calma", body: "Con buscador y ejemplos listos para copiar.", alt: "ReDoc de StreamCow: a la izquierda las secciones, en el centro la función «Grabar un temporizador ahora» y a la derecha ejemplos para cURL, Python, JavaScript y otros lenguajes." },
    ],
    points: [
      { title: "Ya viene incluido", body: "Swagger UI y ReDoc se cargan desde tu propio servidor y funcionan sin internet. Están en español, inglés y alemán." },
      { title: "Ejemplos para 14 lenguajes y herramientas", body: "Desde cURL y Bash hasta Python, JavaScript, PHP, Go y PowerShell. La dirección de tu servidor ya aparece puesta." },
      { title: "Estándar abierto", body: "Toda la API está descrita con OpenAPI 3.1. Descarga el archivo y genera un cliente para tu lenguaje." },
      { title: "Solo con sesión iniciada", body: "La API forma parte de la administración. Sin iniciar sesión no hay acceso, y cada persona solo puede hacer lo que permite su rol." },
    ],
    docs: "Más sobre la API en la documentación",
  },
  demo: {
    title: "Anda, haz un poco de zapping.",
    lead: "Suscripciones, listas y Plex se sienten como un solo televisor: pulsas un botón, siguiente canal, imagen. Esto es Kodi de verdad con pvr.streamcow, grabado en vivo.",
    video: {
      name: "zap",
      alt: "Grabación de pantalla de Kodi: se recorren cinco canales, de la portera a la detective, la astronauta, la cocinera y el concierto de rock.",
      caption: "Grabación sin cortes de Kodi 21. Los canales son inventados; el cambio de canal, no.",
    },
    points: [
      { title: "Cambia de canal", body: "Arriba, abajo o por número, entre todas tus fuentes." },
      { title: "Sabes qué dan", body: "El nombre del canal, su número y el programa actual aparecen al cambiar." },
      { title: "¿Se cayó la fuente?", body: "StreamCow sigue con la próxima fuente que tenga el canal." },
    ],
    speed: {
      title: "Rápido, porque plugin y servidor trabajan juntos.",
      lead: "Canales, guía y reproductor van en un único add-on, ajustado a nuestro servidor. Por eso, al cambiar de canal, casi nada tiene que esperar a otra cosa.",
      lanes: ["Una cosa tras otra", "Así lo hace pvr.streamcow"],
      rows: ["Abrir canal", "Licencia", "Imagen", "Sonido"],
      caption: "Simplificado, no está a escala. Lo que tarda en aparecer la imagen también depende del proveedor, del dispositivo y de la conexión.",
      points: [
        { title: "Reproductor incluido", body: "El reproductor para DASH y HLS forma parte del plugin. Se basa en inputstream.adaptive de Kodi y está adaptado para cambiar de canal rápido." },
        { title: "Los canales vecinos, listos", body: "Mientras miras, el servidor prepara el canal anterior y el siguiente, si el proveedor lo permite." },
        { title: "El canal anterior no frena", body: "Se cierra en segundo plano mientras el nuevo ya está arrancando." },
        { title: "La guía, sin esperas", body: "La guía se guarda en el dispositivo. Solo se vuelve a cargar lo que ha cambiado." },
      ],
    },
  },
  assistant: {
    title: "Solo di lo que quieres.",
    lead: "StreamCow incluye un servidor MCP. Con él, tu asistente de IA maneja toda la administración: busca, ordena y configura mientras tú lees y das el visto bueno.",
    talks: [
      { say: "Ordena mi lista de canales. Une los duplicados, deportes e infantil en grupos propios y la mejor imagen primero.", does: "Asigna los canales libres, une los duplicados, crea grupos, vuelve a numerar y ordena las fuentes por calidad de imagen." },
      { say: "A algunos canales les falta la guía. Consíguela.", does: "Encuentra los huecos, busca los canales en los proveedores de easyEPG, los añade allí y los asigna." },
      { say: "Hazme un canal de Plex con series policíacas de los 90 que se vayan alternando.", does: "Busca en tu biblioteca por género y año, reúne los episodios y crea el canal 24/7." },
      { say: "Inicia sesión en Joyn por el proxy de Austria, pero el vídeo directo.", does: "Crea el proxy, lo prueba y lo asigna solo al inicio de sesión." },
    ],
    points: [
      { title: "Lista de canales", body: "Buscar, renombrar, unir, agrupar, numerar. Cientos de canales en un solo encargo." },
      { title: "Fuentes y orden", body: "Qué proveedor se usa primero, para todos los canales o para uno solo. También según la calidad de imagen medida." },
      { title: "Guía y teletexto", body: "Encuentra los canales que faltan en easyEPG y en tus fuentes XMLTV, los añade y los asigna. En el teletexto elige fuente, coincidencia y orden." },
      { title: "Plex", body: "Busca por género, año, estudio, clasificación por edad y duración. Crea canales 24/7 y los cambia después." },
      { title: "Proxies y DNS", body: "Los crea, prueba y asigna por proveedor, por cuenta y por separado para inicio de sesión, manifiesto, vídeo y licencia." },
      { title: "Proveedores", body: "Añade una cuenta, entrega el código, carga los canales. También listas y fuentes Xtream." },
      { title: "Espectadores y paquetes", body: "Crea cuentas, prepara y reparte paquetes, vincula dispositivos: basta con «Vincula el aparato de Ana, el código es…»." },
      { title: "Todo lo demás", body: "Programar grabaciones, leer registros, certificados, estadísticas, ajustes. Lo que puede la administración, lo puede él." },
    ],
    setup: {
      title: "Conectado en tres pasos",
      steps: [
        { title: "Crea un token", body: "Abre MCP en la interfaz web, escribe un nombre y haz clic en Create token." },
        { title: "Añádelo a tu asistente", body: "La interfaz muestra la entrada lista con tu dirección y tu token. Aquí, como ejemplo:" },
        { title: "Empieza", body: "Escribe lo que necesitas. El servidor trae cinco encargos listos, como ordenar la lista de canales y completar la guía." },
      ],
      client: "Elige un asistente",
      terminal: "Ejecuta en la terminal",
      file: "Añadir a {file}",
      note: "Muchos asistentes rechazan los certificados autofirmados. Usa un certificado de Let’s Encrypt o conéctate por SSH, sin ningún token.",
    },
    safeTitle: "Tú llevas las riendas",
    safe: [
      "StreamCow no guarda ningún servicio de IA ni clave de API. Tu asistente decide qué modelo trabaja.",
      "Un token nunca puede más que tu cuenta. Si quieres, solo puede leer.",
      "Los cambios grandes se pueden ver antes como vista previa.",
      "Cada cambio queda en el registro, y un token se revoca con un clic.",
    ],
    shot: { img: "mcp", title: "Crear un token, copiar la entrada y listo", body: "La página MCP conoce el formato de Claude Code, OpenCode, Codex, Cursor y VS Code.", alt: "Página MCP de la interfaz: formulario para un token nuevo y la configuración lista para Claude Code." },
    guide: "Más sobre el servidor MCP",
    docs: "Instrucciones en la documentación",
  },
  providers: {
    title: "Joyn, ORF ON, waipu.tv, Zattoo, o2 TV, blue TV y muchos más. Todo junto.",
    lead: "Entras con tu propia cuenta y StreamCow trae los canales y la guía. A partir de ahí solo importa qué dan, no en qué aplicación. Los proveedores con la nota «con el complemento Telerising» se configuran en el Telerising incluido; sus canales aparecen igual en tu lista.",
    points: [
      { title: "Rebobinar", body: "Hasta donde permita el proveedor: horas en unos, días en otros." },
      { title: "Guía incluida", body: "La programación viene con los canales y se completa con otras fuentes." },
      { title: "Se cubren entre sí", body: "Si varios proveedores tienen un canal y uno falla, sigue el siguiente." },
      { title: "Su propia ruta de red", body: "Directa, por proxy o con SmartDNS, a elegir para cada proveedor." },
    ],
    countries: [
      {
        code: "de",
        name: "Alemania",
        items: [
          { name: "Joyn DE", logo: "joyn", rewind: "2,7 h" },
          { name: "PŸUR", logo: "pyur", rewind: "2,6 h", extra: "Algunos programas, hasta 7 días" },
          { name: "waipu.tv", logo: "waipu", rewind: "2,8 h" },
          { name: "Zattoo DE", logo: "zattoo", rewind: "3 h", open: true },
        ],
      },
      {
        code: "at",
        name: "Austria",
        items: [
          { name: "Joyn AT", logo: "joyn", rewind: "45 min" },
          { name: "ORF ON", logo: "orfon", rewind: "58 h", extra: "Sin iniciar sesión" },
          { name: "simpliTV", logo: "simplitv", rewind: "68 h" },
          { name: "xploreTV", logo: "xploretv", rewind: "5 h", extra: "Algunos programas, hasta 7 días" },
          { name: "Zattoo AT", logo: "zattoo", rewind: "3 h", open: true },
        ],
      },
      {
        code: "ch",
        name: "Suiza",
        items: [
          { name: "Teleboy", logo: "teleboy", rewind: "3 h", open: true },
          { name: "Yallo", logo: "yallo", rewind: "3 h" },
          { name: "Zattoo CH", logo: "zattoo", rewind: "3 h", open: true },
        ],
      },
    ],
    viaTelerising: "con el complemento Telerising",
    others: {
      title: "Más países",
      names: { lu: "Luxemburgo", nl: "Países Bajos", ie: "Irlanda", mc: "Mónaco", mt: "Malta", cy: "Chipre", us: "EE. UU." },
    },
    rewind: "Rebobinado: unos",
    text: {
      title: "Subtítulos, teletexto y publicidad con el plugin de Kodi",
      body: "Los subtítulos se eligen en el reproductor; el teletexto se abre sobre el canal. Ambos dependen del canal, porque no todos los ofrecen. El teletexto se activa en el servidor. La barra de rebobinado muestra en color los bloques de publicidad si uno de tus proveedores transmite las marcas del canal.",
      inKodi: "En el plugin de Kodi",
      subtitles: "Subtítulos",
      teletext: "Teletexto",
      depends: "según el canal",
      fromTeletext: "algunos canales, desde el teletexto",
      ads: "Publicidad en la barra de rebobinado",
      adsState: { marks: "sí, según el canal", none: "no, el proveedor no la indica", unknown: "aún sin comprobar" },
    },
    open: "Sin cifrar, también funciona en VLC",
    widevine: "Widevine: Kodi o navegador",
    partners: {
      title: "Telerising y easyEPG ya vienen dentro.",
      lead: "Dos proyectos de la comunidad Kodinerds, preinstalados y preconfigurados en la imagen de StreamCow. Las versiones oficiales vienen de GitHub, sin cambios.",
      items: [
        {
          title: "Telerising",
          body: "La puerta a muchos más proveedores de TV.",
          points: ["Añades un proveedor en Telerising y segundos después sus canales están en StreamCow", "Los cambios y las bajas también se sincronizan solos", "Cada proveedor es una fuente propia, con prioridad, respaldo y programas ya emitidos"],
          shot: { img: "telerising", title: "Telerising", body: "Aquí inicias sesión con tu proveedor.", alt: "Interfaz de Telerising con el proveedor Teleboy configurado, estado OK.", lang: "en" },
        },
        {
          title: "easyEPG",
          body: "La guía para los canales que no la traen.",
          points: ["Obtiene la programación de muchas fuentes, de TV Spielfilm a Swisscom", "StreamCow importa el resultado automáticamente", "Se actualiza con un clic"],
          shot: { img: "easyepg", title: "easyEPG", body: "Elige canales y descarga la guía.", alt: "easyEPG lite con la lista de canales mientras descarga la guía.", lang: "en" },
        },
      ],
      extend: { title: "Y añadimos algo más", body: "StreamCow amplía la integración de Telerising. Lo que Telerising no entrega, como subtítulos, audiodescripción, más calidades de imagen o miniaturas, lo pide StreamCow por su cuenta y lo añade si la fuente lo tiene. Está comprobado con Teleboy." },
      shots: [
        { img: "trcard", title: "Así aparece en StreamCow", body: "El proveedor de Telerising con estado, canales y programas ya emitidos. Aquí Teleboy, con 319 canales importados.", alt: "Página de proveedores de StreamCow: tarjeta del Telerising integrado con el proveedor Teleboy, estado OK." },
        { img: "services", title: "Todo en Settings > Services", body: "Iniciar, detener, desactivar, cambiar la contraseña y el código API. StreamCow mantiene los canales en marcha.", alt: "Pestaña de servicios con Telerising y easyEPG en funcionamiento." },
      ],
      thanks: "Gracias a sunsettrack4 y DEvmIb por ambos proyectos. Las preguntas y novedades están en el foro Kodinerds (en alemán).",
      original: "Proyecto original",
      forum: "Foro Kodinerds",
    },
    extrasTitle: "¿Falta el tuyo? Tráelo.",
    extrasLead:
      "Todo lo que llegue como HLS, DASH o MPEG-TS puede ser un canal. Tus propias fuentes están al mismo nivel que los proveedores: con guía, grabación, respaldo y su propia ruta de red.",
    extrasAlt: "Una vaca con auriculares conecta cables de colores en un gran panel dentro de un establo; quedan muchas tomas libres.",
    extras: [
      { title: "Listas M3U", body: "Por enlace o archivo. Tú eliges los grupos y cada cuánto se actualiza. Los datos para ver programas ya emitidos también se importan." },
      { title: "Accesos Xtream", body: "Servidor, usuario, contraseña y listo. Varias líneas del mismo servidor se reparten la carga." },
      { title: "Telerising", body: "Viene incluido. Cada proveedor que configures ahí se convierte en una fuente propia con su propia prioridad." },
      { title: "Streams sueltos", body: "Basta un enlace: HLS, DASH, TS o RTSP, con nombre, logo y grupo, y una dirección de licencia si hace falta." },
    ],
    shots: [
      {
        img: "add",
        title: "Añadir una fuente",
        body: "Los proveedores integrados, Telerising y tus propias fuentes están en la misma ventana.",
        alt: "Ventana para añadir un proveedor, con un recuadro para cada uno."
      },
      {
        img: "providers",
        title: "Tres listas propias",
        body: "Cada fuente tiene su tarjeta con estado, canales y tiempo de rebobinado.",
        alt: "Página de proveedores con tres listas propias en forma de tarjetas."
      },
    ],
    note: "La selección sigue creciendo. Los tiempos de rebobinado se midieron durante el desarrollo y pueden variar según el canal y la suscripción. Tu suscripción determina qué canales ves. Los nombres y logos pertenecen a sus dueños; StreamCow es independiente y no está vinculado a ningún proveedor.",
  },
  plex: {
    title: "Crea tu propio canal de TV.",
    lead: "Crea una lista de reproducción en Plex. StreamCow la convierte automáticamente en un canal 24/7 que emite a todas horas según su programación y aparece en tu lista junto a los demás.",
    imageAlt: "Una vaca con auriculares, directora de programación en un pequeño estudio lleno de rollos de película, pulsa un botón luminoso.",
    buildTitle: "Así nace el canal",
    build: [
      { title: "La lista se vuelve canal", body: "Cada lista de video pasa a llamarse “24x7” más su nombre. StreamCow consulta Plex cada dos minutos, para todas las cuentas conectadas." },
      { title: "Número y lugar", body: "Los canales de Plex ocupan su propio rango de números, en orden alfabético. Tú decides dónde empieza." },
      { title: "De duraciones a horarios", body: "Un título sigue a otro. Después del último, la lista vuelve a empezar, sin huecos." },
      { title: "La guía se llena", body: "14 días hacia delante y, de fábrica, 14 hacia atrás, con imagen, sinopsis, año, temporada y episodio de Plex." },
      { title: "Sintonizar", body: "El reproductor recibe el stream desde el minuto exacto. Los formatos compatibles se copian; solo se convierte el resto." },
      { title: "Cambiar la lista", body: "El programa actual sigue y después rige la nueva programación. Lo ya emitido se puede seguir viendo." },
    ],
    shots: [
      {
        img: "plexlist",
        title: "La lista",
        body: "Cinco películas, un orden, casi diez horas de programación.",
        alt: "Vista de la lista con cinco películas y su duración."
      },
      {
        img: "247",
        title: "El canal en la guía de Kodi",
        body: "Los canales 10 a 12 vienen de Plex, con grupo y guía propios.",
        alt: "Guía de Kodi con tres canales 24/7 de Plex que muestran episodios y películas."
      },
    ],
    points: [
      { title: "Enciendes y ya está en marcha", body: "Entras en mitad del episodio actual, justo por donde va el canal. Sin elegir nada y sin “¿Ver el siguiente?”." },
      { title: "Guía incluida", body: "StreamCow calcula con las duraciones una programación con títulos y horarios. Lo que te perdiste lo puedes ver después, de fábrica hasta 14 días." },
      { title: "Se cuida solo", body: "¿Hay un episodio nuevo en la lista? El canal lo incorpora después del programa actual. ¿Borraste la lista? El canal desaparece. Vale para todos los usuarios de tu servidor Plex." },
      { title: "En todos los dispositivos", body: "Se entrega como DASH y HLS, con pistas de audio y subtítulos, en Kodi, el navegador y aplicaciones IPTV." },
    ],
    savingTitle: "Solo hay tráfico cuando alguien mira",
    saving:
      "Un canal continuo clásico sigue emitiendo para nadie a las cuatro de la mañana. StreamCow solo mantiene la programación y un pequeño índice de lo que viene. Los segmentos DASH o HLS se crean cuando un dispositivo sintoniza, desde el punto correcto. Cuando se va el último, el stream termina poco después. Así puedes tener muchos canales sin cargar todo el tiempo tu conexión ni tu servidor Plex.",
  },
  kodi: {
    title: "Soporte completo para Kodi. Con plugin PVR propio y optimizado.",
    lead: "StreamCow también funciona en el navegador y en apps de IPTV, pero con Kodi le sacas el máximo partido. El servidor y el plugin pvr.streamcow se desarrollan juntos; por eso Kodi puede hacer aquí cosas que conoces del televisor o del decodificador. Todas las imágenes son capturas reales de Kodi 21; solo los canales son inventados.",
    overview: {
      title: "Todo lo que incluye",
      groups: [
        {
          title: "Rebobinado y archivo",
          items: [
            { to: "rewind", title: "Barra de rebobinado", body: "Una línea de tiempo bajo la imagen, incluso hasta antes de encender." },
            { to: "ad-breaks", title: "Detección de publicidad", body: "Bloques en morado, con la hora a la que sigue el programa." },
            { to: "archive", title: "Archivo en la guía", body: "Ves de un vistazo si un programa todavía está disponible." },
            { to: "recording", title: "Grabar después", body: "Aunque el programa ya haya terminado, con fuentes sin cifrar." },
          ],
        },
        {
          title: "Imagen, sonido y texto",
          items: [
            { to: "subtitles", title: "Subtítulos", body: "Como una pista del reproductor, con un color por personaje si la fuente lo ofrece." },
            { to: "audio", title: "Pistas de audio", body: "Todas las pistas de la fuente, con Dolby o estéreo como preferencia." },
            { to: "teletext", title: "Teletexto", body: "Con números de página, enlaces y reloj, mientras el canal sigue en marcha." },
            { to: "hdcp", title: "A la medida de tu pantalla", body: "En Android, el plugin mide Widevine y HDCP, y el servidor elige la fuente adecuada." },
          ],
        },
        {
          title: "Fuentes y formatos",
          items: [
            { to: "formats", title: "HLS y DASH", body: "El reproductor para ambos viene incluido, también para canales con Widevine." },
            { to: "own-sources", title: "Xtream Codes y M3U", body: "Los configuras en el servidor y los ves en Kodi, con los datos del archivo." },
            { to: "plex", title: "Canales 24/7 desde Plex", body: "Una lista se convierte en un canal con su propia guía." },
            { to: "source", title: "La fuente, a la vista", body: "Arriba a la derecha ves el proveedor y cuánto puedes rebobinar." },
          ],
        },
        {
          title: "Uso diario",
          items: [
            { to: "channels", title: "Canales, temporizadores, grabaciones", body: "Todo en la sección de TV de Kodi, con grupos, favoritos y reanudación." },
            { to: "connection", title: "Calidad y prueba de conexión", body: "Mide, aplica la recomendación y sigue viendo. De 240p a 8K." },
            { to: "live", title: "Se recupera solo", body: "Si un canal se bloquea, el plugin lo reabre, con otra fuente si hace falta." },
            { to: "pairing", title: "Vinculación y actualizaciones", body: "Un código QR en vez de contraseña. Las actualizaciones vienen de tu servidor, nunca en pleno programa." },
          ],
        },
      ],
    },
    languages: {
      title: "Habla español, inglés y alemán",
      body: "Todo el plugin, incluida la barra de rebobinado, sigue el idioma que tengas en Kodi.",
      shots: [
        { img: "r-lang", lang: "es", title: "Español", body: "La misma barra de rebobinado con Kodi en español.", alt: "Barra de rebobinado en Kodi con textos en español." },
        { img: "r-lang", lang: "en", title: "English", body: "La misma barra de rebobinado con Kodi en inglés.", alt: "Barra de rebobinado en Kodi con textos en inglés." },
        { img: "r-lang", lang: "de", title: "Deutsch", body: "La misma barra de rebobinado con Kodi en alemán.", alt: "Barra de rebobinado en Kodi con textos en alemán." },
      ],
    },
    highlights: {
      rewind: {
        title: "La barra de rebobinado. Vuelve a lo bueno.",
        lead: "Pulsa una vez a la izquierda y todo el programa aparece como línea de tiempo bajo la imagen. Ves dónde estás, a dónde vas a saltar, dónde hubo publicidad y hasta dónde puedes rebobinar.",
        video: {
          name: "rewind",
          alt: "Grabación de pantalla de Kodi: se abre la barra de rebobinado y muestra en color los bloques de publicidad. La marca de destino retrocede hasta la publicidad, se detiene en su final, salta al inicio del programa anterior y la reproducción sigue desde ahí.",
          caption: "Abre la barra, localiza la publicidad, elige un punto y pulsa OK. Grabación real de Kodi.",
        },
        keysTitle: "Cómo se usa",
        keys: [
          ["◀ ▶", "Mueve el destino 10 segundos. Mantén pulsado para acelerar: 30 segundos y luego 1, 2, 5, 10, 30 y 60 minutos."],
          ["▲", "Al inicio del programa. Otra vez: al programa anterior."],
          ["▼", "Al programa siguiente."],
          ["OK", "Salta. Si no pulsas nada, salta solo después de un segundo y medio."],
          ["■", "Vuelve al directo."],
        ],
        points: [
          "Se detiene en cada cambio de programa, para que no te pases del inicio",
          "Abarca todo el tiempo de rebobinado, mucho más allá del programa actual",
          "También funciona con la rueda del ratón; “Atrás” cancela",
        ],
        shots: [
          {
            img: "r-open",
            title: "Elige el destino",
            body: "Blanco es la reproducción, amarillo el destino, rojo el directo, morado la publicidad.",
            alt: "Barra de rebobinado con la hora de reproducción, la marca amarilla de destino, el tamaño del salto, los bloques de publicidad en morado y el inicio de la ventana."
          },
          {
            img: "r-start",
            title: "▲ Inicio del programa",
            body: "Una pulsación y el destino está en el primer minuto.",
            alt: "Barra de rebobinado con la marca de destino a la izquierda del todo, al inicio del programa."
          },
          {
            img: "r-prev",
            title: "▲ ▲ El programa anterior",
            body: "Más atrás, sin abrir la guía.",
            alt: "Barra de rebobinado con el programa anterior y su hora de inicio."
          },
        ],
        ads: {
          title: "Detección de publicidad: ves el bloque antes de caer en él.",
          lead: "Los bloques morados muestran cuándo hubo publicidad en el canal. Si el destino queda dentro de uno, la barra te dice cuándo termina.",
          points: [
            "Mantén pulsado ►: el destino se detiene al final de la publicidad, justo donde sigue el programa",
            "Las horas salen de las marcas del propio canal, no de una estimación a partir de la imagen",
            "Es solo una indicación: StreamCow no recorta nada ni salta por su cuenta",
            "Funciona en canales para los que uno de tus proveedores transmite las marcas, por ahora Joyn o xploreTV",
          ],
          shots: [
            { img: "r-ads", title: "En plena publicidad", body: "La barra indica el final del bloque al segundo.", alt: "Barra de rebobinado en Kodi con bloques de publicidad en morado; la marca amarilla está dentro de uno y encima se lee “Publicidad hasta las” con la hora." },
            { img: "r-adend", title: "► Fin de la publicidad", body: "Aquí se detiene el destino. Pulsa OK y sigue el programa.", alt: "Barra de rebobinado en Kodi con la marca de destino en el borde derecho de un bloque morado y el texto “Fin de la publicidad”." },
          ],
          links: { providers: "Qué proveedores transmiten las marcas", guide: "Más sobre timeshift y publicidad en Kodi" },
        },
      },
      archive: {
        title: "La guía sabe qué queda en el archivo.",
        lead: "Retrocede hasta donde llegue la fuente. StreamCow compara los programas con el archivo de tus proveedores y te muestra en la propia guía qué se puede hacer todavía.",
        legend: [
          { kind: "watch", title: "Verde: aún se puede ver", body: "Ábrelo, elige reproducirlo y empieza desde el principio." },
          { kind: "record", title: "Azul: aún se puede grabar", body: "Incluso después de terminar, si lo ofrece una fuente sin cifrar." },
          { kind: "locked", title: "Rojo con candado: ya no está", body: "Ninguna de tus fuentes lo ofrece ya, y se indica el motivo." },
        ],
        points: [
          "Cuando termina el programa, sigue el siguiente",
          "También funciona con ▲ en la barra de rebobinado, sin abrir la guía",
          "En algunos canales solo se sabe si el programa existe al pedirlo. Después también queda marcado",
        ],
        shots: [
          {
            img: "guide",
            title: "La guía de hoy",
            body: "Los puntos muestran qué se puede hacer todavía.",
            alt: "Guía de Kodi con puntos verdes y azules en los programas."
          },
          {
            img: "past",
            title: "Dos días atrás",
            body: "Los programas pasados también llevan sus puntos.",
            alt: "Guía de Kodi del 23 de diciembre, dos días antes de hoy."
          },
          {
            img: "show",
            title: "Reproducir el programa",
            body: "O justo al lado: grabarlo.",
            alt: "Detalles del programa en Kodi con el botón de reproducir seleccionado."
          },
          {
            img: "pastplay",
            title: "En marcha",
            body: "Desde el inicio del programa.",
            alt: "El programa de hace dos días se reproduce en Kodi."
          },
        ],
      },
      teletext: {
        title: "Teletexto. La página 100 sigue viva.",
        lead: "Un botón en la barra del reproductor abre el teletexto mientras el canal sigue detrás. Como en el televisor, solo que aquí las páginas llegan por internet.",
        video: {
          name: "teletext",
          alt: "Grabación de pantalla de Kodi: sobre un canal en marcha se abre la página 100 de un teletexto inventado. Después se abren las páginas 200, con resultados de fútbol, y 101, con noticias, y al final vuelve la imagen de TV.",
          caption: "Abrir, escribir 200, escribir 101 y volver a la imagen. Grabación real de Kodi; el teletexto es inventado.",
        },
        keysTitle: "Cómo moverse",
        keys: [
          ["1 0 1", "Tres cifras y ya estás en la página."],
          ["▲ ▼", "Página siguiente y anterior."],
          ["◀ ▶", "Subpáginas, si las hay."],
          ["OK", "Sigue los enlaces de la página o escribe un número. Así funciona también sin teclas numéricas, por ejemplo en un Fire TV."],
        ],
        points: [
          "El reloj sigue en marcha y las páginas que cambian se actualizan solas",
          "Los botones de colores llevan a los enlaces de la página",
          "Para canales con una fuente en línea adecuada; se activa una vez en el servidor",
        ],
        subs: {
          title: "Subtítulos que siguen el ritmo.",
          lead: "Los eliges en el reproductor como cualquier otra pista. En directo, en programas ya emitidos y en tus canales de Plex.",
          points: [
            "Con un color por personaje si la fuente lo ofrece",
            "Vuelven enseguida después de rebobinar",
            "La imagen y el sonido no esperan a que carguen los subtítulos",
            "Si la fuente no tiene una pista adecuada, StreamCow la toma del teletexto en algunos canales",
          ],
        },
        still: { img: "teletext", title: "Teletexto", body: "La portada, con enlaces a cada tema.", alt: "Página 100 de un teletexto inventado, con una cabeza de vaca hecha de bloques." },
        shot: { img: "subs", title: "Subtítulos", body: "Activados en el reproductor, en plena película.", alt: "Escena de película con un subtítulo en Kodi." },
      },
      audio: {
        title: "Pistas de audio: tú eliges.",
        lead: "Si la fuente envía varias pistas, como el idioma original o la audiodescripción, las encuentras todas en el reproductor.",
        points: [
          "En automático, Dolby solo empieza si tu equipo puede reproducirlo; si no, estéreo",
          "O fija Dolby o estéreo en los ajustes del plugin",
          "Funciona en directo y en programas ya emitidos",
        ],
      },
      formats: {
        title: "HLS, DASH, Xtream Codes. En Kodi, simplemente canales.",
        lead: "No tienes que preocuparte por lo que envía la fuente. La configuras una vez en el servidor y todo queda en la misma lista de canales.",
        items: [
          { title: "DASH", body: "La opción por defecto del plugin, con Widevine en los dispositivos que lo admiten." },
          { title: "HLS", body: "Con las mismas pistas. Se cambia en los ajustes del plugin." },
          { title: "Xtream Codes", body: "Servidor, usuario y contraseña. Si la cuenta indica un archivo, también puedes ver lo ya emitido." },
          { title: "M3U", body: "Por enlace o archivo, con filtro de grupos y datos de programas ya emitidos." },
          { title: "MPEG-TS y RTSP", body: "Los streams sueltos también se convierten en canales, con nombre, logo y grupo." },
          { title: "Y también de salida", body: "Para otras apps, StreamCow ofrece listas M3U y accesos Xtream." },
        ],
      },
      test: {
        title: "¿Se corta? Haz una prueba y sigue viendo.",
        lead: "El botón de calidad está en la barra del reproductor. Mide la conexión con tu servidor, recomienda los valores adecuados y los aplica con solo pulsar un botón, en pleno programa.",
        steps: [
          { title: "Probar", body: "Latencia, variación, pérdidas y velocidad, medidas hasta tu servidor." },
          { title: "Aplicar la recomendación", body: "La calidad, el búfer y el modo para conexiones inestables se ajustan solos." },
          { title: "Seguir viendo", body: "El canal se reabre un momento. Un programa ya emitido sigue en el mismo punto." },
        ],
        settings: [
          ["Calidad", "Automática, la mejor, la más baja o fija, de 240p a 8K"],
          ["Búfer adicional", "De 0 a 60 segundos de reserva contra cortes breves"],
          ["Conexión inestable", "Por ejemplo, en un hotel: reintenta con más paciencia"],
          ["Automática", "Baja un nivel por sí solo tras varias pausas de carga"],
        ],
        shots: [
          {
            img: "r-btn",
            title: "Siempre a mano",
            body: "El botón está en la misma barra del reproductor.",
            alt: "Reproductor de Kodi con los controles a la vista y el botón de calidad resaltado en azul."
          },
          {
            img: "r-result",
            title: "Resultado con recomendación",
            body: "Una conexión frenada a propósito, como en un hotel.",
            alt: "Ventana de calidad y conexión con las mediciones y una recomendación."
          },
          {
            img: "r-taken",
            title: "Aplicado",
            body: "Los valores recomendados ya están puestos.",
            alt: "La misma ventana, con la calidad y el búfer según la recomendación."
          },
          {
            img: "settings",
            title: "O ajústalo con calma",
            body: "Vale para todos los canales de este dispositivo.",
            alt: "Ajustes del add-on StreamCow en Kodi."
          },
        ],
      },
      corner: {
        title: "¿Quién emite ahora? Mira arriba a la derecha.",
        lead: "Debajo del reloj, el reproductor muestra dos cosas de un vistazo: cuánto puedes rebobinar en este canal y de qué proveedor viene la imagen en este momento.",
        labels: ["Hasta aquí puedes rebobinar", "Esta fuente se está reproduciendo"],
        points: [
          "El tiempo corresponde exactamente a este canal",
          "Si otra fuente toma el relevo, el nombre cambia en menos de un minuto",
          "Así también notas cuándo entra tu proveedor de reserva",
        ],
        shot: {
          img: "r-corner",
          title: "Arriba a la derecha en el reproductor",
          body: "Siete días hacia atrás, desde una lista propia.",
          alt: "Detalle del reproductor de Kodi: hora, final del programa y, debajo, “7d 0h 0m · Mis listas”."
        },
      },
      limit: {
        title: "¿Límite alcanzado? Kodi te dice quién está viendo.",
        lead: "Si has puesto un límite de transmisiones y está agotado, no te quedas adivinando ante una pantalla negra. En pocos segundos aparece el motivo arriba a la derecha, con el dispositivo y el canal que ocupan la plaza.",
        points: [
          "Cuando queda una plaza libre, el canal empieza solo",
          "El otro dispositivo sigue reproduciendo, no se echa a nadie",
          "¿No quieres esperar? Atrás cancela",
        ],
        shot: {
          img: "limit",
          title: "Una transmisión permitida, la tiene la cocina",
          body: "Allí se ve Pradera 2 HD. Es la esquina superior derecha de la pantalla, ampliada.",
          alt: "Detalle de Kodi, texto pequeño sobre negro: límite alcanzado, 1 de 1 transmisión en uso, en uso: Cocina (Pradera 2 HD).",
        },
      },
      live: {
        title: "El directo sigue su curso.",
        lead: "El plugin nunca avanza ni rebobina por su cuenta; eso solo lo haces tú. Si un canal se bloquea, espera un momento y lo vuelve a abrir, con la siguiente fuente si hace falta. Un programa ya emitido sigue en el mismo punto.",
      },
    },
    chapters: [
      {
        id: "pairing",
        title: "Vincular en vez de escribir",
        lead: "Kodi muestra un código y un código QR. Lo confirmas en el teléfono o el PC y listo.",
        points: [
          "Sin vincular no hay canales, ni guía, ni streams",
          "Puedes renombrar y bloquear cada dispositivo por separado",
          "Las actualizaciones llegan por el repositorio de Kodi de tu servidor",
        ],
        shots: [
          {
            img: "pair",
            title: "Código en la TV",
            body: "Sin escribir contraseñas con el control remoto.",
            alt: "Kodi muestra un código de vinculación y un código QR."
          },
          {
            img: "devices",
            title: "Dispositivos en el navegador",
            body: "Aquí das y quitas el acceso.",
            alt: "Página de dispositivos con el dispositivo vinculado."
          },
        ],
      },
      {
        id: "channels",
        title: "Canales, temporizadores y grabaciones donde Kodi los espera",
        lead: "El plugin llena la sección de TV del propio Kodi. Números, logos, favoritos y grupos llegan ya ordenados desde el servidor.",
        points: [
          "Programa grabaciones directamente desde la guía",
          "Sigue una grabación donde la dejaste",
          "Los canales nuevos del servidor aparecen con Kodi abierto, sin reiniciar",
        ],
        shots: [
          {
            img: "channels",
            title: "Lista de canales",
            body: "Con programa actual, imagen y progreso.",
            alt: "Lista de canales de Kodi con nueve canales y los datos del programa actual."
          },
          {
            img: "recordings",
            title: "Grabaciones terminadas",
            body: "Tres programas que ya se habían emitido al grabarlos.",
            alt: "Lista de grabaciones en Kodi con tres programas de los últimos días."
          },
        ],
      },
    ],
    note: "Los puntos, el tiempo de rebobinado y los botones adicionales aparecen en Estuary, la apariencia estándar de Kodi. La versión de HDCP que admite la pantalla solo se puede medir directamente en Android; en los demás casos, StreamCow la aprende cuando un canal se queda parado.",
  },
  web: {
    title: "¿Sin Kodi a mano? Abre el navegador.",
    lead: "Tus espectadores tienen su propia página, separada de la administración. Inician sesión, eligen un canal y a ver la tele. Sin aplicación ni add-on.",
    main: { img: "w-player", title: "A la izquierda los canales, a la derecha la imagen", body: "Busca por nombre, número o programa. La barra bajo cada canal muestra cuánto lleva el programa.", alt: "Reproductor web en el navegador, en inglés: lista con canales inventados y, al lado, la imagen con línea de tiempo y controles." },
    player: [
      { img: "w-back", title: "Rebobina en la línea de tiempo", body: "Pasa el ratón para ver qué se emitió; un clic lo reproduce desde el principio.", alt: "Reproductor web con un programa ya emitido: en la línea de tiempo se ven la imagen, el título y la hora de un programa anterior." },
      { img: "w-panel", title: "La guía del canal, al lado", body: "Elige un programa ya emitido y empieza.", alt: "Reproductor web con la guía abierta; los programas anteriores llevan la marca Replay." },
    ],
    points: [
      { title: "Todo en una barra", body: "Pausa, 10 segundos atrás, volver al directo, canal siguiente, volumen, imagen en imagen y pantalla completa." },
      { title: "También teletexto y subtítulos", body: "En los canales que los tienen. El teletexto se abre sobre la imagen, con número de página y teclas de colores." },
      { title: "Un espacio propio", body: "Tu paquete, lo que se está reproduciendo y tus propias grabaciones. Desde aquí puedes detener lo que esté en marcha." },
      { title: "Acceso para otras aplicaciones", body: "Si el paquete lo permite, cada espectador crea sus accesos para VLC y aplicaciones IPTV." },
    ],
    phoneTitle: "Cabe en el bolsillo",
    phoneLead: "En el móvil, el menú baja al pie de la pantalla y la lista de canales entra desde un lado.",
    phone: [
      { img: "m-login", title: "Iniciar sesión", body: "Nombre y contraseña, nada más.", alt: "Página de inicio de sesión en un móvil, en inglés, con usuario y contraseña." },
      { img: "m-rail", title: "Lista de canales", body: "Un toque y cambias.", alt: "Lista de canales del reproductor web en un móvil, en inglés." },
      { img: "m-player", title: "Reproductor", body: "Con línea de tiempo y todos los botones.", alt: "Reproductor web en un móvil con la imagen en marcha, línea de tiempo y controles." },
      { img: "m-guide", title: "Ahora y después", body: "De aquí, directo al canal.", alt: "Guía en un móvil, en inglés, con los programas actuales y siguientes." },
    ],
    moreTitle: "Y todo lo demás",
    more: [
      { img: "w-guide", title: "Guía de todos los canales", body: "Ahora y después, o el día entero en una parrilla.", alt: "Página de la guía, en inglés, con los programas actuales y siguientes de nueve canales inventados." },
      { img: "w-devices", title: "Vincula tu televisor", body: "Escribe el código de la pantalla y listo. Aquí también cambias el nombre o quitas dispositivos.", alt: "Página de dispositivos, en inglés, con un campo para el código y dos dispositivos vinculados." },
      { img: "w-downloads", title: "Consigue el plugin de Kodi", body: "La dirección para Kodi, con instrucciones paso a paso.", alt: "Página de descargas, en inglés, con la dirección de ejemplo del repositorio de Kodi y cuatro pasos de instalación." },
    ],
    note: "Las secciones que ve cada espectador dependen del paquete que le asignes. La página de los espectadores está en inglés y alemán, todavía no en español; por eso las imágenes están en inglés. Los canales cifrados necesitan un navegador con Widevine.",
  },
  pool: {
    title: "¿Se fue la fuente? La imagen se queda.",
    lead: "Si tienes un canal repetido, StreamCow lo convierte en uno solo con varias fuentes. Si la primera está caída u ocupada, entra la siguiente y tú sigues viendo.",
    imageAlt: "En un establo, varios haces de luz entran en un pequeño servidor con manchas de vaca y salen como una sola cinta verde.",
    relayTitle: "Ejemplo de un relevo",
    relay: [
      { name: "Fuente 1", text: "fuera de línea", state: "off" },
      { name: "Fuente 2", text: "ocupada, sin streams libres", state: "busy" },
      { name: "Fuente 3", text: "libre, entrega la imagen", state: "on" },
      { name: "Fuente 4", text: "espera en reserva", state: "wait" },
    ],
    points: [
      { title: "Al sintonizar", body: "Si la primera fuente tarda en responder, la siguiente ya se prueba en paralelo." },
      { title: "En plena película", body: "Si falla una fuente, el reproductor continúa con la siguiente. Puede haber un corte breve." },
      { title: "Cuando todo está ocupado", body: "StreamCow sabe cuántos streams permite cada acceso y pasa al siguiente acceso o a la siguiente fuente." },
      { title: "Al rebobinar", body: "Si la primera fuente no llega lo bastante atrás, entra una que sí llegue." },
    ],
    hdcp: {
      title: "¿RTL se queda en negro? StreamCow usa otra fuente.",
      lead: "Con algunos proveedores, como Yallo, los canales RTL, RTLZWEI, VOX, NITRO, Super RTL y n-tv exigen al menos HDCP 2.0, una protección anticopia en el cable HDMI entre el dispositivo y el televisor. Si el televisor, o un receptor AV intermedio, solo admite HDCP 1.x, la pantalla se queda en negro. StreamCow lo detecta y cambia de fuente si también tienes el canal con otro proveedor.",
      stepsTitle: "Así se hace el cambio",
      steps: [
        { name: "La fuente 1 exige HDCP 2.0", text: "StreamCow lo sabe por la licencia del proveedor.", state: "off" },
        { name: "Tu televisor solo admite 1.x", text: "En Android, el plugin comunica qué hay conectado.", state: "busy" },
        { name: "La fuente 2 entrega la imagen", text: "El canal empieza enseguida con el otro proveedor.", state: "on" },
      ],
      points: [
        "Si un dispositivo no comunica nada, StreamCow nota la parada a los pocos segundos, cambia y lo recuerda para ese dispositivo",
        "Los demás dispositivos siguen con la primera fuente",
        "Si todas tus fuentes exigen HDCP 2.0, el canal no se verá en ese televisor",
      ],
      honest: "StreamCow no elude HDCP. Solo elige, entre tus propios proveedores, una fuente adecuada para tu televisor.",
      link: "Compruébalo: «Probar Widevine y HDCP» en los ajustes del plugin",
    },
    shots: [
      {
        img: "pool",
        title: "Un canal, tres fuentes",
        body: "Arrastra para cambiar el orden; cada fuente muestra su calidad y su tiempo de rebobinado.",
        alt: "Lista de canales en el navegador con un canal abierto que muestra tres fuentes por prioridad."
      },
      {
        img: "prio",
        title: "Un orden para todo",
        body: "Arriba está la primera opción. StreamCow también puede ordenar por calidad medida.",
        alt: "Página de prioridades con el orden de los proveedores."
      },
    ],
  },
  recording: {
    title: "Grábalo, aunque ya se haya emitido.",
    lead: "Con fuentes sin cifrar, StreamCow recupera un programa ya emitido y lo guarda como cualquier otra grabación.",
    caption: "Qué se puede grabar",
    cols: ["Fuente sin cifrar", "Solo con Widevine"],
    rows: [
      ["Programa futuro", ["yes", "Se programa desde Kodi o el navegador"], ["no", "Ver sí, grabar no"]],
      ["Programa en curso", ["yes", "El comienzo que te perdiste se añade después"], ["no", "Ver y rebobinar"]],
      ["Ya emitido", ["yes", "Desde la guía de Kodi, hasta 3 días atrás, según el alcance de la fuente"], ["no", "Ver mientras la fuente lo ofrezca"]],
      ["Serie completa", ["yes", "Regla por título, canal y día de la semana en el navegador"], ["no", "Sin grabación"]],
    ],
    shots: [
      {
        img: "recordings",
        title: "Grabaciones terminadas",
        body: "Tres programas que ya se habían emitido al grabarlos.",
        alt: "Lista de grabaciones en Kodi con tres programas de los últimos días."
      },
      {
        img: "timers",
        title: "Grabaciones programadas",
        body: "Creadas directamente desde la guía.",
        alt: "Lista de temporizadores en Kodi con tres grabaciones programadas."
      },
      {
        img: "autorec",
        title: "Reglas para series",
        body: "En el navegador, con margen antes y después.",
        alt: "Reglas para series en el navegador, con una regla para una serie policíaca."
      },
    ],
    note: "Si puedes grabar un programa depende de la ley y de las condiciones de tu proveedor.",
  },
  network: {
    title: "Cada proveedor por su propia ruta.",
    lead: "Cuatro tipos de petición, cuatro decisiones. Las defines para cada proveedor y puedes cambiarlas para un acceso concreto.",
    routes: [
      { title: "Inicio de sesión", body: "Acceso y sesión con el proveedor", via: "p. ej., proxy en Fráncfort" },
      { title: "Lista, manifiesto", body: "La descripción del stream, unos pocos kilobytes", via: "p. ej., proxy en Fráncfort" },
      { title: "Segmentos de video", body: "El tráfico de verdad", via: "p. ej., directo, ahorra tráfico de proxy" },
      { title: "Licencia", body: "La petición Widevine del reproductor", via: "p. ej., proxy en Viena" },
    ],
    shots: [
      {
        img: "proxy",
        title: "Proxy por tipo de petición",
        body: "HTTP o SOCKS5, con prueba de dirección y tiempo de respuesta.",
        alt: "Ventana de proxy con opciones separadas para inicio de sesión, manifiesto, video y licencia."
      },
      {
        img: "dns",
        title: "DNS por acceso",
        body: "SmartDNS en lugar de proxy, con un servidor propio para cada acceso.",
        alt: "Página de DNS, en inglés, con un conjunto de dos servidores y sus reglas."
      },
    ],
    points: [
      { title: "SmartDNS", body: "Como dirección IP, por TCP o cifrado mediante DoH." },
      { title: "Regla y excepción", body: "Un servidor para todos y otro distinto para el acceso que lo necesite." },
      { title: "Botón de prueba", body: "Muestra al instante qué dirección devuelve el servicio DNS." },
      { title: "Tus dispositivos, intactos", body: "Todo se aplica solo entre el servidor y el proveedor. En la TV no cambias nada." },
    ],
  },
  features: {
    title: "¿Y entre bastidores? Un establo en orden.",
    lead: "Lo configuras una vez y luego pasta sola.",
    groups: [
      {
        title: "Orden",
        lead: "Cientos de canales, cero caos.",
        items: [
          { title: "Asignación automática", body: "Los canales iguales se encuentran solos. Si uno desaparece y vuelve, recupera su lugar." },
          { title: "Tu asistente de IA echa una mano", body: "A través del servidor MCP incluido gestiona canales, guía, Plex, proxies y espectadores. StreamCow no necesita ninguna clave de API para ello." },
          { title: "Números fijos", body: "Por ejemplo, del 1 al 199 a mano y los canales 24/7 desde el 200 por orden alfabético. Los nuevos se colocan solos." },
          { title: "Actualización diaria", body: "Las listas de canales se actualizan a la hora que elijas o con un botón." },
          { title: "Guía de programación", body: "Datos de los proveedores, de XMLTV y de easyEPG, que viene incluido." },
          { title: "Listas a medida", body: "Listas propias para cada dispositivo como M3U o acceso Xtream, en DASH o HLS." },
        ],
      },
      {
        title: "Funcionamiento",
        lead: "Para quien cuida el servidor.",
        items: [
          { title: "Vincular con un código", body: "Sin vincular no hay canales, ni guía, ni streams. Puedes retirar el acceso en cualquier momento." },
          { title: "Solo HTTPS", body: "Autofirmado, con tu propio certificado o con Let’s Encrypt, también por DNS y con comodín." },
          { title: "Ruta de red por proveedor", body: "Directa, por proxy o con SmartDNS, con botón de prueba." },
          { title: "Telerising a bordo", body: "Funciona junto al resto. Cada proveedor configurado ahí se convierte en una fuente propia." },
          { title: "Estadísticas", body: "Tiempo de reproducción y tráfico por canal, dispositivo y proveedor, también en CSV." },
          { title: "Docker Compose", body: "La base de datos, el servidor y el acceso HTTPS arrancan con un solo comando." },
        ],
      },
    ],
    shots: [
      {
        img: "now",
        title: "Ahora",
        body: "Qué dan, quién mira y cómo están las fuentes.",
        alt: "Página de inicio de la interfaz con recuadros de todos los canales en marcha."
      },
      {
        img: "webguide",
        title: "La guía en el navegador",
        body: "Buscar, ampliar, ver, grabar.",
        alt: "Parrilla de programación en el navegador."
      },
    ],
  },
  compare: {
    title: "Tvheadend y StreamCow, frente a frente.",
    lead: "Tvheadend es fantástico si tu televisión llega por el tejado o por la toma de la pared. StreamCow es un proyecto propio para todo lo que llega por internet. Aquí está todo lo que sabe hacer, y también lo que no.",
    tones: { yes: "Sí", part: "En parte", no: "No" },
    groups: [
      {
        title: "Fuentes",
        rows: [
          ["Antena, cable, satélite", ["yes", "Su especialidad, con sintonizadores y tarjetas de TV"], ["no", "Sin sintonizadores"]],
          ["Acceso a proveedores de streaming", ["no", "No incluido"], ["yes", "Joyn, ORF ON, waipu.tv, Zattoo y más"]],
          ["Listas M3U", ["yes", "Como red IPTV"], ["yes", "Por enlace o archivo, con filtro de grupos e intervalo"]],
          ["Xtream Codes", ["part", "Mediante su dirección M3U"], ["yes", "Directamente, también con varias líneas"]],
          ["Streams sueltos", ["yes", "A mano, como mux"], ["yes", "HLS, DASH, MPEG-TS, RTSP"]],
          ["DASH y HLS como fuente", ["part", "HLS sí, DASH solo con un programa auxiliar"], ["yes", "Ambos directamente"]],
          ["Telerising", ["part", "Externo, por M3U"], ["yes", "Viene incluido, cada proveedor es una fuente"]],
          ["Canales propios desde Plex", ["no", "No incluido"], ["yes", "De cada lista de video, con guía"]],
          ["Canales con Widevine", ["no", "No previsto"], ["yes", "La licencia se reenvía, el reproductor descifra"]],
        ],
      },
      {
        title: "Rebobinar y grabar",
        rows: [
          ["Pausa y timeshift", ["yes", "Desde que sintonizas, con búfer en el servidor"], ["yes", "También antes de sintonizar, desde la ventana de la fuente"]],
          ["Línea de tiempo para rebobinar en Kodi", ["part", "La de Kodi, desde que sintonizas"], ["yes", "Barra propia, con límites de programas y publicidad"]],
          ["Mostrar los bloques de publicidad", ["part", "En grabaciones, con Comskip como complemento"], ["part", "En directo y en programas ya emitidos en Kodi, si el canal los señala"]],
          ["Ver un programa pasado desde la guía", ["no", "Solo lo que se grabó"], ["yes", "De horas a días atrás, según la fuente"]],
          ["Grabar programas futuros", ["yes", "Sí"], ["yes", "Fuentes sin cifrar, desde Kodi y el navegador"]],
          ["Grabar programas ya emitidos", ["no", "No previsto"], ["yes", "Fuentes sin cifrar, en Kodi, hasta 3 días atrás"]],
          ["Grabar desde el inicio un programa en curso", ["no", "Desde el momento en que grabas"], ["yes", "Recupera el comienzo"]],
          ["Reglas para series", ["yes", "Muy completas"], ["yes", "Título, texto completo, canal, días, cantidad; en el navegador"]],
          ["Limpiar grabaciones antiguas", ["yes", "Sí"], ["yes", "A los 30 días, ajustable, o nunca"]],
          ["Formato de archivo", ["yes", "TS, MKV"], ["yes", "TS, MKV o MP4, sin recodificar"]],
        ],
      },
      {
        title: "Lista de canales y respaldo",
        rows: [
          ["Varias fuentes por canal", ["yes", "Varios servicios con prioridad"], ["yes", "Un grupo; los canales iguales se encuentran solos"]],
          ["Fuente ocupada", ["yes", "Siguiente sintonizador libre"], ["yes", "Siguiente acceso, luego siguiente fuente"]],
          ["Falla la fuente", ["yes", "Prueba el siguiente servicio"], ["yes", "Al sintonizar y durante la reproducción"]],
          ["Ordenar fuentes por calidad", ["part", "Prioridad a mano"], ["yes", "Por resolución, fotogramas, bitrate, audio y rebobinado"]],
          ["Números fijos y favoritos", ["yes", "Números y etiquetas"], ["yes", "Números, favoritos, rango 24/7"]],
          ["Canales desaparecidos", ["part", "Quedan como servicio"], ["yes", "Conservan su lugar y vuelven solos"]],
          ["Administrar con un asistente de IA", ["no", "Nada incluido"], ["yes", "Servidor MCP incluido, para Claude Code, Codex, Cursor y otros"]],
        ],
      },
      {
        title: "Guía, teletexto, subtítulos",
        rows: [
          ["Guía de programación", ["yes", "De la señal de emisión y XMLTV"], ["yes", "De proveedores, XMLTV y easyEPG, con orden por canal"]],
          ["Días pasados en la guía", ["part", "Los muestra el reproductor, sin reproducirlos"], ["yes", "Con puntos: aún se puede ver, aún se puede grabar"]],
          ["Teletexto", ["yes", "De la señal de emisión"], ["yes", "De fuentes en línea, en Kodi y el navegador"]],
          ["Pistas de audio", ["yes", "Todas las de la señal"], ["yes", "Todas las de la fuente, Dolby o estéreo como preferencia"]],
          ["Subtítulos", ["yes", "DVB y teletexto"], ["yes", "Pistas de la fuente, algunas del teletexto"]],
        ],
      },
      {
        title: "Ruta de red por proveedor",
        rows: [
          ["Proxy para iniciar sesión", ["no", "Sin ajuste"], ["yes", "Por proveedor y por acceso"]],
          ["Proxy para lista y manifiesto", ["no", "Sin ajuste"], ["yes", "Opción propia"]],
          ["Proxy para segmentos de video", ["no", "Sin ajuste"], ["yes", "Opción propia, o directo"]],
          ["Proxy para licencias", ["no", "No aplica"], ["yes", "Opción propia"]],
          ["SmartDNS", ["no", "Solo para todo el sistema"], ["yes", "Por acceso, vía IP, TCP o DoH, con prueba"]],
        ],
      },
      {
        title: "Dispositivos y reproducción",
        rows: [
          ["Kodi", ["yes", "pvr.hts"], ["yes", "Add-on propio, pvr.streamcow, con reproductor incluido"]],
          ["Idiomas del plugin de Kodi", ["yes", "Muchos, traducidos por la comunidad de Kodi"], ["yes", "Español, inglés y alemán, también en la barra de rebobinado"]],
          ["Dispositivos para el plugin de Kodi", ["yes", "Donde Kodi ofrezca el add-on"], ["part", usedOn("es")]],
          ["Conectar un dispositivo", ["part", "Dirección, usuario, contraseña"], ["yes", "Confirmas un código o código QR"]],
          ["Camino al dispositivo", ["yes", "HTSP y HTTP"], ["yes", "DASH y HLS por HTTPS"]],
          ["Elegir la calidad", ["part", "Mediante perfiles de streaming"], ["yes", "Automática, de 240p a 8K, para HLS y DASH"]],
          ["Prueba de conexión en el reproductor", ["no", "No"], ["yes", "Latencia, variación, pérdidas, velocidad y recomendación"]],
          ["Emisoras de radio en Kodi", ["yes", "Sí"], ["no", "Solo televisión"]],
          ["Reproductor web", ["part", "Sencillo, depende del navegador y el perfil"], ["yes", "Rebobinado, teletexto, Widevine, audio Dolby"]],
          ["Otras aplicaciones", ["yes", "HTSP, M3U, XMLTV"], ["yes", "M3U, XMLTV y un acceso Xtream"]],
          ["Transcodificación en vivo", ["yes", "Sí, con perfiles"], ["part", "Los canales de TV van tal cual; solo Plex si hace falta"]],
        ],
      },
      {
        title: "Funcionamiento",
        rows: [
          ["Usuarios y permisos", ["yes", "Muy detallados"], ["yes", "Cuatro roles, canales por usuario, límite de dispositivos"]],
          ["Retirar el acceso", ["part", "Bloquear al usuario"], ["yes", "Por dispositivo, al instante"]],
          ["Reproducciones activas", ["yes", "Ver y desconectar"], ["yes", "Ver y detener"]],
          ["Estadísticas", ["part", "Estado actual"], ["yes", "Tiempo y tráfico por canal, dispositivo y proveedor, en CSV"]],
          ["HTTPS", ["part", "Normalmente con un proxy inverso"], ["yes", "Integrado, también con Let’s Encrypt"]],
          ["Instalación", ["yes", "Paquetes para muchos sistemas"], ["yes", "Docker Compose"]],
          ["Disponible hoy", ["yes", "Sí, código abierto"], released ? ["yes", "Sí, código abierto"] : ["no", "Aún sin publicar"]],
        ],
      },
    ],
    pickOther: "¿Tienes sintonizador? Quédate con Tvheadend.",
    pickUs: "¿Tienes suscripciones de streaming? Te damos la bienvenida al prado.",
    note: "Situación en enero de 2027, con Tvheadend sin herramientas adicionales. ¿Algo no es correcto? Lo corregimos.",
  },
  how: {
    title: "Así funciona la petición de licencia.",
    lead: "Muchos proveedores protegen sus canales con Widevine. StreamCow es solo el mensajero: el descifrado ocurre en tu dispositivo.",
    lanes: ["Tu dispositivo", "StreamCow", "Proveedor"],
    steps: [
      { from: 1, to: 2, title: "Abrir el canal", body: "Kodi o el navegador pide el stream." },
      { from: 2, to: 3, title: "Traer el stream", body: "Con tu cuenta y la ruta de red de este proveedor." },
      { from: 2, to: 1, title: "Entregarlo cifrado", body: "Los segmentos de video no se modifican." },
      { from: 1, to: 2, title: "Pedir la licencia", body: "El módulo Widevine del dispositivo crea la petición." },
      { from: 2, to: 3, title: "Reenviar la petición", body: "Si quieres, por un proxy propio para licencias." },
      { from: 3, to: 2, title: "Conceder la licencia", body: "El proveedor comprueba tu suscripción y responde." },
      { from: 2, to: 1, title: "Reenviar la respuesta", body: "StreamCow no la guarda." },
      { from: 1, to: 1, title: "Descifrar y mostrar", body: "En el módulo Widevine, solo en tu dispositivo." },
    ],
    facts: [
      "Sin claves de contenido en el servidor",
      "Sin licencias guardadas",
      "Los dispositivos sin Widevine solo ven canales que pueden reproducir",
    ],
    note: "Necesitas tus propias suscripciones activas. Consulta en las condiciones de tu proveedor cómo puedes usar tu cuenta.",
  },
  devices: {
    title: "Mira donde quieras.",
    lead: "Vincula un dispositivo una vez y ahí están los canales, la guía y las grabaciones.",
    items: [
      { title: "Kodi", body: "Add-on propio para dispositivos de TV, sticks y PC. Las actualizaciones llegan de tu servidor.", badge: "También canales con Widevine", tone: "yes" },
      { title: "Navegador", body: "Los espectadores tienen su propia página con reproductor web, con rebobinado, teletexto y audio Dolby. Para canales protegidos usa, por ejemplo, Chrome o Edge.", badge: "También canales con Widevine", tone: "yes" },
      { title: "VLC y aplicaciones IPTV", body: "Por M3U o con un acceso Xtream, por ejemplo para TiviMate o IPTV Smarters.", badge: "Solo canales sin cifrar", tone: "partial" },
    ],
    imageAlt: "Una vaca descansa en el sofá con una manta y palomitas. La TV, el portátil y el teléfono muestran la misma imagen.",
    platforms: {
      title: "¿Funciona en mi dispositivo?",
      lead: "Así está hoy el plugin de Kodi. Necesitas Kodi 21 o Kodi 22. Kodi 22 aún es una versión preliminar; de momento el plugin se ha probado ahí en un PC con Linux.",
      used: { title: "En uso", body: "Aquí el plugin ya funciona." },
      likely: { title: "Debería funcionar", body: "El paquete existe, pero aún no se ha probado en dispositivos como estos." },
      never: "En Xbox, iPhone, iPad y Apple TV no funciona: allí Kodi no permite instalar plugins de este tipo.",
      note: "Los canales cifrados necesitan Widevine: Android lo trae incluido; en Linux y Windows hay que configurar el módulo Widevine en Kodi. Los canales sin cifrar funcionan sin él. Los nombres de los dispositivos pertenecen a sus dueños y solo indican dónde funciona el plugin.",
    },
  },
  docs: {
    button: "Ver la documentación",
    title: "Paso a paso, con imágenes",
    body: "La documentación te lleva desde la instalación hasta el primer canal y después explica cada página de la interfaz.",
  },
  install: {
    title: released
      ? "En antena en tres pasos."
      : "Así de fácil será la instalación.",
    lead: "Hay cinco opciones: un comando en un equipo Linux, una máquina virtual lista, un contenedor listo para Proxmox, un Linux que se instala solo junto con StreamCow o un archivo Compose con tus datos. Todas existen para Intel/AMD y ARM, de 64 bits.",
    status: released
      ? "Telerising, easyEPG, la base de datos y HTTPS vienen siempre incluidos."
      : "Aquí ya puedes verlo y rellenarlo todo. Instalar y descargar será posible cuando se publique.",
    serverTitle: "Servidor",
    server: [
      { title: "Descarga la ISO", body: "La ISO ya incluye Fedora CoreOS y StreamCow y ocupa unos 1,6 GB. También funciona tal cual, con la dirección que asigne tu router (DHCP), la hora de Berlín y sin acceso por SSH. Si te sirve así, salta los dos pasos siguientes.", slot: "original", way: "vm" },
      { title: "Introduce tus datos", body: "Los valores por defecto sirven en la mayoría de los casos. Cambia solo lo que sea distinto en el tuyo.", slot: "form" },
      { title: "Pégalo en el servidor", body: "Descarga StreamCow y lo inicia junto con Telerising y easyEPG. Tarda unos minutos. Si falta Docker o Podman, el comando también lo instala: en Ubuntu desde la 22.04, Debian desde la 12 y RHEL, AlmaLinux y Rocky Linux 9 y 10. Si ya eres root, quita sudo.", slot: "command", guide: "install", way: "linux" },
      { title: "Inicia sesión", body: "Al final, la terminal muestra la dirección y la contraseña del usuario admin. Solo se muestra una vez. El aviso del certificado autofirmado es normal la primera vez.", way: "linux" },
      { title: "Actualizar más adelante", body: "Ejecuta otra vez el mismo comando. Los datos, las cuentas y los ajustes se conservan, y llegan las nuevas versiones de Telerising y easyEPG.", way: "linux" },
      { title: "Copia de seguridad y restauración", body: "El primer comando guarda la base de datos, los ajustes, las claves y los certificados en un archivo; con --with-recordings, también las grabaciones. Cópialo a otro dispositivo. El segundo lo restaura, también en un equipo nuevo sin StreamCow.", code: backupLines, way: "linux" },
      { title: "Escribe tus datos en la ISO", body: "Elige la ISO que has descargado. Tu navegador añade tus datos y la guarda como archivo nuevo. No se transmite nada.", slot: "iso", way: "vm" },
      { title: "Inicia la máquina virtual", body: "Inserta la ISO y enciéndela. La máquina se instala en su disco e inicia StreamCow. Todo lo necesario está en la ISO, no hace falta internet. La ISO puede quedarse puesta. El disco se borra; si ya contiene datos, pregunta antes.", guide: "proxmox", way: "vm" },
      { title: "Inicia sesión", body: "La pantalla de la máquina virtual muestra la dirección y la contraseña del usuario admin. Se crea allí y no está en la ISO.", way: "vm" },
      { title: "Se actualiza sola", body: "Si la máquina tiene internet, justo después de instalarse descarga las últimas versiones de StreamCow y Fedora CoreOS. Después lo comprueba cada noche. Para actualizarse se reinicia; si hay una grabación en curso, espera.", way: "vm" },
      { title: "Copia de seguridad y restauración", body: "En Proxmox guardas la máquina completa en «Respaldo» y la restauras allí mismo. Sin Proxmox se hace por SSH: el primer comando guarda todo lo importante en un archivo y el segundo lo restaura, también en una máquina nueva.", code: vmBackupLines, way: "vm" },
      { title: "Pégalo en la shell de Proxmox", body: "En Proxmox pulsa tu nodo a la izquierda, abre «Consola» y pega el comando. Descarga la plantilla (cerca de 1 GB), crea el contenedor con tus datos y lo inicia.", slot: "proxmox", guide: "proxmox", way: "lxc" },
      { title: "Inicia sesión", body: "A los pocos minutos, la shell muestra la dirección y la contraseña del usuario admin. La consola del contenedor también las muestra.", way: "lxc" },
      { title: "Se actualiza solo", body: "En el contenedor funciona Fedora CoreOS. Si tiene internet, justo después de configurarse descarga las últimas versiones de StreamCow y CoreOS, y después lo comprueba cada noche. Para actualizarse se reinicia, nunca durante una grabación. Si una versión nueva no funciona, vuelve a la anterior.", way: "lxc" },
      { title: "Copia de seguridad y restauración", body: "En Proxmox elige el contenedor, después «Respaldo» y «Respaldar ahora». La copia lo contiene todo, también las grabaciones. Para restaurarla, apaga el contenedor y pulsa «Restaurar» en el mismo sitio.", way: "lxc" },
      { title: "¿Prefieres no usar la shell?", body: "Carga la plantilla en Proxmox, en «Plantillas de CT», con «Descargar desde URL» y pulsa después «Crear CT». Van bien 32 GB de disco, 2 núcleos y 4096 MB de memoria; deja marcados el modo sin privilegios y «Anidando» (nesting). El nombre y la red los eliges allí. Los puertos y el certificado tienen entonces los valores por defecto. El certificado de Let's Encrypt lo pides después en la administración.", slot: "template", way: "lxc" },
      { title: "El archivo para la instalación", body: "Contiene todas las respuestas que el instalador te pediría y configura StreamCow en el primer arranque. Guárdalo como una ISO pequeña. Para un servidor alquilado, copia el texto en el campo «User data» o «Cloud-init» de tu proveedor.", slot: "setup", way: "auto" },
      { title: "Inicia Linux", body: "Descarga la ISO de instalación normal de tu distribución; en RHEL, AlmaLinux y Rocky Linux, la versión «minimal» o «DVD». Inserta las dos ISO en dos unidades de la máquina virtual y arranca desde la grande. Ubuntu pregunta una vez si debe empezar: escribe yes. A veces otros mensajes tapan la pregunta: pulsa Enter para verla de nuevo. Los demás no preguntan nada. El disco se borra.", guide: "unattended", way: "auto" },
      { title: "Inicia sesión", body: "Tras reiniciarse, el equipo descarga StreamCow, tarda unos minutos. Después, la dirección y la contraseña del usuario admin aparecen en la pantalla y en este archivo:", code: "sudo cat /root/streamcow-install.log", way: "auto" },
      { title: "Copia de seguridad y restauración", body: "El primer comando guarda la base de datos, los ajustes, las claves y los certificados en un archivo; con --with-recordings, también las grabaciones. Cópialo a otro dispositivo. El segundo lo restaura, también en un equipo nuevo sin StreamCow.", code: backupLines, way: "auto" },
      { title: "Archivo Compose", body: "Ya está relleno. Cópialo o guárdalo como compose.yaml.", slot: "compose", way: "compose" },
      { title: "Archivo con las claves", body: "Tu navegador las acaba de crear al azar y no se guardan en ningún sitio. Consérvalas bien: sin ellas no se pueden leer la base de datos ni tus accesos.", slot: "env", way: "compose" },
      { title: "Inicia los contenedores", body: "Los comandos crean las carpetas y abren los archivos en el editor nano. Pega el texto copiado, guarda con Ctrl+O y Enter y cierra con Ctrl+X. Docker o Podman con Compose ya tiene que estar instalado. En Portainer o Dockge, pega el archivo Compose como un stack nuevo. Para eso elige arriba «Directamente en el archivo Compose» y crea con los comandos solo las carpetas.", slot: "start", guide: "compose", way: "compose" },
      { title: "Inicia sesión", body: "Al cabo de uno o dos minutos abre https://<server>:8443, o tu propio puerto de administración. Allí creas el primer usuario. Hazlo enseguida, porque hasta entonces puede hacerlo cualquiera de la red. El aviso del certificado autofirmado es normal.", way: "compose" },
      { title: "Actualizar", body: "Descarga las imágenes más recientes y reinicia los contenedores. Los datos se conservan.", slot: "update", way: "compose" },
      { title: "Copia de seguridad", body: "Después está todo, salvo las grabaciones, en la carpeta backup junto al archivo Compose. Cópiala a otro dispositivo y guárdala protegida, porque contiene tus claves.", slot: "backup", way: "compose" },
      { title: "Restaurar", body: "En el mismo equipo o en uno nuevo: pon la carpeta backup en la carpeta del archivo Compose y ejecuta los comandos. Sustituyen los datos de StreamCow que haya. Si el equipo tiene otra dirección, indícala después en los ajustes de acceso (Settings > Access).", slot: "restore", way: "compose" },
    ],
    builder: {
      soon: "StreamCow todavía no se ha publicado.",
      locked: "Disponible tras la publicación",
      guides: { proxmox: "Guía para Proxmox con imágenes", compose: "Guía detallada de Docker Compose", unattended: "Guía detallada de la instalación desatendida", install: "Todas las opciones y sistemas compatibles" },
      ways: {
        label: "¿Cómo quieres usar StreamCow?",
        linux: {
          title: "En tu Linux",
          body: "Un comando, con Docker o Podman",
        },
        vm: {
          title: "Como máquina virtual lista",
          body: "ISO para x86 y ARM, se configura sola",
        },
        lxc: {
          title: "Como contenedor de Proxmox",
          body: "Un comando en la shell de Proxmox, con tus datos",
        },
        auto: {
          title: "Un Linux que se instala solo",
          body: "Desatendido: Ubuntu, Debian, RHEL y derivados",
        },
        compose: {
          title: "Como archivo Compose",
          body: "Ya relleno, también para Portainer",
        },
      },
      template: { x86: "Intel/AMD", arm: "ARM" },
      lxc: {
        needs: "El contenedor recibe 2 núcleos y 4 GB de memoria. Puedes cambiar ambos en Proxmox cuando quieras.",
        disk: "Disco en GB, más si vas a grabar",
        keys: "Claves SSH para el usuario root",
        noKey: "Sin clave no hay acceso por SSH. Aun así puedes entrar en el contenedor con pct enter en el servidor Proxmox.",
      },
      engine: "Servicio de contenedores",
      engines: { docker: "Docker", podman: "Podman" },
      providers: "Configurar ya, sin cuenta",
      providersHint: "Tras el primer arranque, StreamCow añade estos proveedores, carga sus canales y rellena la guía. Algunos contenidos solo se ven en el país del proveedor.",
      setup: {
        needs: "El equipo necesita 2 núcleos, 4 GB de RAM y un disco de al menos 20 GB, más si vas a grabar. Se borran todos sus discos.",
        system: "Sistema",
        systems: {
          ubuntu: "Ubuntu Server (22.04, 24.04, 26.04)",
          rhel: "RHEL, AlmaLinux, Rocky Linux (9, 10)",
          cloud: "Servidor alquilado o imagen cloud (también Debian)",
        },
        keyboard: "Teclado",
        keyboards: { es: "Español", us: "Inglés (EE. UU.)", gb: "Inglés (Reino Unido)", de: "Alemán", at: "Alemán (Austria)", ch: "Alemán (Suiza)" },
        user: "Nombre de usuario",
        password: "Contraseña",
        passwordHint: "Déjala vacía si solo usas la clave SSH.",
        keys: "Claves SSH para este usuario",
        noKey: "Sin clave entras por SSH con la contraseña.",
        download: "Guardar la ISO pequeña",
        about: "La contraseña se puede leer en el archivo. Cámbiala tras el primer acceso con el comando passwd.",
      },
      compose: {
        needs: "Todo está relleno. Solo falta la dirección de tu servidor.",
        hostHint: "Dominio o dirección IP, tal como la escribes en el navegador.",
        dir: "Carpeta del archivo Compose",
        storage: "Datos",
        volumes: "En volúmenes que gestiona Docker o Podman",
        folder: "En una carpeta propia",
        data: "Carpeta de los datos",
        recordings: "Carpeta aparte para grabaciones (opcional)",
        recordingsHint: "Por ejemplo en un disco grande. Déjala vacía para guardarlas con los demás datos.",
        secrets: "Claves",
        file: "En un archivo aparte",
        inline: "Directamente en el archivo Compose",
        envFile: "Archivo con las claves (env)",
        renew: "Crear claves nuevas",
        download: "Guardar como archivo",
      },
      host: "Dirección del servidor",
      hostHint: "Dominio o dirección IP. Si lo dejas vacío, se detecta la dirección IP.",
      tls: "Certificado",
      selfsigned: "Autofirmado (red doméstica)",
      letsencrypt: "Let's Encrypt (dominio propio)",
      letsencryptHint: "El dominio tiene que apuntar a tu conexión y tu router debe reenviar el puerto 443 de internet al servidor.",
      email: "Correo para Let's Encrypt (opcional)",
      ports: "Puertos",
      port: {
        port: "Dispositivos y streams",
        "admin-port": "Administración",
        "telerising-port": "Telerising",
        "easyepg-port": "easyEPG",
      },
      problems: {
        host: "Solo el nombre o la dirección IPv4, sin https:// y sin puerto.",
        domain: "Let's Encrypt necesita un dominio, no una dirección IP.",
        email: "Esta dirección de correo no es válida.",
        port: "Un puerto es un número del 1 al 65535.",
        twice: "Este puerto está repetido.",
        reserved: "StreamCow necesita este puerto internamente.",
        disk: "El disco necesita al menos 20 GB.",
        needHost: "Falta la dirección de tu servidor. Hasta entonces aquí se ve un ejemplo.",
        path: "Introduce la ruta completa de una carpeta propia, por ejemplo /opt/streamcow. Se permiten letras, cifras, puntos, guiones y guiones bajos.",
        user: "El nombre de usuario empieza por una letra minúscula. Se permiten minúsculas, cifras, guiones y guiones bajos. Nombres como root o admin no valen.",
        password: "La contraseña necesita entre 8 y 64 caracteres, sin espacios, acentos, comillas ni \\.",
        access: "Introduce una contraseña o una clave SSH; si no, no podrás entrar en el equipo.",
      },
      local: "Lo que escribes se queda en tu navegador.",
      source: "Ver el script",
      docs: "Código fuente y guía en GitHub",
      vm: {
        needs: "La máquina virtual necesita 2 núcleos, 4 GB de RAM y un único disco vacío de al menos 20 GB, más si vas a grabar.",
        x86: "Intel/AMD (x86, 64 bits)",
        arm: "ARM (64 bits, con UEFI)",
        hostname: "Nombre del equipo",
        network: "Red",
        dhcp: "Automática (DHCP)",
        fixed: "Dirección IP fija",
        address: "Dirección IP con prefijo",
        gateway: "Puerta de enlace",
        dns: "Servidores DNS",
        dnsHint: "Separa varios con comas. Con DHCP, déjalo vacío para usar los del router.",
        ntp: "Servidores de hora (NTP)",
        ntpHint: "Déjalo vacío para usar los de Fedora.",
        timezone: "Zona horaria",
        hour: "Actualizaciones nocturnas",
        hourHint: "El servidor puede reiniciarse durante estas dos horas y también justo después de instalarse.",
        keys: "Claves SSH para el usuario core",
        keysHint: "Solo claves públicas, una por línea como en authorized_keys.",
        keysFile: "Elegir archivo .pub",
        noKey: "Sin clave no hay acceso por SSH. Una contraseña de admin olvidada será entonces más difícil de restablecer.",
        problems: {
          hostname: "El nombre del equipo solo puede contener letras, cifras, puntos y guiones.",
          address: "Introduce una dirección IPv4 con prefijo, por ejemplo 192.168.1.50/24.",
          gateway: "Introduce la dirección IPv4 de la puerta de enlace, normalmente la del router.",
          subnet: "La puerta de enlace no está en la misma red que la dirección IP.",
          dns: "Introduce los servidores DNS como direcciones IPv4, tres como máximo.",
          ntp: "Introduce los servidores de hora como nombres o direcciones IPv4.",
          timezone: "Esta zona horaria no es válida.",
          hour: "Esta hora no es válida.",
          key: "Al menos una clave SSH está incompleta o es desconocida.",
          privateKey: "Es una clave privada. No la compartas nunca; introduce aquí la pública del archivo .pub.",
        },
        download: "Crear y guardar la ISO",
        choose: "Elegir la ISO",
        chosen: "Elegida: {name}",
        ready: "Listo, tu ISO se está guardando como {name}. Usa este archivo para la máquina virtual.",
        wrong: "Esto no es una ISO de StreamCow. Usa el archivo del primer paso.",
        short: "Este archivo está incompleto. Espera a que termine la descarga o descarga la ISO de nuevo.",
        failed: "No ha funcionado. Elige la ISO de nuevo.",
        about: "La ISO contendrá entonces tus datos de red y tus claves públicas, pero ninguna contraseña.",
      },
    },
    pluginTitle: "Kodi",
    plugin: [
      { title: "Añadir el repositorio", body: "Introduce https://<server>/repo/ como fuente de archivos e instala StreamCow desde ahí. CoreELEC y otros sistemas ARM de 32 bits necesitan en su lugar el add-on de repositorio https://<server>/repo/linux-arm/repository.streamcow.zip. Si el certificado es autofirmado, añade |verifypeer=false; la página “Set up Kodi” te muestra la dirección correcta." },
      { title: "Indicar el servidor", body: "En los ajustes del add-on, por ejemplo https://<server>. Si el certificado es autofirmado, activa también la opción de confiar en cualquier certificado." },
      { title: "Confirmar el código", body: "Kodi muestra un código y tú lo confirmas en la interfaz. Listo." },
    ],
    pluginNote: `Necesitas Kodi 21 o 22; el repositorio elige el paquete adecuado. El plugin ya se usa en ${usedOn("es")}.${ifLikely(" También hay paquetes para más sistemas, mira la lista de dispositivos.")}`,
    portsTitle: "Puertos",
    ports: [
      { port: "443", body: "Dispositivos, streams y la página de los espectadores con el reproductor web" },
      { port: "8443", body: "Administración, con su propio reproductor web" },
      { port: "5000", body: "Interfaz de Telerising" },
      { port: "4000", body: "Interfaz de easyEPG" },
    ],
    copy: "Copiar",
    copied: "Copiado",
  },
  faq: {
    title: "Preguntas desde el prado",
    items: [
      { q: "¿Puede StreamCow sustituir a Tvheadend?", a: "Sí, si tu televisión llega por internet: de suscripciones de streaming, listas M3U, Xtream Codes o Plex. La lista de canales, la guía, los temporizadores y las grabaciones están en Kodi como siempre, y se suman la barra de rebobinado, la detección de publicidad y el archivo en la guía. Para antena, cable y satélite, Tvheadend sigue siendo la opción correcta, porque StreamCow no admite sintonizadores, emisoras de radio ni HTSP." },
      { q: "¿Qué proveedores son compatibles?", a: "Integrados: Joyn (DE, AT), PŸUR, waipu.tv, Zattoo (DE, AT, CH), ORF ON, simpliTV, xploreTV de A1 en Austria, Teleboy y Yallo. El Telerising incluido suma muchos más, como o2 TV, 1&1 TV, M-net, blue TV Air y Salt TV; la lista completa está en la sección de proveedores. También funcionan fuentes M3U y Xtream." },
      { q: "¿En qué dispositivos funciona el plugin de Kodi?", a: `Ya se usa en ${usedOn("es")}.${ifLikely(` También hay paquetes para estos, aunque aún no se han probado ahí: ${platformNames("likely", "es").join(", ")}.`)} Necesitas Kodi 21 o Kodi 22. Kodi 22 aún es una versión preliminar; de momento el plugin se ha probado ahí en un PC con Linux. En Xbox, iPhone, iPad y Apple TV no funciona, porque allí Kodi no permite instalar plugins de este tipo. Para los canales cifrados, Android trae Widevine incluido; en Linux y Windows hay que configurar el módulo en Kodi.` },
      { q: "¿En qué idiomas está StreamCow?", a: "El plugin de Kodi está en español, inglés y alemán, incluida la barra de rebobinado, y sigue el idioma de Kodi. La interfaz web del servidor está en inglés y alemán; por ahora no hay versión en español." },
      { q: "¿Necesito una IA o una clave de API?", a: "No. StreamCow funciona por completo sin IA y asigna los canales iguales por su nombre. Si quieres, conecta tu propio asistente con el servidor MCP incluido. En StreamCow no se guarda ninguna clave de API. Ten en cuenta que lo que el asistente lee o tú le escribes llega a su proveedor, así que es mejor que escribas tú mismo las contraseñas en la interfaz." },
      { q: "¿Los canales de Plex emiten todo el tiempo y gastan tráfico?", a: "No. Solo se mantienen la programación y un pequeño índice de lo que viene. El stream empieza cuando alguien lo pide y termina poco después de que se apague el último dispositivo." },
      released
        ? { q: "¿Dónde consigo StreamCow?", a: "En GitHub, gratis y de código abierto. Lo más rápido es el comando de la sección de instalación. El plugin de Kodi viene con tu servidor." }
        : { q: "¿Cuándo podré descargar StreamCow?", a: "Todavía no hay fecha. En cuanto el código fuente sea público, el enlace estará en esta página. El plugin de Kodi vendrá incluido en tu servidor." },
      { q: "¿Tengo que instalar Telerising o easyEPG por separado?", a: "No. Ambos vienen preinstalados y preconfigurados en la imagen. Si no necesitas uno, desactívalo en Settings > Services." },
      { q: "¿Necesito una suscripción?", a: "Para los canales de un proveedor, sí, si ese proveedor la exige. StreamCow no incluye canales. Usa tus propias cuentas, tus listas y tu servidor Plex." },
      { q: "¿Por qué un plugin propio para Kodi y no una simple lista M3U?", a: "Porque una lista solo contiene direcciones. La barra de rebobinado, los bloques de publicidad, el teletexto, la prueba de conexión, las grabaciones en el servidor y el cambio automático a una fuente que tu pantalla pueda reproducir necesitan un plugin que hable con el servidor. Para otras apps, StreamCow sigue ofreciendo una lista M3U y acceso Xtream." },
      { q: "¿Sirve mi pvr.hts de Kodi?", a: "No. StreamCow no habla HTSP. Para Kodi existe un add-on propio, pvr.streamcow." },
      { q: "¿Puedo conectar mi tarjeta de satélite o DVB?", a: "No, StreamCow no admite sintonizadores. Para eso, Tvheadend es la opción correcta." },
      { q: "¿StreamCow descifra algo?", a: "No. Widevine funciona en el reproductor de tu dispositivo. El servidor solo pasa la petición de licencia al proveedor y te devuelve la respuesta." },
      { q: "¿Hay subtítulos y teletexto?", a: "Sí, con el plugin de Kodi y con todos los proveedores de la lista, siempre que el canal los ofrezca. Los subtítulos se eligen en el reproductor. PŸUR envía los suyos solo como imágenes, que el plugin no muestra; en algunos canales, StreamCow los toma del teletexto. El teletexto hay que activarlo en el servidor." },
      { q: "¿StreamCow muestra los bloques de publicidad?", a: "Sí, en el plugin de Kodi desde la versión 1.4.3. La barra de rebobinado los marca en morado y, al avanzar, se detiene en su final. Uno de tus proveedores tiene que transmitir las marcas del canal, por ahora Joyn o xploreTV. Nada se salta automáticamente." },
      { q: "¿Por qué RTL se queda en negro en mi televisor?", a: "Algunos proveedores exigen al menos HDCP 2.0 para los canales del grupo RTL, una protección anticopia en la salida HDMI. Si tu televisor, o un receptor AV intermedio, solo admite HDCP 1.x, no hay imagen. StreamCow lo detecta y usa otra fuente, siempre que tengas el canal con otro proveedor que no lo exija. Si no, el canal no se verá en ese televisor. HDCP no se elude." },
      { q: "¿Por qué no todos los canales funcionan en VLC?", a: "VLC y la mayoría de las aplicaciones IPTV no admiten Widevine. Los canales protegidos se ven en Kodi o en el navegador." },
      { q: "¿Tengo que abrir puertos a internet?", a: "En casa no. Si quieres ver la TV cuando estás fuera, redirige solo el puerto 443 de los dispositivos. La administración, Telerising y easyEPG están limitados a redes locales y a tu lista de permitidos." },
    ],
  },
  footer: {
    tagline: "La alternativa a Tvheadend para suscripciones de streaming, IPTV y Plex.",
    disclaimer:
      "StreamCow es un proyecto independiente, sin relación con Tvheadend, Kodi, Plex ni ningún proveedor de TV. Los nombres y marcas pertenecen a sus dueños. StreamCow no ofrece canales ni contenidos. Las imágenes de vacas están generadas con IA; las capturas de pantalla son reales, con canales inventados.",
    privacy:
      (umamiId ? "Solo hay estadísticas si las aceptas. El sitio está alojado" : "Este sitio no usa cookies ni carga nada de terceros. Está alojado") +
      " en GitHub Pages; GitHub procesa datos técnicos de acceso, como tu dirección IP." +
      (isoReady ? " La ISO de la máquina virtual y la plantilla para Proxmox también están en GitHub. Lo que escribes en el formulario no sale de tu navegador." : ""),
  },
  notFound: {
    title: "Este prado está vacío.",
    body: "Nuestra mejor detective ha buscado. La página no existe.",
    back: "Volver al inicio",
  },
};

export default es;
