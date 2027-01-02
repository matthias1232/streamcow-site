/**
 * Baut den Installationsbefehl. Läuft beim Bauen der Seite (Startwert) und im Browser (Formular).
 * Nichts wird übertragen. Optionen und Regeln wie in install.sh (Repo streamcow).
 */
/** Festes Release: Nur dort zählt GitHub die Downloads (streamcow: tools/install-release.sh). */
export const installUrl = "https://github.com/matthias1232/streamcow/releases/download/install/install.sh";
/** Legt auf dem Proxmox-Host den Container an, liegt als Datei neben den Templates (release.ts) */
export const proxmoxSourceUrl = "https://github.com/matthias1232/streamcow/blob/main/lxc/proxmox.sh";
/** Zum Ansehen, zählt nicht mit */
export const sourceUrl = "https://github.com/matthias1232/streamcow/blob/main/install.sh";

/** Sichern und zurückspielen mit install.sh, auf Linux und in der fertigen VM. Leerzeile = eigener Kasten. */
export const backupLines = `curl -fsSL ${installUrl} | sudo sh -s -- --backup /root/streamcow.tar.gz\n\ncurl -fsSL ${installUrl} | sudo sh -s -- --restore /root/streamcow.tar.gz`;
export const vmBackupLines = "sudo sh /var/lib/streamcow-install.sh --backup /root/streamcow.tar.gz\n\nsudo sh /var/lib/streamcow-install.sh --restore /root/streamcow.tar.gz --overwrite";

/** Ports: Feldname = Option von install.sh. */
export const ports = { port: 443, "admin-port": 8443, "telerising-port": 5000, "easyepg-port": 4000 } as const;
export type PortName = keyof typeof ports;
export const portNames = Object.keys(ports) as PortName[];

/** Platte des Containers in GB */
export const diskDefault = 32;

/** Was Proxmox beim Anlegen einstellt; geprüft mit checkVm (src/coreos/iso.ts) und checkDisk. */
export interface Container {
  hostname: string;
  address: string;
  gateway: string;
  dns: string;
  timezone: string;
  updateHour: string;
  keys: string;
  disk: string;
}

export interface Choices {
  host: string;
  tls: string;
  email: string;
  ports: Record<PortName, string>;
}
export type Problem =
  | "host" | "domain" | "email" | "port" | "twice" | "reserved" | "disk" | "needHost" | "path" | "user" | "password" | "access";

/** Anbieter, die ohne Konto laufen (install.sh --providers) */
export const freeProviders = { orfon: "ORF ON", teleboych: "Teleboy", yalloch: "Yallo" } as const;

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
export function serverArgs(c: Choices | null, lang: string, providers: string[] = [], engine = "docker"): string[] {
  const args: string[] = [];
  if (c) {
    if (c.host) args.push("--host", c.host);
    if (c.tls === "letsencrypt") {
      args.push("--tls", "letsencrypt");
      if (c.email) args.push("--email", c.email);
    }
    for (const name of portNames) if (Number(c.ports[name]) !== ports[name]) args.push(`--${name}`, c.ports[name]);
  }
  if (providers.length) args.push("--providers", providers.join(","));
  if (engine !== "docker") args.push("--engine", engine);
  if (lang === "de") args.push("--lang", "de");
  return args;
}

export function command(c: Choices | null, lang: string, from: string, providers: string[] = [], engine = "docker"): string {
  const args = serverArgs(c, lang, providers, engine);
  return `curl -fsSL ${from} | sudo sh${args.length ? ` -s -- ${args.join(" ")}` : ""}`;
}

export const checkDisk = (disk: string): { field: string; problem: Problem } | null =>
  /^[1-9][0-9]{0,4}$/.test(disk) && Number(disk) >= 20 ? null : { field: "disk", problem: "disk" };

/** Für die Shell, auch mit Leer- und Anführungszeichen im Kommentar eines Schlüssels. */
const quote = (s: string): string => (/^[A-Za-z0-9@._%+/:-]+$/.test(s) ? s : `'${s.replaceAll("'", "'\\''")}'`);

/** Befehl für die Shell des Proxmox-Hosts. Optionen wie in lxc/proxmox.sh, nur was vom Standard abweicht. */
export function proxmoxCommand(c: Choices | null, box: Container | null, lang: string, from: string, providers: string[] = []): string {
  const args: string[] = [];
  if (box) {
    if (box.hostname !== "streamcow") args.push("--hostname", box.hostname);
    if (box.address) args.push("--ip", box.address, "--gateway", box.gateway);
    const dns = box.dns.split(/[\s,;]+/).filter(Boolean);
    if (dns.length) args.push("--dns", dns.join(","));
    if (Number(box.disk) !== diskDefault) args.push("--disk", box.disk);
    args.push("--timezone", box.timezone);
    if (Number(box.updateHour) !== 3) args.push("--update-hour", box.updateHour);
    for (const key of new Set(box.keys.split(/\r?\n/).map((l) => l.trim()))) if (key && !key.startsWith("#")) args.push("--ssh-key", key);
  }
  args.push(...serverArgs(c, lang, providers));
  return `curl -fsSL ${from} | bash${args.length ? ` -s -- ${args.map(quote).join(" ")}` : ""}`;
}
