/**
 * Seitenstatistik mit Umami Cloud, nur nach Zustimmung. Ohne Zustimmung geht keine Anfrage hinaus.
 *
 * Gesendet wird selbst (https://docs.umami.is/docs/api/sending-stats) statt mit Umamis Skript: Es läuft kein
 * fremder Code auf der Seite, und es geht nur hinaus, was hier steht. Nie Eingaben aus Formularen senden.
 * Der Datenschutztext (src/content/legal.ts) beschreibt genau diese Felder, bei Änderungen mitziehen.
 */
const SEND = "https://gateway.umami.is/api/send";
const KEY = "streamcow-consent";
/** Nach einem Jahr neu fragen */
const VALID = 365 * 86_400_000;

type Choice = "yes" | "no";

const box = document.querySelector<HTMLElement>("[data-consent]");
const website = box?.dataset.consent;
/** Gilt nur, wenn der Browser nichts speichern darf. */
let unsaved: Choice | undefined;
let watching = false;
const sent = new Set<string>();

function choice(): Choice | undefined {
  try {
    const [value, at] = (localStorage.getItem(KEY) ?? "").split(" ");
    if ((value === "yes" || value === "no") && Date.now() - Number(at) < VALID) return value;
  } catch {
    /* Speicher gesperrt */
  }
  return unsaved;
}

function send(name?: string): void {
  if (!website || choice() !== "yes") return;
  const from = document.referrer ? new URL(document.referrer).origin : "";
  const payload = {
    website,
    hostname: location.hostname,
    url: location.pathname, // ohne Parameter und Sprungmarke
    title: document.title,
    referrer: from === location.origin ? "" : from, // nur die Website, nicht die Seite
    language: navigator.language,
    ...(name ? { name: name.slice(0, 50) } : {}),
  };
  // keepalive: kommt auch an, wenn die Seite gerade verlassen wird
  fetch(SEND, {
    method: "POST",
    keepalive: true,
    credentials: "omit",
    referrerPolicy: "no-referrer",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: "event", payload }),
  }).catch(() => {});
}

/** Ereignis zählen, jedes höchstens einmal je Seitenaufruf */
export function track(name: string): void {
  if (choice() !== "yes" || sent.has(name)) return;
  sent.add(name);
  send(name);
}

function start(): void {
  if (watching || choice() !== "yes") return;
  watching = true;
  send();

  // Abschnitt angesehen: zwei Sekunden lang in der Mitte des Bildschirms
  const timers = new Map<Element, number>();
  const middle = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        window.clearTimeout(timers.get(target));
        if (isIntersecting) timers.set(target, window.setTimeout(() => track(`Abschnitt: ${target.id}`), 2000));
      }
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );
  document.querySelectorAll("main section[id]").forEach((s) => middle.observe(s));

  document.querySelectorAll<HTMLVideoElement>("[data-clip]").forEach((v) => {
    const seen = (): void => track(`Video: ${v.src.split("/").pop()}`);
    if (!v.paused) seen();
    v.addEventListener("play", seen);
  });
  document.addEventListener("click", (e) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
    if (!link) return;
    if (link.hasAttribute("data-zoom")) track(`Bild: ${link.pathname.split("/").pop()}`);
    else if (link.protocol === "https:" && link.origin !== location.origin) track(`Link: ${link.hostname}`);
  });
}

if (box && website) {
  let back: HTMLElement | undefined;
  const mark = (): void => box.querySelectorAll<HTMLButtonElement>("[data-choice]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.choice === choice())));
  box.querySelectorAll<HTMLButtonElement>("[data-choice]").forEach((b) =>
    b.addEventListener("click", () => {
      unsaved = b.dataset.choice as Choice;
      try {
        localStorage.setItem(KEY, `${unsaved} ${Date.now()}`);
      } catch {
        /* gilt dann nur für diese Seite */
      }
      box.hidden = true;
      back?.focus();
      back = undefined;
      start();
    }),
  );
  document.querySelectorAll<HTMLButtonElement>("[data-consent-open]").forEach((b) => {
    b.hidden = false;
    b.addEventListener("click", () => {
      back = b;
      mark();
      box.hidden = false;
      box.focus();
    });
  });
  box.hidden = choice() !== undefined;
  start();
}
