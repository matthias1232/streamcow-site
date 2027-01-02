/**
 * Baut die Compose-Datei samt Schlüsseln und Befehlen und die Dateien für die unbeaufsichtigte
 * Installation von Linux. Läuft beim Bauen der Seite (Beispiel ohne Skript) und im Browser.
 * Nichts wird übertragen. Die Dienste entsprechen docker-compose.yml im Repo streamcow (npm run check).
 */
import { installUrl, serverArgs, type Choices } from "./installer";

const image = "ghcr.io/matthias1232/streamcow";

export type Engine = "docker" | "podman";
export interface ComposeOptions {
  engine: Engine;
  timezone: string;
  /** Ordner der Compose-Datei */
  dir: string;
  /** Leer = Volumes, sonst der Ordner für alle Daten */
  data: string;
  /** Leer = bei den übrigen Daten */
  recordings: string;
  /** Leer = Schlüssel direkt in der Compose-Datei */
  envFile: string;
}
export const composeDefaults: ComposeOptions = {
  engine: "docker", timezone: "Europe/Berlin", dir: "/opt/streamcow", data: "", recordings: "", envFile: "/opt/streamcow/streamcow.env",
};

/** Zufallswerte aus dem Browser, hexadezimal wie in install.sh */
export interface Secrets {
  db: string;
  key: string;
}
export function newSecrets(): Secrets {
  const hex = (n: number) => [...crypto.getRandomValues(new Uint8Array(n))].map((b) => b.toString(16).padStart(2, "0")).join("");
  return { db: hex(24), key: hex(48) };
}
/** Nur zum Ansehen, solange der Browser noch keine eigenen erzeugt hat */
export const sampleSecrets: Secrets = { db: "…", key: "…" };
export const sampleHost = "192.168.1.10";

const pathRule = /^\/[A-Za-z0-9._-]+(\/[A-Za-z0-9._-]+)*$/;
/** Ordner des Systems, in denen nichts von StreamCow liegen darf */
const system = /^\/(bin|boot|dev|etc|lib|lib64|proc|root|run|sbin|sys|tmp|usr|var|opt|home|srv|mnt|media)$/;
const safe = (p: string): boolean => pathRule.test(p) && !p.split("/").some((x) => x === "." || x === "..") && !system.test(p);

export function checkCompose(o: ComposeOptions, host: string): { field: string; problem: "path" | "needHost" } | null {
  for (const field of ["dir", "data", "recordings", "envFile"] as const)
    if ((o[field] || field === "dir") && !safe(o[field])) return { field, problem: "path" };
  return host ? null : { field: "host", problem: "needHost" };
}

const secretLines = (s: Secrets): [string, string][] => [
  ["POSTGRES_PASSWORD", s.db],
  ["STREAMCOW_DATABASE_URL", `postgresql+asyncpg://streamcow:${s.db}@127.0.0.1:5433/streamcow`],
  ["STREAMCOW_SECRET_KEY", s.key],
];

export function composeFile(c: Choices, o: ComposeOptions, s: Secrets, providers: string[]): string {
  const where = (name: string) => (o.data ? `${o.data}/${name}` : name);
  // :z erlaubt den Zugriff unter SELinux (Fedora, RHEL), sonst ohne Wirkung
  const mount = (name: string, to: string) => `      - ${where(name)}:${to}${o.data ? ":z" : ""}\n`;
  const env = (list: [string, string][]) => list.map(([k, v]) => `      ${k}: ${JSON.stringify(v)}\n`).join("");
  const [db, url, key] = secretLines(s) as [[string, string], [string, string], [string, string]];
  const file = o.envFile ? `    env_file:\n      - ${o.envFile}\n` : "";
  const named = o.data ? ["addons"] : ["db", "data", "front", "addons", "telerising", "easyepg", "caddy"];
  return `name: streamcow

services:
  db:
    image: docker.io/library/postgres:16-alpine
    container_name: streamcow-db
    restart: always
    network_mode: host
    command: postgres -c listen_addresses=127.0.0.1 -c port=5433
${file}    environment:
      POSTGRES_DB: streamcow
      POSTGRES_USER: streamcow
${o.envFile ? "" : env([db])}    volumes:
${mount("db", "/var/lib/postgresql/data")}    healthcheck:
      test: ["CMD-SHELL", "pg_isready -h 127.0.0.1 -p 5433 -U streamcow"]
      interval: 10s
      retries: 10

  app:
    image: ${image}:latest
    container_name: streamcow-app
    restart: always
    network_mode: host
    depends_on:
      db:
        condition: service_healthy
${file}    environment:
${o.envFile ? "" : env([url, key])}${env([
    ["STREAMCOW_PUBLIC_HOST", c.host],
    ["STREAMCOW_DEVICE_PORT", c.ports.port],
    ["STREAMCOW_ADMIN_PORT", c.ports["admin-port"]],
    ["STREAMCOW_TELERISING_PORT", c.ports["telerising-port"]],
    ["STREAMCOW_EASYEPG_PORT", c.ports["easyepg-port"]],
    ["STREAMCOW_TLS", c.tls],
    ...(c.tls === "letsencrypt" && c.email ? [["STREAMCOW_ACME_EMAIL", c.email] as [string, string]] : []),
    ...(providers.length ? [["STREAMCOW_PROVIDERS", providers.join(",")] as [string, string]] : []),
    ["STREAMCOW_FRONT_DIR", "/front"],
    ["STREAMCOW_COOKIE_SECURE", "1"],
    ["STREAMCOW_DVR_IN_WEB", "1"],
    ["TZ", o.timezone],
  ])}    volumes:
${mount("data", "/data")}${o.recordings ? `      - ${o.recordings}:/data/dvr:z\n` : ""}${mount("front", "/front")}      - addons:/run/addons

  addons:
    image: ${image}:latest
    container_name: streamcow-addons
    restart: always
    user: "0"
    command: ["python", "-m", "streamcow.addons.supervisor"]
    depends_on:
      - app
    ports:
      - "127.0.0.1:5001:5000"
      - "127.0.0.1:4001:4000"
    environment:
${env([["TZ", o.timezone]])}    volumes:
      - addons:/run/addons
${mount("telerising", "/telerising")}${mount("easyepg", "/easyepg")}
  front:
    image: docker.io/library/caddy:2-alpine
    container_name: streamcow-front
    restart: always
    network_mode: host
    depends_on:
      - app
    command: ["sh", "-c", "chown 1000:1000 /front; until [ -s /front/Caddyfile ]; do sleep 1; done; exec caddy run --config /front/Caddyfile --adapter caddyfile"]
    volumes:
${mount("front", "/front")}${mount("caddy", "/data")}
volumes:
${named.map((n) => `  ${n}:\n`).join("")}`;
}

export const envText = (s: Secrets): string => secretLines(s).map(([k, v]) => `${k}=${v}\n`).join("");

const compose = (o: ComposeOptions): string => (o.engine === "podman" ? "podman-compose" : "docker compose");
const folderOf = (path: string): string => path.slice(0, path.lastIndexOf("/")) || "/";

/** Ordner anlegen, Dateien einfügen, starten. Der Server schreibt als Benutzer 1000. */
export function startCommands(o: ComposeOptions): string {
  const folders = [...new Set([o.dir, ...(o.envFile ? [folderOf(o.envFile)] : [])])];
  const own = [...(o.data ? [`${o.data}/data`, `${o.data}/front`] : []), ...(o.recordings ? [o.recordings] : [])];
  return [
    `sudo mkdir -p ${folders.join(" ")}`,
    ...(o.data ? [`sudo mkdir -p ${["db", "telerising", "easyepg", "caddy"].map((n) => `${o.data}/${n}`).join(" ")}`] : []),
    ...(own.length ? [`sudo install -d -o 1000 -g 1000 ${own.join(" ")}`] : []),
    `sudo nano ${o.dir}/compose.yaml`,
    ...(o.envFile ? [`sudo nano ${o.envFile}`] : []),
    `sudo chmod 600 ${o.dir}/compose.yaml${o.envFile ? ` ${o.envFile}` : ""}`,
    `cd ${o.dir} && sudo ${compose(o)} up -d`,
    ...(o.engine === "podman" ? ["sudo systemctl enable podman-restart.service"] : []),
  ].join("\n");
}

export const updateCommands = (o: ComposeOptions): string =>
  o.engine === "podman"
    ? `cd ${o.dir}\nsudo podman-compose pull\nsudo podman-compose down\nsudo podman-compose up -d`
    : `cd ${o.dir}\nsudo docker compose pull\nsudo docker compose up -d`;

const psql = (tool: string): string => `${tool} -U streamcow -h 127.0.0.1 -p 5433`;
const packer = (o: ComposeOptions, from: string[]): string =>
  `sudo ${o.engine} run --rm --user 0 --network none ${from.map((n) => `--volumes-from streamcow-${n}`).join(" ")} -v ${o.dir}/backup:/backup:z --entrypoint tar ${image}`;

export function backupCommands(o: ComposeOptions): string {
  return [
    `cd ${o.dir} && sudo mkdir -p -m 700 backup`,
    `sudo cp compose.yaml${o.envFile ? ` ${o.envFile}` : ""} backup/`,
    `sudo sh -c '${o.engine} exec streamcow-db ${psql("pg_dump")} streamcow > backup/database.sql'`,
    `sudo ${o.engine} pause streamcow-addons`,
    `${packer(o, ["app", "addons"])} -czf /backup/data.tar.gz --exclude=data/dvr --exclude=data/live --exclude=data/plex_live -C / data front telerising easyepg`,
    `sudo ${o.engine} unpause streamcow-addons`,
    `${packer(o, ["front"])} -czf /backup/caddy.tar.gz -C / data`,
  ].join("\n");
}

/** Auf demselben oder einem neuen Rechner, dort liegt der Ordner backup schon neben der Compose-Datei. */
export function restoreCommands(o: ComposeOptions): string {
  const own = [...(o.data ? [`${o.data}/data`, `${o.data}/front`] : []), ...(o.recordings ? [o.recordings] : [])];
  return [
    ...(o.data ? [`sudo mkdir -p ${["db", "telerising", "easyepg", "caddy"].map((n) => `${o.data}/${n}`).join(" ")}`] : []),
    ...(own.length ? [`sudo install -d -o 1000 -g 1000 ${own.join(" ")}`] : []),
    `cd ${o.dir} && sudo cp backup/compose.yaml .`,
    ...(o.envFile ? [`sudo mkdir -p ${folderOf(o.envFile)} && sudo cp backup/${o.envFile.split("/").pop()} ${o.envFile}`] : []),
    `sudo ${compose(o)} up -d`,
    `sudo ${o.engine} stop streamcow-front streamcow-addons streamcow-app`,
    `sudo ${o.engine} exec streamcow-db ${psql("dropdb")} --if-exists --force streamcow`,
    `sudo ${o.engine} exec streamcow-db ${psql("createdb")} streamcow`,
    `sudo sh -c '${o.engine} exec -i streamcow-db ${psql("psql")} -q streamcow < backup/database.sql > /dev/null'`,
    `${packer(o, ["app", "addons"])} -xpzf /backup/data.tar.gz -C /`,
    `${packer(o, ["front"])} -xpzf /backup/caddy.tar.gz -C /`,
    `sudo ${o.engine} start streamcow-app streamcow-addons streamcow-front`,
  ].join("\n");
}

// ---------------------------------------------------------------- Linux unbeaufsichtigt

/** cloud: cloud-init (VPS, Cloud-Images), ubuntu: Autoinstall, rhel: Kickstart für RHEL, AlmaLinux, Rocky Linux */
export type System = "ubuntu" | "rhel" | "cloud";
export interface SetupOptions {
  system: System;
  engine: Engine;
  hostname: string;
  /** Leer = DHCP, sonst mit Präfix */
  address: string;
  gateway: string;
  dns: string;
  timezone: string;
  /** Tastatur und Sprache: de, at, ch, us, gb, es */
  keyboard: string;
  user: string;
  password: string;
  keys: string;
}

export const keyboards: Record<string, { locale: string; layout: string }> = {
  de: { locale: "de_DE.UTF-8", layout: "de" },
  at: { locale: "de_AT.UTF-8", layout: "at" },
  ch: { locale: "de_CH.UTF-8", layout: "ch" },
  us: { locale: "en_US.UTF-8", layout: "us" },
  gb: { locale: "en_GB.UTF-8", layout: "gb" },
  es: { locale: "es_ES.UTF-8", layout: "es" },
};

const taken = /^(root|admin|daemon|bin|sys|sync|games|man|lp|mail|news|uucp|proxy|backup|list|irc|nobody|adm|ftp|operator|halt|shutdown|sshd|postgres|docker|wheel|sudo|users|default)$/;
/** Name, Passwort und Zugang; Netzwerk und Schlüssel prüft checkVm (src/coreos/iso.ts). */
export function checkSetup(o: SetupOptions): { field: string; problem: "user" | "password" | "access" } | null {
  if (!/^[a-z][a-z0-9_-]{0,30}$/.test(o.user) || taken.test(o.user)) return { field: "user", problem: "user" };
  // Nur druckbare ASCII-Zeichen: Die Datei landet in drei verschiedenen Formaten.
  if (o.password && !/^[!#-&(-[\]-~]{8,64}$/.test(o.password)) return { field: "password", problem: "password" };
  return o.password || keyLines(o.keys).length ? null : { field: "password", problem: "access" };
}

const keyLines = (keys: string): string[] => [...new Set(keys.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#")))];
const dnsList = (dns: string): string[] => dns.split(/[\s,;]+/).filter(Boolean);
const indent = (text: string, n: number): string => text.replace(/^(?=.)/gm, " ".repeat(n));

/** Läuft beim ersten Start, bis es geklappt hat: auch wenn das Internet erst später da ist. */
function firstBoot(args: string[]): { script: string; unit: string } {
  return {
    script: `#!/bin/sh
# ${"StreamCow: https://streamcow.org"}
umask 077
log=/root/streamcow-install.log
echo "StreamCow is being installed, this takes a few minutes ..." >/dev/tty1
{
  curl -fsSL ${installUrl} -o /root/streamcow-install.sh && sh /root/streamcow-install.sh${args.map((a) => ` ${a}`).join("")}
} >"$log.new" 2>&1
code=$?
cat "$log.new" >>"$log"
tail -n 20 "$log.new" >/dev/tty1
rm -f "$log.new"
# 75: installed, but a newer kernel has to start first
[ "$code" != 75 ] || systemctl reboot
[ "$code" = 0 ] || exit "$code"
touch /var/lib/streamcow-setup.done
`,
    unit: `[Unit]
Description=Install StreamCow
Wants=network-online.target
After=network-online.target
ConditionPathExists=!/var/lib/streamcow-setup.done
StartLimitIntervalSec=0

[Service]
Type=oneshot
Environment=HOME=/root
ExecStart=/usr/local/sbin/streamcow-setup
TimeoutStartSec=infinity
Restart=on-failure
RestartSec=30

[Install]
WantedBy=multi-user.target
`,
  };
}

/** Netzwerk im Format von Netplan und cloud-init */
function netplan(o: SetupOptions): string {
  const dns = dnsList(o.dns);
  return `version: 2
ethernets:
  lan:
    match:
      name: "e*"
${o.address ? `    addresses: [${o.address}]\n    routes:\n      - to: 0.0.0.0/0\n        via: ${o.gateway}\n` : "    dhcp4: true\n"}${
    dns.length ? `${o.address ? "" : "    dhcp4-overrides:\n      use-dns: false\n"}    nameservers:\n      addresses: [${dns.join(", ")}]\n` : ""
  }`;
}

/**
 * RHEL und Verwandte: cloud-init kennt dort keine Platzhalter im Namen der Netzwerkkarte, deshalb
 * richtet NetworkManager sie ein. Andere Cloud-Images haben kein nmcli, dort passiert hier nichts.
 */
function networkManager(o: SetupOptions): string {
  const dns = dnsList(o.dns).join(",");
  const how = o.address
    ? `ipv4.method manual ipv4.addresses ${o.address} ipv4.gateway ${o.gateway} ipv4.dns ${dns}`
    : `ipv4.method auto ipv4.ignore-auto-dns yes ipv4.dns ${dns}`;
  return `  - |
    if command -v nmcli >/dev/null; then
      card=$(nmcli -t -f DEVICE,TYPE device | sed -n 's/:ethernet$//p' | head -n 1)
      nmcli connection add type ethernet con-name streamcow ifname "$card" autoconnect yes connection.autoconnect-priority 10 ${how}
      nmcli connection up streamcow
    fi
`;
}

/** Rechner, Benutzer und StreamCow als cloud-config */
function cloudConfig(o: SetupOptions, args: string[]): string {
  const { script, unit } = firstBoot(args);
  const keys = keyLines(o.keys);
  return `hostname: ${o.hostname}
timezone: ${o.timezone}
users:
  - name: ${o.user}
    shell: /bin/bash
    sudo: "ALL=(ALL) ${o.password ? "" : "NOPASSWD:"}ALL"
    lock_passwd: ${!o.password}
${o.password ? `    plain_text_passwd: ${JSON.stringify(o.password)}\n` : ""}${keys.length ? `    ssh_authorized_keys:\n${keys.map((k) => `      - ${JSON.stringify(k)}\n`).join("")}` : ""}ssh_pwauth: ${!keys.length}
write_files:
  - path: /usr/local/sbin/streamcow-setup
    permissions: "0755"
    content: |
${indent(script, 6)}  - path: /etc/systemd/system/streamcow-setup.service
    permissions: "0644"
    content: |
${indent(unit, 6)}runcmd:
${o.system === "cloud" && (o.address || o.dns) ? networkManager(o) : ""}  - systemctl daemon-reload
  - systemctl enable streamcow-setup.service
  - systemctl start --no-block streamcow-setup.service
`;
}

function autoinstall(o: SetupOptions, args: string[]): string {
  const k = keyboards[o.keyboard] ?? keyboards.us!;
  return `#cloud-config
autoinstall:
  version: 1
  locale: ${k.locale}
  keyboard:
    layout: ${k.layout}
  timezone: ${o.timezone}
  network:
${indent(netplan(o), 4)}  storage:
    layout:
      name: direct
  ssh:
    install-server: true
    allow-pw: ${!keyLines(o.keys).length}
  user-data:
${indent(cloudConfig(o, args), 4)}`;
}

function kickstart(o: SetupOptions, args: string[]): string {
  const k = keyboards[o.keyboard] ?? keyboards.us!;
  const { script, unit } = firstBoot(args);
  const keys = keyLines(o.keys);
  const dns = dnsList(o.dns).join(",");
  const [ip = "", prefix = "24"] = o.address.split("/");
  const mask = [0, 8, 16, 24].map((n) => 256 - 2 ** (8 - Math.min(8, Math.max(0, Number(prefix) - n)))).join(".");
  const net = o.address ? `static --ip=${ip} --netmask=${mask} --gateway=${o.gateway} --nameserver=${dns}` : `dhcp${dns ? ` --nameserver=${dns}` : ""}`;
  return `# ${o.hostname}: StreamCow, https://streamcow.org
text
cdrom
lang ${k.locale}
keyboard --xlayouts=${k.layout}
timezone ${o.timezone} --utc
network --bootproto=${net} --device=link --activate --onboot=yes --hostname=${o.hostname}
rootpw --lock
user --name=${o.user} --groups=wheel${o.password ? ` --plaintext --password="${o.password}"` : " --lock"}
${keys.map((key) => `sshkey --username=${o.user} "${key.replaceAll('"', "'")}"\n`).join("")}zerombr
clearpart --all --initlabel
autopart
bootloader
firstboot --disable
reboot --eject

%packages --ignoremissing
@^minimal-environment
curl
tar
kernel-modules-extra
%end

%post
${o.password ? "" : `echo '${o.user} ALL=(ALL) NOPASSWD:ALL' >/etc/sudoers.d/${o.user}\nchmod 440 /etc/sudoers.d/${o.user}\n`}cat >/usr/local/sbin/streamcow-setup <<'STREAMCOW'
${script}STREAMCOW
chmod 755 /usr/local/sbin/streamcow-setup
cat >/etc/systemd/system/streamcow-setup.service <<'STREAMCOW'
${unit}STREAMCOW
systemctl enable streamcow-setup.service
%end
`;
}

/** Name und Inhalt der Dateien auf dem kleinen ISO, die erste zeigt das Formular. */
export function setupFiles(c: Choices, o: SetupOptions, lang: string, providers: string[]): { label: string; files: [string, string][] } {
  const args = serverArgs(c, lang, providers, o.engine);
  if (o.system === "rhel") return { label: "OEMDRV", files: [["ks.cfg", kickstart(o, args)]] };
  const meta: [string, string] = ["meta-data", `instance-id: streamcow-${o.hostname}\nlocal-hostname: ${o.hostname}\n`];
  if (o.system === "ubuntu") return { label: "CIDATA", files: [["user-data", autoinstall(o, args)], meta] };
  // Bei DHCP richtet cloud-init die Karte selbst ein, eine eigene Angabe würde nur stören.
  const net: [string, string][] = o.address || o.dns ? [["network-config", netplan(o)]] : [];
  return { label: "CIDATA", files: [["user-data", `#cloud-config\n${cloudConfig(o, args)}`], meta, ...net] };
}

/**
 * Kleines ISO 9660 mit Dateien im Hauptordner. Linux zeigt die Namen klein geschrieben an,
 * genau so suchen cloud-init (Label CIDATA) und Anaconda (OEMDRV) sie.
 */
export function smallIso(label: string, files: [string, string][]): Uint8Array<ArrayBuffer> {
  const size = 2048;
  const text = new TextEncoder();
  const data = files.map(([name, content]) => ({ name: name.toUpperCase(), bytes: text.encode(content) }));
  const first = 21;
  let sector = first;
  const at = data.map((f) => {
    const mine = sector;
    sector += Math.max(1, Math.ceil(f.bytes.length / size));
    return mine;
  });
  const out = new Uint8Array(sector * size);
  const view = new DataView(out.buffer);
  const put = (pos: number, s: string, length = s.length) => {
    for (let i = 0; i < length; i++) out[pos + i] = i < s.length ? s.charCodeAt(i) : 32;
  };
  const both32 = (pos: number, n: number) => (view.setUint32(pos, n, true), view.setUint32(pos + 4, n, false));
  const both16 = (pos: number, n: number) => (view.setUint16(pos, n, true), view.setUint16(pos + 2, n, false));
  const record = (pos: number, name: string, start: number, length: number, folder: boolean): number => {
    const long = 33 + name.length + ((33 + name.length) % 2);
    out[pos] = long;
    both32(pos + 2, start);
    both32(pos + 10, length);
    out.set([125, 1, 1, 0, 0, 0, 0], pos + 18); // 1. Januar 2025
    out[pos + 25] = folder ? 2 : 0;
    both16(pos + 28, 1);
    out[pos + 32] = name.length;
    put(pos + 33, name);
    return pos + long;
  };
  const pvd = 16 * size;
  out[pvd] = 1;
  put(pvd + 1, "CD001");
  out[pvd + 6] = 1;
  put(pvd + 8, "", 32);
  put(pvd + 40, label, 32);
  both32(pvd + 80, sector);
  both16(pvd + 120, 1);
  both16(pvd + 124, 1);
  both16(pvd + 128, size);
  both32(pvd + 132, 10);
  view.setUint32(pvd + 140, 18, true);
  view.setUint32(pvd + 148, 19, false);
  record(pvd + 156, "\0", 20, size, true);
  put(pvd + 190, "", 128 * 4 + 37 * 3);
  for (const n of [813, 830, 847, 864]) put(pvd + n, "0000000000000000");
  out[pvd + 881] = 1;
  out[17 * size] = 255;
  put(17 * size + 1, "CD001");
  out[17 * size + 6] = 1;
  for (const [s, little] of [[18, true], [19, false]] as const) {
    out[s * size] = 1;
    view.setUint32(s * size + 2, 20, little);
    view.setUint16(s * size + 6, 1, little);
  }
  let pos = record(20 * size, "\0", 20, size, true);
  pos = record(pos, "\x01", 20, size, true);
  // Nach Namen sortiert, wie es die Norm verlangt
  const order = data.map((_, i) => i).sort((a, b) => (data[a]!.name < data[b]!.name ? -1 : 1));
  for (const i of order) pos = record(pos, data[i]!.name, at[i]!, data[i]!.bytes.length, false);
  data.forEach((f, i) => out.set(f.bytes, at[i]! * size));
  return out;
}
