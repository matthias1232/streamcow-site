import "./style.css";
import { startStation } from "./station";
import { startTv } from "./tv";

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

startTv();
startStation();
