/**
 * Macht aus dem unveränderten Fedora-CoreOS-ISO ein ISO, das StreamCow von selbst einrichtet.
 *
 * Läuft im Browser (streamcow.org) und in Node (coreos/build.ts, Tests). Das ISO hat dafür einen
 * reservierten Bereich: images/ignition.img, 256 KB. Nur dort wird geschrieben, der Rest
 * bleibt Byte für Byte das Original. Angaben des Nutzers verlassen den Browser nicht.
 * Das ISO im Release bringt dort schon Vorgaben mit (coreos/vorgaben.json), die das Formular ersetzt.
 *
 * Damit die VM ohne Internet startet, liegt StreamCow schon im ISO (coreos/offline.sh). Mit dem Original
 * von Fedora geht es auch, dann lädt der erste Start alles nach.
 *
 * Ablauf in der VM: coreos/README.md
 */

export interface VmOptions {
  hostname: string;
  /** Leer = DHCP, sonst IPv4 mit Präfix, z. B. 192.168.1.50/24. */
  address: string;
  gateway: string;
  /** IPv4, mit Komma oder Leerzeichen getrennt; bei DHCP leer = vom Router. */
  dns: string;
  /** Namen oder IPv4; leer = Vorgabe von Fedora. */
  ntp: string;
  timezone: string;
  /** Beginn des nächtlichen Zeitfensters, Stunde 0 bis 23. */
  updateHour: string;
  /** Öffentliche Schlüssel für den Benutzer core, einer je Zeile wie in authorized_keys. */
  keys: string;
}

export type VmProblem =
  | "hostname" | "address" | "gateway" | "subnet" | "dns" | "ntp" | "timezone" | "hour" | "key" | "privateKey";
export type VmField = "hostname" | "address" | "gateway" | "dns" | "ntp" | "timezone" | "updateHour" | "keys";

export const vmDefaults: VmOptions = {
  hostname: "streamcow", address: "", gateway: "", dns: "", ntp: "", timezone: "Europe/Berlin", updateHour: "3", keys: "",
};

/** Dateien aus coreos/files, Name -> Inhalt. */
export type Files = Record<string, string>;
export const fileNames = ["streamcow-install", "streamcow-setup", "streamcow-nightly", "streamcow-status"];

/** Nur für Tests: anderes Image, zusätzliche Dateien im fertigen System. */
export interface TestExtras {
  image?: string;
  version?: string;
  files?: Record<string, string>;
}

const words = (s: string): string[] => s.split(/[\s,;]+/).filter(Boolean);
const lines = (s: string): string[] => s.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));

function ipv4(s: string): number | null {
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(s);
  if (!m) return null;
  const p = m.slice(1).map(Number);
  if (p.some((n, i) => n > 255 || String(n) !== m[i + 1])) return null;
  return p.reduce((a, n) => a * 256 + n, 0);
}

const keyTypes = [
  "ssh-ed25519", "ecdsa-sha2-nistp256", "ecdsa-sha2-nistp384", "ecdsa-sha2-nistp521", "ssh-rsa",
  "sk-ssh-ed25519@openssh.com", "sk-ecdsa-sha2-nistp256@openssh.com",
];

/** Vollständiger öffentlicher Schlüssel? Prüft Art, Base64 und die Längen darin. */
function publicKey(line: string): boolean {
  const [type = "", data = ""] = line.split(/\s+/);
  if (!keyTypes.includes(type) || !/^[A-Za-z0-9+/]+={0,2}$/.test(data) || data.length % 4) return false;
  // eslint-disable-next-line no-control-regex
  if (/[\x00-\x08\x0b-\x1f\x7f]/.test(line)) return false;
  let raw: string;
  try {
    raw = atob(data);
  } catch {
    return false;
  }
  const parts: string[] = [];
  let at = 0;
  while (at < raw.length) {
    if (at + 4 > raw.length) return false;
    const n = [0, 1, 2, 3].reduce((a, i) => a * 256 + raw.charCodeAt(at + i), 0);
    if (at + 4 + n > raw.length) return false;
    parts.push(raw.slice(at + 4, at + 4 + n));
    at += 4 + n;
  }
  const count = type.startsWith("sk-ecdsa") ? 4 : type === "ssh-ed25519" ? 2 : 3;
  return parts[0] === type && parts.length === count && (type !== "ssh-ed25519" || parts[1]?.length === 32);
}

/** Erster Fehler mit dem betroffenen Feld, sonst null. */
export function checkVm(o: VmOptions): { field: VmField; problem: VmProblem } | null {
  const bad = (field: VmField, problem: VmProblem) => ({ field, problem });
  const host = /^(?=.{1,253}$)[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i;
  if (!host.test(o.hostname) || o.hostname.length > 63 || ipv4(o.hostname) !== null) return bad("hostname", "hostname");
  if (o.address) {
    const [ip = "", prefix = ""] = o.address.split("/");
    const n = ipv4(ip);
    const bits = Number(prefix);
    if (n === null || !/^\d{1,2}$/.test(prefix) || bits < 8 || bits > 30 || o.address.split("/").length !== 2) return bad("address", "address");
    const size = 2 ** (32 - bits);
    if (n % size === 0 || n % size === size - 1) return bad("address", "address");
    const gw = ipv4(o.gateway);
    if (gw === null) return bad("gateway", "gateway");
    if (gw === n || Math.floor(gw / size) !== Math.floor(n / size)) return bad("gateway", "subnet");
    if (!words(o.dns).length) return bad("dns", "dns");
  }
  if (words(o.dns).some((d) => ipv4(d) === null) || words(o.dns).length > 3) return bad("dns", "dns");
  if (words(o.ntp).some((n) => !host.test(n) || (/^[\d.]+$/.test(n) && ipv4(n) === null))) return bad("ntp", "ntp");
  if (!/^[A-Za-z][A-Za-z0-9_+-]*(\/[A-Za-z0-9_+-]+){0,2}$/.test(o.timezone)) return bad("timezone", "timezone");
  if (!/^\d{1,2}$/.test(o.updateHour) || Number(o.updateHour) > 23) return bad("updateHour", "hour");
  if (/PRIVATE KEY|PuTTY-User-Key-File/i.test(o.keys)) return bad("keys", "privateKey");
  if (lines(o.keys).some((k) => !publicKey(k))) return bad("keys", "key");
  return null;
}

const encoder = new TextEncoder();
function base64(text: string): string {
  let raw = "";
  for (const b of encoder.encode(text)) raw += String.fromCharCode(b);
  return btoa(raw);
}
const file = (path: string, text: string, mode = 0o644) => ({
  path, mode, overwrite: true, contents: { source: `data:;base64,${base64(text)}` },
});
const unit = (name: string, contents: string, enabled = true) => ({ name, enabled, contents });

/** Dienste des fertigen Systems, auch fuer den Proxmox-Container (lxc/build.sh). */
export const services = (hour: string) => [
  // Kuh, Adressen, Zertifikat und Ports ueber der Anmeldung
  unit("streamcow-status.service", `[Unit]
Description=StreamCow: addresses, certificate and ports on the screen
After=docker.service

[Service]
Environment=HOME=/root
ExecStart=/usr/local/bin/streamcow-status dienst
Restart=always
RestartSec=10
Nice=10

[Install]
WantedBy=multi-user.target
`),
  unit("streamcow-setup.service", `[Unit]
Description=Set up StreamCow
Wants=network-online.target
After=network-online.target docker.service
ConditionPathExists=!/var/lib/streamcow-setup.done
StartLimitIntervalSec=0

[Service]
Type=oneshot
RemainAfterExit=yes
Environment=HOME=/root
ExecStart=/usr/local/bin/streamcow-setup
TimeoutStartSec=infinity
Restart=on-failure
RestartSec=30

[Install]
WantedBy=multi-user.target
`),
  unit("streamcow-nightly.service", `[Unit]
Description=Update StreamCow and the system
Wants=network-online.target
After=network-online.target docker.service
ConditionPathExists=/var/lib/streamcow-setup.done

[Service]
Type=oneshot
Environment=HOME=/root
ExecStart=/usr/local/bin/streamcow-nightly
TimeoutStartSec=infinity
`, false),
  unit("streamcow-nightly.timer", `[Unit]
Description=Nightly update window

[Timer]
OnCalendar=*-*-* ${hour.padStart(2, "0")}:00:00
RandomizedDelaySec=10min

[Install]
WantedBy=timers.target
`),
  // Offline installiert oder nachts immer aus: aktualisieren, sobald es geht.
  unit("streamcow-catchup.service", `[Unit]
Description=Catch up on missed updates
After=docker.service
ConditionPathExists=/var/lib/streamcow-setup.done

[Service]
Type=oneshot
Environment=HOME=/root
ExecStart=/usr/local/bin/streamcow-nightly nachholen
TimeoutStartSec=infinity
`, false),
  unit("streamcow-catchup.timer", `[Unit]
Description=Check regularly for missed updates

[Timer]
OnCalendar=*:0/10
RandomizedDelaySec=1min

[Install]
WantedBy=timers.target
`),
];

function networkFile(o: VmOptions): string {
  const dns = words(o.dns);
  return [
    "[connection]", "id=streamcow", "type=ethernet", "autoconnect-priority=100", "",
    "[ipv4]",
    ...(o.address ? ["method=manual", `address1=${o.address},${o.gateway}`] : ["method=auto"]),
    ...(dns.length ? [`dns=${dns.join(";")};`, ...(o.address ? [] : ["ignore-auto-dns=true"])] : []),
    "", "[ipv6]", "method=auto", ...(dns.length ? ["ignore-auto-dns=true"] : []), "",
  ].join("\n");
}

/** Ignition-Konfigurationen: ISO-System (installiert) und fertiges System (richtet StreamCow ein). */
function ignition(o: VmOptions, args: string[], files: Files, extras: TestExtras): string {
  const wrong = checkVm(o);
  if (wrong) throw new Error(`${wrong.field}: ${wrong.problem}`);
  // Die Argumente landen in einer Shell-Datei: nur Zeichen, die dort nichts bedeuten.
  const plain = /^[A-Za-z0-9@._%+/:,-]+$/;
  const image = extras.image ?? "ghcr.io/matthias1232/streamcow";
  const version = extras.version ?? "latest";
  if (![...args, image, version].every((a) => plain.test(a))) throw new Error("args");
  for (const n of fileNames) if (!files[n]) throw new Error(`Datei fehlt: ${n}`);

  const settings = file("/etc/streamcow/setup.env", [
    `ARGUMENTE='${args.join(" ")}'`,
    `STREAMCOW_IMAGE='${image}'`,
    `STREAMCOW_VERSION='${version}'`,
    `ZEITZONE='${o.timezone}'`,
    "FENSTER_MINUTEN=120", "",
  ].join("\n"));
  const users = [{ name: "core", sshAuthorizedKeys: [...new Set(lines(o.keys))] }];
  const network = file("/etc/NetworkManager/system-connections/streamcow.nmconnection", networkFile(o), 0o600);
  const script = (name: string) => file(`/usr/local/bin/${name}`, files[name] ?? "", 0o755);
  const ntp = words(o.ntp);

  const target = {
    ignition: { version: "3.4.0" },
    passwd: { users },
    storage: {
      files: [
        settings, network, script("streamcow-setup"), script("streamcow-nightly"), script("streamcow-status"),
        // Fassung und Kernel stehen schon bei der Kuh.
        file("/etc/issue", "\n"),
        file("/etc/hostname", `${o.hostname}\n`),
        // Sonst wird der Bildschirm mit Adresse und Passwort nach 10 Minuten ohne Tastendruck schwarz.
        file("/etc/kmscon/kmscon.conf", "dpms-timeout=0\n"),
        // CoreOS-Updates nur im nächtlichen Fenster: streamcow-nightly startet und stoppt Zincati.
        file("/etc/zincati/config.d/55-streamcow.toml", '[updates]\nstrategy = "immediate"\n'),
        ...(ntp.length
          ? [file("/etc/chrony.conf", [
              ...ntp.map((n) => `server ${n} iburst`),
              "driftfile /var/lib/chrony/drift", "makestep 1.0 3", "rtcsync", "ntsdumpdir /var/lib/chrony", "leapseclist /usr/share/zoneinfo/leap-seconds.list", "",
            ].join("\n"))]
          : []),
        ...Object.entries(extras.files ?? {}).map(([path, text]) => file(path, text, 0o600)),
      ],
      links: [{ path: "/etc/localtime", overwrite: true, target: `../usr/share/zoneinfo/${o.timezone}` }],
    },
    systemd: {
      units: [
        // Sonst startet Docker erst beim ersten Zugriff und die Container fehlen nach einem Neustart.
        { name: "docker.service", enabled: true },
        { name: "zincati.service", enabled: false },
        ...services(o.updateHour),
      ],
    },
  };

  const live = {
    ignition: { version: "3.4.0" },
    passwd: { users },
    storage: {
      files: [settings, network, script("streamcow-install"), script("streamcow-status"), file("/etc/streamcow/target.ign", JSON.stringify(target), 0o600)],
    },
    systemd: {
      units: [
        // Der Bildschirm gehört dem Installer. Fedora ab 45 zeigt die Anmeldung mit kmscon, davor mit getty.
        { name: "getty@tty1.service", mask: true },
        { name: "kmsconvt@tty1.service", mask: true },
        unit("streamcow-install.service", `[Unit]
Description=Install CoreOS with StreamCow
After=systemd-user-sessions.service plymouth-quit-wait.service

[Service]
ExecStart=/usr/local/bin/streamcow-install
StandardInput=tty-force
StandardOutput=tty
StandardError=tty
TTYPath=/dev/tty1
TTYReset=yes
TTYVHangup=yes

[Install]
WantedBy=multi-user.target
`),
      ],
    },
  };
  return JSON.stringify(live);
}

/** cpio-Archiv (newc) mit einer Datei, wie der Kernel es als initrd erwartet. */
function cpio(name: string, data: Uint8Array): Uint8Array {
  const out: Uint8Array[] = [];
  let size = 0;
  const put = (b: Uint8Array) => {
    const pad = (4 - (b.length % 4)) % 4;
    out.push(b, new Uint8Array(pad));
    size += b.length + pad;
  };
  const entry = (n: string, body: Uint8Array, mode: number, ino: number) => {
    const field = [ino, mode, 0, 0, 1, 0, body.length, 0, 0, 0, 0, n.length + 1, 0];
    put(encoder.encode(`070701${field.map((v) => v.toString(16).toUpperCase().padStart(8, "0")).join("")}${n}\0`));
    put(body);
  };
  entry(name, data, 0o100600, 1);
  entry("TRAILER!!!", new Uint8Array(0), 0, 0);
  const all = new Uint8Array(size);
  let at = 0;
  for (const b of out) {
    all.set(b, at);
    at += b.length;
  }
  return all;
}

/** Inhalt für den reservierten Bereich. */
export async function payload(
  o: VmOptions, args: string[], files: Files, extras: TestExtras = {},
): Promise<Uint8Array> {
  const archive = cpio("config.ign", encoder.encode(ignition(o, args, files, extras)));
  const zipped = new Blob([archive as BlobPart]).stream().pipeThrough(new CompressionStream("gzip"));
  return new Uint8Array(await new Response(zipped).arrayBuffer());
}

interface Range { offset: number; length: number }

/** Sucht /images/ignition.img im Dateisystem des ISOs (ISO 9660). */
export async function reservedArea(iso: Blob): Promise<Range> {
  const read = async (offset: number, length: number) => new DataView(await iso.slice(offset, offset + length).arrayBuffer());
  const text = (v: DataView, at: number, n: number) => String.fromCharCode(...new Uint8Array(v.buffer, at, n));
  const find = async (dir: Range, name: string): Promise<Range> => {
    const v = await read(dir.offset, dir.length);
    for (let p = 0; p < v.byteLength; ) {
      const n = v.getUint8(p);
      if (!n) {
        p = (Math.floor(p / 2048) + 1) * 2048; // Einträge überschreiten keine Sektorgrenze
        continue;
      }
      if (text(v, p + 33, v.getUint8(p + 32)).replace(/;1$/, "").toUpperCase() === name)
        return { offset: v.getUint32(p + 2, true) * 2048, length: v.getUint32(p + 10, true) };
      p += n;
    }
    throw new Error("iso");
  };
  if (iso.size < 40960) throw new Error("iso");
  const head = await read(32768, 2048);
  if (text(head, 0, 6) !== "\x01CD001") throw new Error("iso");
  // Abgebrochener Download: Das ISO nennt selbst seine Größe in Sektoren.
  if (iso.size < head.getUint32(80, true) * 2048) throw new Error("short");
  const root = { offset: head.getUint32(158, true) * 2048, length: head.getUint32(166, true) };
  const area = await find(await find(root, "IMAGES"), "IGNITION.IMG");
  if (area.length < 65536 || area.offset + area.length > iso.size) throw new Error("iso");
  return area;
}

/** Fertiges ISO. Das Original wird nicht in den Speicher geladen, nur neu zusammengesetzt. */
export async function customize(iso: Blob, data: Uint8Array): Promise<Blob> {
  const { offset, length } = await reservedArea(iso);
  if (data.length > length) throw new Error("size");
  const area = new Uint8Array(length);
  area.set(data);
  return new Blob([iso.slice(0, offset), area as BlobPart, iso.slice(offset + length)], { type: "application/x-iso9660-image" });
}
