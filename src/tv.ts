import type { Channel, DemoStrings } from "./content/types";

interface TvData {
  base: string;
  channels: Channel[];
  sources: string[];
  strings: DemoStrings;
}

const REWIND_MAX = 40;

/** Nachgestellter Fernseher: Umschalten, Zurückspulen, Videotext und Quellenausfall. */
export function startTv(): void {
  const found = document.querySelector<HTMLElement>("[data-tv]");
  if (!found) return;
  const root = found;
  const { base, channels, sources, strings: t } = JSON.parse(root.dataset.tv ?? "{}") as TvData;
  const el = <T extends HTMLElement>(sel: string): T => root.querySelector<T>(sel)!;

  const screen = el("[data-screen]");
  const pic = el<HTMLImageElement>("[data-pic]");
  const noise = el<HTMLCanvasElement>("[data-noise]");
  const big = el("[data-big]");
  const message = el("[data-message]");
  const teletext = el("[data-teletext]");
  const log = el("[data-log]");
  const textKey = el<HTMLButtonElement>('[data-act="text"]');
  const plugs = [...root.querySelectorAll<HTMLButtonElement>("[data-source]")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const plugged = sources.map(() => true);
  let current = 0;
  /** Gewählte Nummer ohne Sender (z. B. 404), sonst null. */
  let missing: number | null = null;
  let behind = 0;
  let typed = "";
  let typeTimer = 0;
  let noiseTimer = 0;
  let bigTimer = 0;

  const active = (): number => plugged.indexOf(true);
  const fill = (text: string, values: Record<string, string | number>): string =>
    text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ""));

  function drawNoise(): void {
    const ctx = noise.getContext("2d");
    if (!ctx) return;
    const image = ctx.createImageData(noise.width, noise.height);
    for (let i = 0; i < image.data.length; i += 4) {
      const v = Math.random() * 190;
      image.data[i] = v;
      image.data[i + 1] = v;
      image.data[i + 2] = v * 1.1;
      image.data[i + 3] = 255;
    }
    ctx.putImageData(image, 0, 0);
  }

  /** Rauschen: kurz beim Umschalten, dauerhaft ohne Bild. Bei reduzierter Bewegung ein Standbild. */
  function showNoise(ms: number): void {
    window.clearInterval(noiseTimer);
    const hold = ms === Infinity;
    if (!hold && calm.matches) {
      screen.classList.remove("is-noisy");
      return;
    }
    screen.classList.add("is-noisy");
    drawNoise();
    if (calm.matches) return;
    const end = performance.now() + ms;
    noiseTimer = window.setInterval(() => {
      if (performance.now() >= end) {
        window.clearInterval(noiseTimer);
        screen.classList.remove("is-noisy");
      } else if (!document.hidden) {
        drawNoise();
      }
    }, 70);
  }

  function flash(text: string): void {
    window.clearTimeout(bigTimer);
    big.textContent = text;
    bigTimer = window.setTimeout(() => (big.textContent = ""), 1400);
  }

  function render(): void {
    const ch = channels[current]!;
    const source = active();
    const dark = missing !== null || source < 0;
    if (!pic.src.endsWith(`/${ch.img}.webp`)) pic.src = `${base}img/${ch.img}.webp`;
    pic.alt = dark ? "" : ch.alt;
    el("[data-no]").textContent = String(current + 1);
    el("[data-name]").textContent = ch.name;
    el("[data-show]").textContent = ch.show;
    const when = el("[data-when]");
    when.textContent = behind ? fill(t.ago, { n: behind }) : t.live;
    when.classList.toggle("is-behind", behind > 0);
    el("[data-progress]").style.width = `${70 - behind * 1.6}%`;
    el("[data-banner]").hidden = dark || !teletext.hidden;
    message.hidden = !dark;
    if (dark) {
      const [title, hint] =
        source < 0
          ? [t.allDown, t.allDownHint]
          : missing === 404
            ? [t.notFound, t.notFoundHint]
            : [fill(t.noSignal, { n: missing ?? 0 }), t.noSignalHint];
      message.querySelector("strong")!.textContent = title;
      message.querySelector("span")!.textContent = hint;
    }
    plugs.forEach((b, i) => {
      b.setAttribute("aria-checked", String(plugged[i]));
      b.classList.toggle("is-active", i === source);
      b.querySelector(".plug-state")!.textContent = !plugged[i] ? t.unplugged : i === source ? t.playing : t.connected;
    });
  }

  function showClock(): void {
    el("[data-clock]").textContent = new Date().toLocaleTimeString("de-DE");
  }

  function setText(on: boolean): void {
    teletext.hidden = !on;
    if (on) showClock();
    el("[data-banner]").hidden = on || !watchable();
    textKey.setAttribute("aria-pressed", String(on));
  }

  function tune(n: number): void {
    setText(false);
    behind = 0;
    flash(String(n));
    if (n >= 1 && n <= channels.length) {
      current = n - 1;
      missing = null;
      const ch = channels[current]!;
      const s = active();
      render();
      showNoise(s < 0 ? Infinity : 260);
      log.textContent = s < 0 ? t.allDown : fill(t.switched, { n, name: ch.name, show: ch.show, source: sources[s]! });
    } else {
      missing = n;
      render();
      showNoise(Infinity);
      log.textContent = n === 404 ? t.notFound : `${fill(t.noSignal, { n })}: ${t.noSignalHint}`;
      if (n === 404) moo();
    }
  }

  function digit(d: string): void {
    window.clearTimeout(typeTimer);
    typed += d;
    flash(typed.padEnd(3, "–"));
    const commit = (): void => {
      const n = Number(typed);
      typed = "";
      tune(n);
    };
    if (typed.length === 3) commit();
    else typeTimer = window.setTimeout(commit, 1100);
  }

  function togglePlug(i: number): void {
    const before = active();
    plugged[i] = !plugged[i];
    const now = active();
    render();
    if (now < 0) showNoise(Infinity);
    else if (missing === null && now !== before) showNoise(420);
    if (now < 0) log.textContent = `${t.allDown}. ${t.allDownHint}`;
    else if (!plugged[i] && i === before) log.textContent = fill(t.down, { a: sources[i]!, b: sources[now]! });
    else log.textContent = plugged[i] ? fill(t.up, { a: sources[i]! }) : `${sources[i]}: ${t.unplugged}`;
  }

  /** Ein synthetisches Muh, nur nach Tastendruck auf Kanal 404. */
  function moo(): void {
    try {
      const ctx = new AudioContext();
      const start = ctx.currentTime + 0.05;
      const voice = ctx.createOscillator();
      const throat = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      voice.type = "sawtooth";
      voice.frequency.setValueAtTime(105, start);
      voice.frequency.linearRampToValueAtTime(160, start + 0.35);
      voice.frequency.linearRampToValueAtTime(140, start + 1);
      voice.frequency.linearRampToValueAtTime(92, start + 1.5);
      throat.type = "lowpass";
      throat.Q.value = 5;
      throat.frequency.setValueAtTime(220, start);
      throat.frequency.linearRampToValueAtTime(680, start + 0.45);
      throat.frequency.linearRampToValueAtTime(320, start + 1.5);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.16, start + 0.18);
      gain.gain.setValueAtTime(0.16, start + 1);
      gain.gain.linearRampToValueAtTime(0, start + 1.55);
      voice.connect(throat).connect(gain).connect(ctx.destination);
      voice.start(start);
      voice.stop(start + 1.6);
      voice.onended = () => void ctx.close();
    } catch {
      /* Kein Ton verfügbar: die Meldung auf dem Schirm genügt. */
    }
  }

  const watchable = (): boolean => missing === null && active() >= 0;
  const actions: Record<string, () => void> = {
    up: () => tune(((current + 1) % channels.length) + 1),
    down: () => tune(((current + channels.length - 1) % channels.length) + 1),
    text: () => setText(teletext.hidden),
    back: () => {
      if (!watchable()) return;
      behind = Math.min(behind + 10, REWIND_MAX);
      flash("◀◀");
      render();
      log.textContent = fill(t.ago, { n: behind });
    },
    live: () => {
      setText(false);
      if (missing !== null) return tune(current + 1);
      behind = 0;
      render();
      log.textContent = t.live;
    },
  };

  root.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>("button");
    if (!b) return;
    if (b.dataset.digit) digit(b.dataset.digit);
    else if (b.dataset.act) actions[b.dataset.act]?.();
    else if (b.dataset.source) togglePlug(Number(b.dataset.source));
  });
  root.querySelector(".remote")?.addEventListener("keydown", (e) => {
    const ev = e as KeyboardEvent;
    if (/^\d$/.test(ev.key) && !ev.ctrlKey && !ev.metaKey && !ev.altKey) digit(ev.key);
  });

  window.setInterval(() => {
    if (!teletext.hidden) showClock();
  }, 1000);

  // Übrige Senderbilder laden, sobald der Fernseher in die Nähe kommt: Umschalten ohne Lücke.
  new IntersectionObserver(
    (entries, seen) => {
      if (!entries.some((x) => x.isIntersecting)) return;
      seen.disconnect();
      channels.slice(1).forEach((ch) => (new Image().src = `${base}img/${ch.img}.webp`));
    },
    { rootMargin: "300px" },
  ).observe(screen);

  render();
}
