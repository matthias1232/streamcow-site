import type { Lang } from "./types";

/** Profile des Entwicklers. Leer = erscheint nirgends auf der Seite. */
export const profiles = {
  github: "https://github.com/matthias1232",
  linkedin: "https://www.linkedin.com/in/bindermat/",
  /** Adresse des X-Profils, z. B. https://x.com/name */
  x: "",
  coffee: "https://buymeacoffee.com/matthias1232",
};
export const siteRepoUrl = "https://github.com/matthias1232/streamcow-site";
export const developer = "Matthias Binder";

export interface About {
  /** Letzter Teil der Adresse, z. B. /de/ueber-mich/ */
  slug: string;
  label: string;
  /** Zeile im Hero, danach der Name */
  by: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  work: { title: string; items: { title: string; body: string; link?: { url: string; text: string } }[] };
  find: { title: string; body: string; github: string; linkedin: string; x: string; site: string };
  coffee: { title: string; body: string; button: string; short: string };
  thanks: { title: string; body: string };
}

/** Nur Belegtes: keine Lebensläufe, Arbeitgeber oder Jahre, die hier niemand bestätigt hat. */
export const about: Record<Lang, About> = {
  de: {
    slug: "ueber-mich",
    label: "Über mich",
    by: "Entwickelt von",
    title: "Über mich: Matthias Binder, Entwickler von StreamCow",
    description: "Wer hinter StreamCow steckt: Matthias Binder, Entwickler aus Deutschland. Mit Links zu GitHub und LinkedIn und einem Weg, das Projekt zu unterstützen.",
    h1: "Hallo, ich bin Matthias.",
    lead: "Ich bin Entwickler aus Deutschland und baue StreamCow: den Server, die Web-Oberfläche und das Kodi-Plugin.",
    work: {
      title: "Woran ich arbeite",
      items: [
        { title: "StreamCow", body: "Ein TV-Backend zum Selbsthosten. Es macht aus Streaming-Abos, Playlists und Plex eine Senderliste, für den Browser, für IPTV-Apps und besonders für Kodi. Server und Kodi-Plugin entwickle ich zusammen, damit beides aufeinander abgestimmt ist." },
        { title: "Nestbox", body: "Selbst gehostete, quelloffene Infrastruktur für KI-Aufgaben mit klaren Regeln. Angefangen hat das Projekt am 25. Oktober 2026 beim Hackathon des Dev Community Day in Berlin.", link: { url: "https://nestbox.mmbits.com/", text: "Nestbox ansehen" } },
      ],
    },
    find: {
      title: "Hier findest du mich",
      body: "Fragen, Ideen oder ein Fehler, der dich stört? Schreib mir gern.",
      github: "Meine Projekte auf GitHub",
      linkedin: "Mein Profil auf LinkedIn",
      x: "Mein Profil auf X",
      site: "Quellcode dieser Website",
    },
    coffee: {
      title: "Magst du StreamCow?",
      body: "StreamCow kostet dich nichts. Mit einem Kaffee hilfst du, dass es weitergeht.",
      button: "Kaffee ausgeben",
      short: "Buy Me a Coffee",
    },
    thanks: {
      title: "Danke",
      body: "StreamCow steht auf den Schultern anderer: Kodi und inputstream.adaptive, dazu Telerising und easyEPG von sunsettrack4 und DEvmIb.",
    },
  },
  en: {
    slug: "about",
    label: "About me",
    by: "Developed by",
    title: "About me: Matthias Binder, developer of StreamCow",
    description: "The person behind StreamCow: Matthias Binder, a developer from Germany. With links to GitHub and LinkedIn, and a way to support the project.",
    h1: "Hi, I’m Matthias.",
    lead: "I’m a developer from Germany and I build StreamCow: the server, the web interface and the Kodi plugin.",
    work: {
      title: "What I’m working on",
      items: [
        { title: "StreamCow", body: "A self-hosted TV backend. It turns streaming subscriptions, playlists and Plex into a single channel list, for the browser, for IPTV apps and especially for Kodi. I develop the server and the Kodi plugin together, so that they fit each other." },
        { title: "Nestbox", body: "Self-hosted, open-source infrastructure for AI workloads with clear rules. The project began on 25 October 2026 at the Dev Community Day hackathon in Berlin.", link: { url: "https://nestbox.mmbits.com/", text: "Take a look at Nestbox" } },
      ],
    },
    find: {
      title: "Where to find me",
      body: "Questions, ideas or a bug that bothers you? I’d love to hear from you.",
      github: "My projects on GitHub",
      linkedin: "My profile on LinkedIn",
      x: "My profile on X",
      site: "Source code of this website",
    },
    coffee: {
      title: "Do you like StreamCow?",
      body: "StreamCow costs you nothing. A coffee helps to keep it going.",
      button: "Buy me a coffee",
      short: "Buy Me a Coffee",
    },
    thanks: {
      title: "Thank you",
      body: "StreamCow stands on the shoulders of others: Kodi and inputstream.adaptive, plus Telerising and easyEPG by sunsettrack4 and DEvmIb.",
    },
  },
  es: {
    slug: "sobre-mi",
    label: "Sobre mí",
    by: "Desarrollado por",
    title: "Sobre mí: Matthias Binder, desarrollador de StreamCow",
    description: "Quién está detrás de StreamCow: Matthias Binder, desarrollador de Alemania. Con enlaces a GitHub y LinkedIn, y una forma de apoyar el proyecto.",
    h1: "Hola, soy Matthias.",
    lead: "Desarrollo software en Alemania y creo StreamCow: el servidor, la interfaz web y el plugin de Kodi.",
    work: {
      title: "En qué trabajo",
      items: [
        { title: "StreamCow", body: "Un backend de TV para alojar en casa. Convierte suscripciones de streaming, listas y Plex en una sola lista de canales, para el navegador, para apps de IPTV y sobre todo para Kodi. Desarrollo el servidor y el plugin de Kodi a la vez, para que encajen." },
        { title: "Nestbox", body: "Infraestructura de código abierto y alojada en casa para tareas de IA con reglas claras. El proyecto empezó el 25 de octubre de 2026 en el hackathon del Dev Community Day de Berlín.", link: { url: "https://nestbox.mmbits.com/", text: "Ver Nestbox" } },
      ],
    },
    find: {
      title: "Dónde encontrarme",
      body: "¿Preguntas, ideas o un error que te molesta? Escríbeme.",
      github: "Mis proyectos en GitHub",
      linkedin: "Mi perfil en LinkedIn",
      x: "Mi perfil en X",
      site: "Código fuente de esta web",
    },
    coffee: {
      title: "¿Te gusta StreamCow?",
      body: "StreamCow no te cuesta nada. Con un café ayudas a que siga adelante.",
      button: "Invítame a un café",
      short: "Buy Me a Coffee",
    },
    thanks: {
      title: "Gracias",
      body: "StreamCow se apoya en el trabajo de otros: Kodi e inputstream.adaptive, además de Telerising y easyEPG, de sunsettrack4 y DEvmIb.",
    },
  },
};
