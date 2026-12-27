import "./style.css";
import { check, command, portNames, type Choices, type Problem } from "./installer";

const root = document.documentElement;
const KEY = "streamcow-theme";

// Hell/Dunkel: Startwert setzt das Inline-Skript im <head>, hier nur der Schalter.
function syncThemeButtons(): void {
  const dark = root.getAttribute("data-theme") === "dark";
  document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]").forEach((b) => {
    b.setAttribute("aria-pressed", String(dark));
  });
}

document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]").forEach((b) => {
  b.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* Speicher gesperrt: Umschalten gilt dann nur für diese Seite. */
    }
    syncThemeButtons();
  });
});
syncThemeButtons();

// Mobiles Menü
const header = document.querySelector<HTMLElement>(".topbar");
const toggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");

function setNav(open: boolean): void {
  header?.classList.toggle("nav-open", open);
  toggle?.setAttribute("aria-expanded", String(open));
}

toggle?.addEventListener("click", () => setNav(!header?.classList.contains("nav-open")));
document.querySelectorAll("#site-nav a").forEach((a) => a.addEventListener("click", () => setNav(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && header?.classList.contains("nav-open")) {
    setNav(false);
    toggle?.focus();
  }
});

// Sprachmenü: klappt ohne Skript auf, hier nur das Zuklappen.
const langMenu = document.querySelector<HTMLDetailsElement>("[data-lang-menu]");
document.addEventListener("click", (e) => {
  if (langMenu?.open && !langMenu.contains(e.target as Node)) langMenu.open = false;
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || !langMenu?.open) return;
  langMenu.open = false;
  langMenu.querySelector("summary")?.focus();
});

// Installationsbefehl aus dem Formular; alles bleibt im Browser.
const builder = document.querySelector<HTMLFormElement>("[data-builder]");
const commandBox = document.querySelector<HTMLElement>("[data-command]");
const commandText = commandBox?.querySelector("code");
if (builder && commandBox && commandText) {
  const problems = JSON.parse(builder.dataset.problems ?? "{}") as Record<Problem, string>;
  const hint = builder.querySelector<HTMLElement>("#builder-problem");
  const extra = builder.querySelector<HTMLElement>("[data-letsencrypt]");
  const copyButton = commandBox.querySelector<HTMLButtonElement>("[data-copy]");
  const update = (): void => {
    const data = new FormData(builder);
    const value = (name: string): string => String(data.get(name) ?? "").trim();
    const choices: Choices = {
      host: value("host"),
      tls: value("tls"),
      email: value("email"),
      ports: Object.fromEntries(portNames.map((n) => [n, value(n)])) as Choices["ports"],
    };
    if (extra) extra.hidden = choices.tls !== "letsencrypt";
    const wrong = check(choices);
    builder.querySelectorAll("input").forEach((i) => i.setAttribute("aria-invalid", String(i.name === wrong?.field)));
    if (hint) {
      hint.hidden = !wrong;
      hint.textContent = wrong ? problems[wrong.problem] : "";
    }
    // Mit falschen Angaben gibt es nichts zu kopieren.
    commandBox.classList.toggle("off", !!wrong);
    if (copyButton) copyButton.disabled = !!wrong;
    commandText.textContent = wrong ? "…" : command(choices, root.lang);
  };
  builder.addEventListener("input", update);
  builder.addEventListener("submit", (e) => e.preventDefault());
  update();
}

// Befehle kopieren
const copiedLabel = document.querySelector<HTMLElement>("[data-copied]")?.dataset.copied ?? "OK";
document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((b) => {
  const label = b.textContent ?? "";
  b.addEventListener("click", async () => {
    const code = b.parentElement?.querySelector("code")?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(code);
      b.textContent = copiedLabel;
      b.classList.add("done");
      window.setTimeout(() => {
        b.textContent = label;
        b.classList.remove("done");
      }, 1600);
    } catch {
      /* Zwischenablage nicht verfügbar (z. B. ohne HTTPS); Text bleibt markierbar. */
    }
  });
});

// Bildschirmfotos vergrößern
const zoom = document.querySelector<HTMLDialogElement>("[data-zoom-dialog]");
const zoomed = zoom?.querySelector("img");
if (zoom && zoomed) {
  document.querySelectorAll<HTMLAnchorElement>("[data-zoom]").forEach((a) =>
    a.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      zoomed.src = a.href;
      zoomed.alt = a.querySelector("img")?.alt ?? "";
      zoom.showModal();
    }),
  );
  zoom.addEventListener("click", (e) => {
    if (e.target === zoom || e.target === zoomed) zoom.close();
  });
}

// Der Vergleich ist lang: auf dem Handy bleibt nur die erste Gruppe aufgeklappt.
if (window.matchMedia("(max-width: 760px)").matches) {
  document.querySelectorAll<HTMLDetailsElement>(".versus-group:not(:first-of-type)").forEach((d) => (d.open = false));
}

// Aufnahmen: laufen nur, solange sie zu sehen sind. Wer Bewegung reduziert, startet sie selbst.
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll<HTMLVideoElement>("[data-clip]").forEach((v) => {
  const button = v.parentElement?.querySelector<HTMLButtonElement>("[data-clip-toggle]");
  let wanted = !calm;
  v.controls = false;
  if (button) {
    button.hidden = false;
    const sync = (): void => {
      button.classList.toggle("is-playing", !v.paused);
      button.setAttribute("aria-label", (v.paused ? button.dataset.play : button.dataset.pause) ?? "");
    };
    v.addEventListener("play", sync);
    v.addEventListener("pause", sync);
    button.addEventListener("click", () => {
      wanted = v.paused;
      if (wanted) void v.play().catch(() => {});
      else v.pause();
    });
  }
  new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) v.pause();
      else if (wanted) void v.play().catch(() => {});
    },
    { threshold: 0.35 },
  ).observe(v);
});

// Abschnitte stehen anfangs auf "content-visibility: auto" (schneller Start). In Ruhepausen
// werden sie einzeln fertig berechnet, vor einem Sprung alle: sonst stimmt das Ziel nicht.
const waiting = [...document.querySelectorAll<HTMLElement>("main > .section")];
const settle = (): void => {
  const next = waiting.shift();
  if (next) next.style.contentVisibility = "visible";
};
const settleAll = (): void => {
  while (waiting.length) settle();
};
const later = (): void => {
  if (!waiting.length) return;
  const step = (): void => {
    settle();
    later();
  };
  if ("requestIdleCallback" in window) requestIdleCallback(step, { timeout: 1500 });
  else setTimeout(step, 60);
};
if (location.hash.length > 1) {
  settleAll();
  document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
} else if (document.readyState === "complete") later();
else window.addEventListener("load", later);
document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", settleAll));
