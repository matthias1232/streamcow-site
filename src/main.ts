import "./style.css";
import { check, checkDisk, command, portNames, proxmoxCommand, serverArgs, type Choices } from "./installer";
import { track } from "./stats";
import type { VmOptions } from "./vm";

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

// Installation: Befehl oder ISO aus dem Formular; alles bleibt im Browser.
const builder = document.querySelector<HTMLFormElement>("[data-builder]");
const commandBox = document.querySelector<HTMLElement>("[data-command]");
const commandText = commandBox?.querySelector("code");
if (builder && commandBox && commandText) {
  const problems = JSON.parse(builder.dataset.problems ?? "{}") as Record<string, string>;
  const hint = builder.querySelector<HTMLElement>("#builder-problem");
  const extra = builder.querySelector<HTMLElement>("[data-letsencrypt]");
  const fixed = builder.querySelector<HTMLElement>("[data-fixed]");
  const noKey = builder.querySelector<HTMLElement>("[data-no-key]");
  const isoButton = document.querySelector<HTMLButtonElement>("[data-iso]");
  let vm: typeof import("./vm") | undefined;
  let iso: File | undefined;

  const value = (name: string): string => String(new FormData(builder).get(name) ?? "").trim();
  const way = (): string => document.querySelector<HTMLInputElement>("[data-ways] :checked")?.value ?? "linux";
  const isVm = (): boolean => way() === "vm";
  const proxmoxBox = document.querySelector<HTMLElement>("[data-proxmox]");
  const choices = (): Choices => ({
    host: value("host"),
    tls: value("tls"),
    email: value("email"),
    ports: Object.fromEntries(portNames.map((n) => [n, value(n)])) as Choices["ports"],
  });
  const vmOptions = (): VmOptions => {
    const manual = value("network") === "fixed";
    return {
      hostname: value("hostname"),
      address: manual ? value("address") || "?" : "", // leer hieße DHCP
      gateway: manual ? value("gateway") : "",
      dns: value("dns"),
      ntp: isVm() ? value("ntp") : "", // im Container stellt Proxmox die Uhr
      timezone: value("timezone"),
      updateHour: value("updateHour"),
      keys: value("keys"),
    };
  };

  const update = (): void => {
    const c = choices();
    if (extra) extra.hidden = c.tls !== "letsencrypt";
    if (fixed) fixed.hidden = value("network") !== "fixed";
    if (noKey) noKey.hidden = !!value("keys");
    const wrong = (way() !== "linux" && vm?.checkVm(vmOptions())) || (way() === "lxc" && checkDisk(value("disk"))) || check(c);
    builder.querySelectorAll<HTMLInputElement>("input, textarea").forEach((i) => i.setAttribute("aria-invalid", String(i.name === wrong?.field)));
    if (hint) {
      hint.hidden = !wrong;
      hint.textContent = wrong ? (problems[wrong.problem] ?? "") : "";
    }
    // Mit falschen Angaben gibt es nichts zu kopieren oder zu laden.
    for (const box of [commandBox, proxmoxBox]) {
      box?.classList.toggle("off", !!wrong);
      const copy = box?.querySelector<HTMLButtonElement>("[data-copy]");
      if (copy) copy.disabled = !!wrong;
    }
    if (isoButton) isoButton.disabled = !!wrong || !vm || !iso;
    commandText.textContent = wrong ? "…" : command(c, root.lang, commandBox.dataset.command ?? "");
    const proxmoxText = proxmoxBox?.querySelector("code");
    if (proxmoxBox && proxmoxText)
      proxmoxText.textContent = wrong ? "…" : proxmoxCommand(c, { ...vmOptions(), disk: value("disk") }, root.lang, proxmoxBox.dataset.proxmox ?? "");
  };
  builder.addEventListener("input", update);
  builder.addEventListener("submit", (e) => e.preventDefault());

  // Zeitzonen kennt der Browser selbst, auch die eigene.
  const zones = builder.querySelector<HTMLSelectElement>("[name=timezone]");
  if (zones) {
    const own = Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Berlin";
    const all = new Set([...Intl.supportedValuesOf("timeZone"), "UTC", own]);
    zones.replaceChildren(...[...all].sort().map((z) => new Option(z, z, z === own, z === own)));
  }

  document.querySelector("[data-ways]")?.addEventListener("change", async () => {
    update();
    track({ vm: "Weg: fertige VM", lxc: "Weg: Proxmox-Container" }[way()] ?? "Weg: eigenes Linux");
    if (way() === "linux" || vm) return;
    vm = await import("./vm");
    update();
  });

  // .pub-Dateien an die eingetragenen Schlüssel anhängen
  const keys = builder.querySelector<HTMLTextAreaElement>("[name=keys]");
  const keyFile = builder.querySelector<HTMLInputElement>("[data-keys-file]");
  keyFile?.addEventListener("change", async () => {
    if (!keys) return;
    for (const f of keyFile.files ?? []) {
      const text = f.size < 100_000 ? (await f.text()).trim() : "?";
      // Einen privaten Schlüssel gar nicht erst ins Feld übernehmen, nur die Warnung zeigen.
      keys.value = [keys.value.trim(), /PRIVATE KEY/.test(text) ? "PRIVATE KEY" : text].filter(Boolean).join("\n");
    }
    keyFile.value = "";
    update();
  });

  document.querySelectorAll<HTMLAnchorElement>("[data-original]").forEach((a) =>
    a.addEventListener("click", () => track(`ISO geladen: ${a.dataset.original === "streamcow-vm-arm" ? "ARM" : "Intel/AMD"}`)),
  );
  const isoFile = document.querySelector<HTMLInputElement>("[data-iso-file]");
  if (isoButton && isoFile) {
    const status = document.querySelector<HTMLElement>("[data-iso-status]");
    const texts = JSON.parse(isoButton.dataset.say ?? "{}") as Record<string, string>;
    const say = (what: string, name = ""): void => {
      if (status) status.textContent = (texts[what] ?? "").replace("{name}", () => name);
    };
    isoFile.addEventListener("change", async () => {
      const chosen = isoFile.files?.[0];
      isoFile.value = ""; // dieselbe Datei lässt sich nach dem Ende des Downloads noch einmal wählen
      if (!vm || !chosen) return;
      iso = undefined;
      update();
      const wrong = await vm.checkIso(chosen);
      if (!wrong) iso = chosen;
      say(wrong ?? "chosen", chosen.name);
      update();
    });
    isoButton.addEventListener("click", async () => {
      if (!vm || !iso) return;
      const options = vmOptions();
      try {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(await vm.buildIso(iso, options, serverArgs(choices(), root.lang)));
        // Nicht wie das Original: Sonst liegen zwei gleich benannte Dateien im Ordner.
        link.download = `${options.hostname}-ready.iso`;
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(link.href), 3_600_000);
        say("ready", link.download);
        track("ISO mit Angaben erstellt");
      } catch {
        iso = undefined; // Datei verschoben oder gelöscht
        say("failed");
      }
      update();
    });
  }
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
      if (b.closest("[data-command], [data-installer]")) track("Installationsbefehl kopiert");
      if (b.closest("[data-proxmox]")) track("Proxmox-Befehl kopiert");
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

// Doku: Kapitelliste am Handy zugeklappt, ohne Skript bleibt sie offen.
const docsMenu = document.querySelector<HTMLDetailsElement>("[data-docs-menu]");
if (docsMenu) {
  const wide = matchMedia("(min-width: 961px)");
  const fit = (): void => {
    docsMenu.open = wide.matches;
  };
  wide.addEventListener("change", fit);
  fit();
}
