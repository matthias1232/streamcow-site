import type { StationStrings } from "./content/types";

const MINUTE = 60_000;
const ROWS = 5;

/** Beispielsender: rechnet aus einer Playlist in Endlosschleife, was gerade läuft und was folgt. */
export function startStation(): void {
  const root = document.querySelector<HTMLElement>("[data-station]");
  const guide = root?.querySelector<HTMLElement>("[data-guide]");
  const button = root?.querySelector<HTMLButtonElement>("[data-tune]");
  const state = root?.querySelector<HTMLElement>("[data-tune-state]");
  if (!root || !guide || !button || !state) return;

  const t = JSON.parse(root.dataset.station ?? "{}") as StationStrings;
  const loop = t.items.reduce((sum, x) => sum + x.minutes, 0) * MINUTE;
  let watching = false;

  function onAir(at: number): { index: number; start: number } {
    let start = at - (at % loop);
    let index = 0;
    while (start + t.items[index]!.minutes * MINUTE <= at) {
      start += t.items[index]!.minutes * MINUTE;
      index += 1;
    }
    return { index, start };
  }

  function draw(): void {
    const at = Date.now();
    let { index, start } = onAir(at);
    const rows: HTMLElement[] = [];
    for (let i = 0; i < ROWS; i += 1) {
      const item = t.items[index]!;
      const row = document.createElement("li");
      const time = document.createElement("time");
      const title = document.createElement("span");
      time.textContent = new Date(start).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
      title.textContent = item.title;
      row.append(time, title);
      if (i === 0) {
        const now = document.createElement("b");
        now.textContent = t.now;
        row.append(now);
        row.className = "on-air";
        row.style.setProperty("--done", `${((at - start) / (item.minutes * MINUTE)) * 100}%`);
      }
      rows.push(row);
      start += item.minutes * MINUTE;
      index = (index + 1) % t.items.length;
    }
    guide!.replaceChildren(...rows);
  }

  button.addEventListener("click", () => {
    watching = !watching;
    const at = Date.now();
    const { index, start } = onAir(at);
    button.textContent = watching ? t.leave : t.watch;
    state.textContent = watching
      ? t.running.replace("{min}", String(Math.floor((at - start) / MINUTE) + 1)).replace("{title}", t.items[index]!.title)
      : t.stopped;
  });

  draw();
  window.setInterval(draw, 30_000);
}
