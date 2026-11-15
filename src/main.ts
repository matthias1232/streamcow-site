import "./style.css";

const root = document.documentElement;
root.classList.add("js");

function applyTheme(theme: "light" | "dark"): void {
  root.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("sf-theme", theme);
  } catch {
    /* Storage kann blockiert sein; die Darstellung funktioniert trotzdem. */
  }
  document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]").forEach((button) => {
    button.setAttribute("aria-pressed", String(root.getAttribute("data-theme") === "dark"));
  });
}

document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]").forEach((button) => {
  const dark = root.getAttribute("data-theme") === "dark";
  button.setAttribute("aria-pressed", String(dark));
  button.addEventListener("click", () => {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });
});

const header = document.querySelector<HTMLElement>(".topbar");
const navToggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");

function closeNav(): void {
  if (!header || !navToggle) return;
  header.classList.remove("nav-open");
  navToggle.setAttribute("aria-expanded", "false");
}

navToggle?.addEventListener("click", () => {
  if (!header) return;
  const open = header.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll<HTMLAnchorElement>("#site-nav a").forEach((link) => {
  link.addEventListener("click", closeNav);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNav();
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealables = document.querySelectorAll<HTMLElement>("[data-reveal], [data-diagram]");
// Nur fuer Aufnahmen/Diagnose: ?noanim=1 zeigt alle Abschnitte ohne Einblendung.
const noAnim = new URLSearchParams(window.location.search).has("noanim");

function reveal(element: HTMLElement): void {
  const delay = Number(element.dataset.revealDelay ?? "0");
  window.setTimeout(() => element.classList.add("is-visible"), delay * 90);
}

if (reduceMotion || noAnim || !("IntersectionObserver" in window)) {
  revealables.forEach((element) => element.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  revealables.forEach((element) => observer.observe(element));

  // Sicherheitsnetz: falls der Beobachter nicht meldet (aeltere Browser,
  // Hintergrund-Tab), erscheint der Inhalt trotzdem.
  window.setTimeout(() => {
    revealables.forEach((element) => {
      const box = element.getBoundingClientRect();
      if (box.top < window.innerHeight) element.classList.add("is-visible");
    });
  }, 1200);
}
