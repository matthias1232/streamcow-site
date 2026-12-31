/**
 * Baut den Installationsbefehl. Läuft beim Bauen der Seite (Startwert) und im Browser (Formular).
 * Nichts wird übertragen. Optionen und Regeln wie in install.sh (Repo streamcow).
 */
/** Festes Release: Nur dort zählt GitHub die Downloads (streamcow: tools/install-release.sh). */
export const installUrl = "https://github.com/matthias1232/streamcow/releases/download/install/install.sh";
/** Zum Ansehen, zählt nicht mit */
export const sourceUrl = "https://github.com/matthias1232/streamcow/blob/main/install.sh";

/** Ports: Feldname = Option von install.sh. */
export const ports = { port: 443, "admin-port": 8443, "telerising-port": 5000, "easyepg-port": 4000 } as const;
export type PortName = keyof typeof ports;
export const portNames = Object.keys(ports) as PortName[];

export interface Choices {
  host: string;
  tls: string;
  email: string;
  ports: Record<PortName, string>;
}
export type Problem = "host" | "domain" | "email" | "port" | "twice" | "reserved";

/** Datenbank, Backend, Telerising, easyEPG und Caddy, nur intern. */
const internal = [2019, 4001, 5001, 5433, 8248, 8249];

/** Fehler mit dem betroffenen Feld, sonst null. Nur geprüfte Zeichen landen im Befehl. */
export function check(c: Choices): { field: string; problem: Problem } | null {
  if (c.host && !/^[a-z0-9]([a-z0-9.-]{0,251}[a-z0-9])?$/i.test(c.host)) return { field: "host", problem: "host" };
  if (c.tls === "letsencrypt") {
    if (!/^([a-z0-9-]+\.)+[a-z][a-z0-9-]+$/i.test(c.host)) return { field: "host", problem: "domain" };
    if (c.email && !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(c.email)) return { field: "email", problem: "email" };
  }
  const seen = new Set<number>();
  for (const name of portNames) {
    const n = Number(c.ports[name]);
    if (!/^[1-9][0-9]{0,4}$/.test(c.ports[name]) || n > 65535) return { field: name, problem: "port" };
    if (internal.includes(n)) return { field: name, problem: "reserved" };
    if (seen.has(n)) return { field: name, problem: "twice" };
    seen.add(n);
  }
  return null;
}

/** Optionen für install.sh, nur was vom Standard abweicht. */
export function serverArgs(c: Choices | null, lang: string): string[] {
  const args: string[] = [];
  if (c) {
    if (c.host) args.push("--host", c.host);
    if (c.tls === "letsencrypt") {
      args.push("--tls", "letsencrypt");
      if (c.email) args.push("--email", c.email);
    }
    for (const name of portNames) if (Number(c.ports[name]) !== ports[name]) args.push(`--${name}`, c.ports[name]);
  }
  if (lang === "de") args.push("--lang", "de");
  return args;
}

export function command(c: Choices | null, lang: string, from: string): string {
  const args = serverArgs(c, lang);
  return `curl -fsSL ${from} | sudo sh${args.length ? ` -s -- ${args.join(" ")}` : ""}`;
}
