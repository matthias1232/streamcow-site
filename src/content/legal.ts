import { developer } from "./about";
import { counter, isoReady, umamiId } from "./release";
import type { Lang } from "./types";

/**
 * Anbieter der Seite, öffentlich sichtbar. Ohne Anschrift heißt der Abschnitt „Kontakt“; steht sie in
 * address (eine Zeile je Eintrag), wird daraus ein Impressum nach § 5 DDG.
 */
export const contact: { name: string; address: string[]; email: string } = {
  name: developer,
  address: [],
  email: "matthias.1232@gmail.com",
};
const imprint = contact.address.length > 0;

interface Section {
  title: string;
  body: string[];
  links?: { url: string; text: string }[];
  /** Knopf für die Einwilligung */
  settings?: boolean;
}
export interface Legal {
  slug: string;
  title: string;
  description: string;
  h1: string;
  who: { id: string; title: string; body: string };
  privacy: string;
  email: string;
  controller: string;
  consent: { title: string; body: string; no: string; yes: string; settings: string };
  sections: Section[];
}

const url = {
  github: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
  umami: "https://umami.is/privacy",
  umamiSub: "https://umami.is/subprocessors",
  cloudflare: "https://www.cloudflare.com/privacypolicy/",
};
const when = (on: unknown, ...sections: Section[]): Section[] => (on ? sections : []);

/** Beschreibt, was die Seite wirklich tut: src/stats.ts, src/main.ts und streamcow/tools/downloads/worker.ts. */
export const legal: Record<Lang, Legal> = {
  de: {
    slug: "datenschutz",
    title: `${imprint ? "Impressum" : "Kontakt"} und Datenschutz – StreamCow`,
    description: "Wer für streamcow.org verantwortlich ist, welche Daten die Seite verarbeitet, wozu das nötig ist und wie du eine Einwilligung widerrufst.",
    h1: `${imprint ? "Impressum" : "Kontakt"} und Datenschutz`,
    who: imprint ? { id: "impressum", title: "Impressum", body: "Angaben gemäß § 5 DDG:" } : { id: "kontakt", title: "Kontakt", body: "StreamCow und diese Website sind ein Projekt von:" },
    privacy: "Datenschutz",
    email: "E-Mail",
    controller: "Verantwortlich für die Datenverarbeitung auf dieser Website ist die oben genannte Person.",
    consent: {
      title: "Darf StreamCow mitzählen?",
      body: "Die Statistik zeigt, welche Seiten und Abschnitte gelesen und welche Knöpfe benutzt werden. Dafür gehen Daten an Umami, einen Dienst aus den USA. Gespeichert wird in der EU, einzelne technische Daten auch in den USA. Notwendig ist das nicht. Deine Wahl änderst du jederzeit unten auf jeder Seite.",
      no: "Nur notwendige",
      yes: "Alle akzeptieren",
      settings: "Cookie-Einstellungen",
    },
    sections: [
      {
        title: "Aufruf der Website",
        body: [
          "Die Website liegt bei GitHub Pages, einem Dienst der GitHub, Inc. in den USA. Beim Aufruf verarbeitet GitHub technische Daten wie deine IP-Adresse, um die Seite auszuliefern und den Dienst zu schützen. Dabei können Daten in die USA gelangen.",
          "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse ist, die Website sicher und zuverlässig anzubieten.",
        ],
        links: [{ url: url.github, text: "Datenschutzerklärung von GitHub" }],
      },
      {
        title: "Was in deinem Browser gespeichert wird",
        body: [
          `Die Website setzt keine Cookies. Im lokalen Speicher deines Browsers steht, ob du die helle oder dunkle Ansicht gewählt hast (streamcow-theme)${umamiId ? ", und ob du der Statistik zugestimmt hast (streamcow-consent, nach einem Jahr wird neu gefragt)" : ""}.`,
          "Beides merkt sich nur deine eigene Auswahl und ist dafür unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Du kannst es in deinem Browser jederzeit löschen.",
        ],
      },
      ...when(umamiId, {
        title: "Statistik, nur mit deiner Einwilligung",
        body: [
          "Wenn du „Alle akzeptieren“ wählst, sendet die Website Daten an Umami Cloud, einen Dienst der Umami Software, Inc. in den USA: die Adresse und den Titel der Seite, die Website, von der du kommst, die Sprache deines Browsers, angesehene Abschnitte, Bilder und Videos, angeklickte Links zu anderen Websites, die gewählte Art der Installation und ob ein Befehl kopiert oder ein ISO geladen wurde. Was du in Formulare einträgst, wird nicht gesendet.",
          "Wie bei jeder Übertragung erhält Umami dabei deine IP-Adresse und die Kennung deines Browsers. Umami leitet daraus den ungefähren Ort, den Gerätetyp und eine Besuchskennung ab. Damit lassen sich Aufrufe eines Besuchs verbinden, ohne Cookies zu setzen.",
          "Die Statistik wird in der EU gespeichert und nach sechs Monaten gelöscht. Technische Protokolle können in den USA verarbeitet werden. Grundlage dafür sind die Standardvertragsklauseln der EU im Vertrag zur Auftragsverarbeitung mit Umami.",
          "Rechtsgrundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Du kannst sie jederzeit für die Zukunft widerrufen, am einfachsten hier:",
        ],
        links: [
          { url: url.umami, text: "Datenschutzerklärung von Umami" },
          { url: url.umamiSub, text: "Unterauftragnehmer von Umami" },
        ],
        settings: true,
      }),
      ...when(counter, {
        title: "Zählen der Downloads",
        body: [
          "Der Installationsbefehl und der ISO-Download laufen über get.streamcow.org, einen eigenen Zähler bei Cloudflare, Inc. in den USA. Cloudflare verarbeitet dabei deine IP-Adresse, um die Anfrage zu beantworten, und kann Daten auch in den USA verarbeiten.",
          "Gespeichert werden Zeitpunkt, Art, Version und Architektur des Downloads, das Land, die Sprache der Website und die Art des Programms, zum Beispiel curl. Deine IP-Adresse wird nicht gespeichert. Damit Wiederholungen nicht doppelt zählen, entsteht aus ihr und einem täglich neuen Zufallswert eine Kennung. Der Zufallswert wird am Folgetag gelöscht, danach lässt sich die Kennung niemandem mehr zuordnen. Die Zahlen selbst bleiben ohne Frist gespeichert.",
          "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse ist, zu wissen, wie oft und in welcher Form StreamCow installiert wird. Du kannst widersprechen oder das Skript direkt von GitHub laden, dann wird hier nichts gezählt.",
        ],
        links: [{ url: url.cloudflare, text: "Datenschutzerklärung von Cloudflare" }],
      }),
      ...when(isoReady, {
        title: "ISO für die fertige VM",
        body: [
          "Das ISO kommt aus einem Speicher bei Cloudflare, Inc., erst wenn du es herunterlädst. Cloudflare verarbeitet dabei deine IP-Adresse. Deine Angaben aus dem Formular trägt dein Browser selbst in das ISO ein, sie verlassen ihn nicht.",
          "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse ist, den von dir gewünschten Download bereitzustellen.",
        ],
        links: [{ url: url.cloudflare, text: "Datenschutzerklärung von Cloudflare" }],
      }),
      {
        title: "Deine Rechte",
        body: [
          "Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit. Verarbeitungen, die auf einem berechtigten Interesse beruhen, kannst du aus Gründen widersprechen, die sich aus deiner besonderen Situation ergeben. Eine Nachricht an die oben genannte E-Mail-Adresse genügt.",
          "Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel an deinem Wohnort.",
        ],
      },
    ],
  },
  en: {
    slug: "privacy",
    title: `${imprint ? "Legal notice" : "Contact"} and privacy – StreamCow`,
    description: "Who is responsible for streamcow.org, which data the site processes, why that is necessary and how to withdraw your consent at any time.",
    h1: `${imprint ? "Legal notice" : "Contact"} and privacy`,
    who: imprint ? { id: "legal-notice", title: "Legal notice", body: "Information according to section 5 of the German Digital Services Act (DDG):" } : { id: "contact", title: "Contact", body: "StreamCow and this website are a project by:" },
    privacy: "Privacy",
    email: "Email",
    controller: "The person named above is the controller for data processing on this website.",
    consent: {
      title: "May StreamCow count your visit?",
      body: "Statistics show which pages and sections people read and which buttons they use. For this, data is sent to Umami, a service from the USA. It is stored in the EU; some technical data is also processed in the USA. This is not necessary to use the site. You can change your choice at the bottom of every page.",
      no: "Necessary only",
      yes: "Accept all",
      settings: "Cookie settings",
    },
    sections: [
      {
        title: "Visiting the website",
        body: [
          "The website is hosted on GitHub Pages, a service of GitHub, Inc. in the USA. When you visit, GitHub processes technical data such as your IP address to deliver the site and protect the service. Data may be transferred to the USA.",
          "The legal basis is Art. 6(1)(f) GDPR. The legitimate interest is to offer the website securely and reliably.",
        ],
        links: [{ url: url.github, text: "GitHub privacy statement" }],
      },
      {
        title: "What is stored in your browser",
        body: [
          `The website sets no cookies. Your browser's local storage holds whether you chose the light or dark view (streamcow-theme)${umamiId ? " and whether you agreed to statistics (streamcow-consent; you are asked again after a year)" : ""}.`,
          "This only remembers your own choice and is strictly necessary for that (section 25(2) no. 2 of the German TDDDG). You can delete it in your browser at any time.",
        ],
      },
      ...when(umamiId, {
        title: "Statistics, only with your consent",
        body: [
          "If you choose “Accept all”, the website sends data to Umami Cloud, a service of Umami Software, Inc. in the USA: the address and title of the page, the website you came from, your browser's language, the sections, pictures and videos you viewed, links to other websites you clicked, the type of installation you selected, and whether a command was copied or an ISO downloaded. What you enter in forms is not sent.",
          "As with any transmission, Umami receives your IP address and your browser's identification. From these, Umami derives an approximate location, the device type and a visit identifier. This links the page views of a visit without setting cookies.",
          "The statistics are stored in the EU and deleted after six months. Technical logs may be processed in the USA, based on the EU standard contractual clauses in the data processing agreement with Umami.",
          "The legal basis is your consent (Art. 6(1)(a) GDPR, section 25(1) TDDDG). You can withdraw it at any time for the future, most easily here:",
        ],
        links: [
          { url: url.umami, text: "Umami privacy policy" },
          { url: url.umamiSub, text: "Umami subprocessors" },
        ],
        settings: true,
      }),
      ...when(counter, {
        title: "Counting downloads",
        body: [
          "The installation command and the ISO download go through get.streamcow.org, our own counter hosted by Cloudflare, Inc. in the USA. Cloudflare processes your IP address to answer the request and may also process data in the USA.",
          "What is stored: the time, type, version and architecture of the download, the country, the language of the website and the kind of program, such as curl. Your IP address is not stored. To avoid counting repeats twice, an identifier is derived from it and a random value that changes daily. The random value is deleted the following day; after that, the identifier can no longer be linked to anyone. The figures themselves are kept without a time limit.",
          "The legal basis is Art. 6(1)(f) GDPR. The legitimate interest is to know how often and in which form StreamCow is installed. You can object, or download the script directly from GitHub, in which case nothing is counted here.",
        ],
        links: [{ url: url.cloudflare, text: "Cloudflare privacy policy" }],
      }),
      ...when(isoReady, {
        title: "ISO for the ready-made VM",
        body: [
          "The ISO comes from storage at Cloudflare, Inc., only when you download it. Cloudflare processes your IP address in doing so. Your browser itself writes your form entries into the ISO; they never leave it.",
          "The legal basis is Art. 6(1)(f) GDPR. The legitimate interest is to provide the download you requested.",
        ],
        links: [{ url: url.cloudflare, text: "Cloudflare privacy policy" }],
      }),
      {
        title: "Your rights",
        body: [
          "You have the right to access, rectification, erasure, restriction of processing and data portability. You can object to processing based on a legitimate interest on grounds relating to your particular situation. A message to the email address above is enough.",
          "You can also lodge a complaint with a data protection supervisory authority, for example where you live.",
        ],
      },
    ],
  },
  es: {
    slug: "privacidad",
    title: `${imprint ? "Aviso legal" : "Contacto"} y privacidad – StreamCow`,
    description: "Quién es responsable de streamcow.org, qué datos trata el sitio, para qué hacen falta y cómo puedes retirar tu consentimiento en cualquier momento.",
    h1: `${imprint ? "Aviso legal" : "Contacto"} y privacidad`,
    who: imprint ? { id: "aviso-legal", title: "Aviso legal", body: "Información según el artículo 5 de la ley alemana de servicios digitales (DDG):" } : { id: "contacto", title: "Contacto", body: "StreamCow y este sitio web son un proyecto de:" },
    privacy: "Privacidad",
    email: "Correo electrónico",
    controller: "La persona indicada arriba es responsable del tratamiento de datos en este sitio web.",
    consent: {
      title: "¿Puede StreamCow contar tu visita?",
      body: "Las estadísticas muestran qué páginas y secciones se leen y qué botones se usan. Para ello se envían datos a Umami, un servicio de EE. UU. Se guardan en la UE; algunos datos técnicos también se tratan en EE. UU. No es necesario para usar el sitio. Puedes cambiar tu elección al final de cada página.",
      no: "Solo las necesarias",
      yes: "Aceptar todas",
      settings: "Ajustes de cookies",
    },
    sections: [
      {
        title: "Visita al sitio web",
        body: [
          "El sitio está alojado en GitHub Pages, un servicio de GitHub, Inc. en EE. UU. Al visitarlo, GitHub trata datos técnicos como tu dirección IP para mostrar la página y proteger el servicio. Es posible que se transfieran datos a EE. UU.",
          "La base jurídica es el art. 6.1.f del RGPD. El interés legítimo es ofrecer el sitio de forma segura y fiable.",
        ],
        links: [{ url: url.github, text: "Declaración de privacidad de GitHub" }],
      },
      {
        title: "Qué se guarda en tu navegador",
        body: [
          `El sitio no usa cookies. El almacenamiento local de tu navegador recuerda si elegiste la vista clara u oscura (streamcow-theme)${umamiId ? " y si aceptaste las estadísticas (streamcow-consent; se vuelve a preguntar al cabo de un año)" : ""}.`,
          "Solo recuerda tu propia elección y es estrictamente necesario para ello (artículo 25.2.2 de la ley alemana TDDDG). Puedes borrarlo en tu navegador cuando quieras.",
        ],
      },
      ...when(umamiId, {
        title: "Estadísticas, solo con tu consentimiento",
        body: [
          "Si eliges «Aceptar todas», el sitio envía datos a Umami Cloud, un servicio de Umami Software, Inc. en EE. UU.: la dirección y el título de la página, el sitio del que vienes, el idioma de tu navegador, las secciones, imágenes y vídeos que has visto, los enlaces a otros sitios en los que haces clic, el tipo de instalación elegido y si se copió un comando o se descargó una ISO. Lo que escribes en los formularios no se envía.",
          "Como en cualquier transmisión, Umami recibe tu dirección IP y la identificación de tu navegador. A partir de ellas obtiene una ubicación aproximada, el tipo de dispositivo y un identificador de visita. Así se relacionan las páginas de una visita sin usar cookies.",
          "Las estadísticas se guardan en la UE y se borran a los seis meses. Los registros técnicos pueden tratarse en EE. UU., según las cláusulas contractuales tipo de la UE incluidas en el contrato de encargo de tratamiento con Umami.",
          "La base jurídica es tu consentimiento (art. 6.1.a del RGPD, artículo 25.1 de la TDDDG). Puedes retirarlo en cualquier momento para el futuro, lo más fácil es aquí:",
        ],
        links: [
          { url: url.umami, text: "Política de privacidad de Umami" },
          { url: url.umamiSub, text: "Subencargados de Umami" },
        ],
        settings: true,
      }),
      ...when(counter, {
        title: "Recuento de descargas",
        body: [
          "El comando de instalación y la descarga de la ISO pasan por get.streamcow.org, un contador propio alojado en Cloudflare, Inc. en EE. UU. Cloudflare trata tu dirección IP para responder a la solicitud y también puede tratar datos en EE. UU.",
          "Se guardan el momento, el tipo, la versión y la arquitectura de la descarga, el país, el idioma del sitio y el tipo de programa, por ejemplo curl. Tu dirección IP no se guarda. Para no contar dos veces las repeticiones, se crea un identificador a partir de ella y de un valor aleatorio que cambia cada día. Ese valor se borra al día siguiente y después el identificador ya no se puede asociar a nadie. Las cifras se conservan sin límite de tiempo.",
          "La base jurídica es el art. 6.1.f del RGPD. El interés legítimo es saber con qué frecuencia y de qué forma se instala StreamCow. Puedes oponerte o descargar el script directamente de GitHub; en ese caso aquí no se cuenta nada.",
        ],
        links: [{ url: url.cloudflare, text: "Política de privacidad de Cloudflare" }],
      }),
      ...when(isoReady, {
        title: "ISO de la máquina virtual",
        body: [
          "La ISO viene de un almacenamiento en Cloudflare, Inc., solo cuando la descargas. Cloudflare trata entonces tu dirección IP. Tu propio navegador escribe en la ISO los datos del formulario, que no salen de él.",
          "La base jurídica es el art. 6.1.f del RGPD. El interés legítimo es ofrecer la descarga que has pedido.",
        ],
        links: [{ url: url.cloudflare, text: "Política de privacidad de Cloudflare" }],
      }),
      {
        title: "Tus derechos",
        body: [
          "Tienes derecho de acceso, rectificación, supresión, limitación del tratamiento y portabilidad de los datos. Puedes oponerte a los tratamientos basados en un interés legítimo por motivos relacionados con tu situación particular. Basta con un mensaje a la dirección de correo indicada arriba.",
          "También puedes presentar una reclamación ante una autoridad de protección de datos, por ejemplo la de tu lugar de residencia.",
        ],
      },
    ],
  },
};
