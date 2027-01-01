---
slug: installation
nav: Installation
title: StreamCow installieren: Linux, Docker, Podman, VM oder Proxmox
description: StreamCow mit einem Befehl auf Linux installieren, als fertige VM starten oder von Hand mit Docker Compose. Mit Voraussetzungen und allen Optionen.
---
# StreamCow installieren

Du hast vier Möglichkeiten: ein Befehl auf einem vorhandenen Linux, eine fertige virtuelle Maschine, ein fertiger Container für Proxmox oder Docker Compose von Hand. Für die meisten ist der Befehl richtig.

## Voraussetzungen

| | |
|---|---|
| System | Linux mit 64 Bit, Intel/AMD oder ARM. Unter Windows und macOS brauchst du eine VM. |
| Software | Docker mit Docker Compose, oder Podman mit podman-compose. Beides muss schon installiert sein. |
| Speicher | Für die fertige VM gelten 2 Kerne, 4 GB RAM und 20 GB Platte als Untergrenze. Das ist auch sonst ein guter Richtwert. Aufnahmen brauchen zusätzlich Platz. |
| Freie Ports | 443, 8443, 5000 und 4000 (alle änderbar), intern dazu 5433, 8248, 8249, 5001, 4001 und 2019 |
| Netz | Der Server braucht Internet, die fertige VM und der Proxmox-Container zur Einrichtung nicht. Eine feste IP-Adresse im Heimnetz ist sehr zu empfehlen. |

Docker fehlt noch? Die Anleitung für deine Distribution steht bei [Docker](https://docs.docker.com/engine/install/).

## Weg 1: Ein Befehl

```installer
```

Der Befehl lädt StreamCow, startet es zusammen mit Datenbank, HTTPS, Telerising und easyEPG und legt den Benutzer `admin` an. Das dauert ein paar Minuten. Bist du schon root, lass `sudo` weg.

Am Ende steht im Terminal die Zusammenfassung:

```text
------------------------------------------------------------
  StreamCow laeuft.

  Verwaltung: https://192.168.1.10:8443
  Kodi:       https://192.168.1.10/repo/
  Telerising: https://192.168.1.10:5000
  easyEPG:    https://192.168.1.10:4000

  Benutzer:   admin
  Passwort:   …
------------------------------------------------------------
```

> [!WARNING] Das Passwort wird nur dieses eine Mal angezeigt. Notiere es gleich.

### Mit eigener Domain und gültigem Zertifikat

Ohne weitere Angaben bekommt der Server ein selbst signiertes Zertifikat. Das reicht im Heimnetz, der Browser warnt aber beim ersten Besuch. Hast du eine Domain, holt StreamCow ein Zertifikat von Let's Encrypt:

```installer
--host tv.example.org --tls letsencrypt --email du@example.org
```

Dafür müssen zwei Dinge stimmen, bevor du den Befehl startest:

- Die Domain zeigt auf deinen Internetanschluss.
- Dein Router leitet Port 443 aus dem Internet an den Server weiter.

Entscheide dich möglichst jetzt für Adresse, Ports und Zertifikat. Ein späterer Wechsel geht, ist aber umständlicher, siehe [Adresse, Ports und Zertifikat](doc:access).

### Alle Optionen

| Option | Vorgabe | Bedeutung |
|---|---|---|
| `--host` | erste IP-Adresse | Name oder IP-Adresse des Servers, ohne `https://` und ohne Port |
| `--tls` | `selfsigned` | `selfsigned` oder `letsencrypt` |
| `--email` | leer | Kontakt für Let's Encrypt, freiwillig |
| `--port` | 443 | Geräte, Streams und die Seite für Zuschauer |
| `--admin-port` | 8443 | Verwaltung |
| `--telerising-port` | 5000 | Oberfläche von Telerising |
| `--easyepg-port` | 4000 | Oberfläche von easyEPG |
| `--dir` | `/opt/streamcow` | Ordner für Compose-Datei und Schlüssel |
| `--engine` | Docker, sonst Podman | `docker` oder `podman` |
| `--reset-password` | | neues Passwort für `admin` einer bestehenden Installation |
| `--lang` | Sprache des Systems | `de` oder `en` für die Meldungen |

Das Formular auf der [Startseite](home#install) setzt dir den Befehl zusammen.

## Weg 2: Fertige VM

Ohne vorhandenes Linux richtet sich StreamCow seine eigene virtuelle Maschine ein, etwa unter Proxmox, VMware, Hyper-V oder VirtualBox. Grundlage ist ein originales Fedora CoreOS.

Adresse des ISOs für Intel/AMD:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-vm.iso
```

Für ARM:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-vm-arm.iso
```

Die Adressen bleiben gleich, dahinter liegt immer die neueste Fassung.

> [!NOTE] Der Download wird im [Formular](home#install) freigeschaltet, sobald er bereitsteht.

1. Wähle im [Formular](home#install) „Als fertige VM“ und lade das ISO herunter. Es läuft auch unverändert mit DHCP. Für eigene Angaben trage Rechnername, Netzwerk und möglichst einen öffentlichen SSH-Schlüssel ein und wähle danach das heruntergeladene ISO aus. Dein Browser schreibt die Angaben hinein und speichert ein neues ISO, übertragen wird nichts.
2. Lege eine VM mit 2 Kernen, 4 GB RAM und genau einer Platte ab 20 GB an. ARM braucht UEFI.
3. Lege das ISO ein und starte die VM. Sie installiert sich selbst und startet StreamCow. Internet braucht sie dafür nicht, StreamCow ist schon auf dem ISO.
4. Adresse und Passwort für `admin` stehen am Ende auf dem Bildschirm der VM.

Gut zu wissen:

- Liegen schon Daten auf der Platte, fragt die Installation am Bildschirm nach, bevor sie etwas löscht. Bei mehreren Platten hält sie an und ändert nichts.
- Das ISO kann eingelegt bleiben, eine fertige Installation wird nicht überschrieben.
- Per SSH kommst du nur mit deinem Schlüssel hinein: `ssh core@<adresse>`.
- Updates für StreamCow und CoreOS laufen von selbst: das erste, sobald die VM Internet hat, danach jede Nacht. Nie während einer Aufnahme.
- War die VM nachts länger als drei Tage aus oder offline, holt sie das Update nach, sobald es geht.

## Weg 3: Fertiger Proxmox-Container

Hast du Proxmox VE, ist ein Container der schnellste Weg. Er braucht weniger Speicher als eine VM. Auch darin läuft Fedora CoreOS.

Er entsteht mit einem Befehl in der Shell deines Proxmox-Hosts:

```bash
curl -fsSL https://github.com/matthias1232/streamcow/releases/download/images/streamcow-proxmox.sh | bash
```

Der Befehl lädt das Template (rund 1 GB), legt den Container an und startet ihn. Nach ein paar Minuten stehen in der Shell die Adresse und das Passwort für `admin`. Ohne Angaben bekommt er seine Adresse per DHCP.

> [!NOTE] Der Befehl funktioniert ab der Veröffentlichung.

### Mit eigenen Angaben

Rechnername, Netzwerk, Zertifikat und Ports gibst du gleich mit:

```bash
curl -fsSL https://github.com/matthias1232/streamcow/releases/download/images/streamcow-proxmox.sh | bash -s -- \
  --hostname tv --ip 192.168.1.50/24 --gateway 192.168.1.1 --dns 192.168.1.1 \
  --host tv.example.org --tls letsencrypt --port 443 --admin-port 8443
```

Das [Formular](home#install) setzt dir den Befehl zusammen, wähle dort „Als Proxmox-Container“.

| Angabe | Vorgabe | Bedeutung |
|---|---|---|
| `--hostname` | `streamcow` | Name des Containers |
| `--ip`, `--gateway` | DHCP | feste Adresse mit Netz, etwa `192.168.1.50/24`, und das Gateway dazu |
| `--dns` | vom Router, bei fester Adresse von Proxmox | bis zu drei Server, mit Komma getrennt |
| `--bridge`, `--vlan` | `vmbr0`, kein VLAN | Netzwerk in Proxmox |
| `--ssh-key` | | öffentlicher Schlüssel für `root`, mehrfach möglich |
| `--timezone` | wie Proxmox | zum Beispiel `Europe/Berlin` |
| `--update-hour` | `3` | Beginn der zwei Stunden für nächtliche Updates |
| `--disk`, `--cores`, `--memory` | `32`, `2`, `4096` | Platte in GB, Kerne, Speicher in MB |
| `--storage`, `--id` | `local-lvm` oder ähnlich, nächste freie | Speicher für die Platte, Nummer des Containers |
| `--host`, `--tls`, `--email` und die Ports | | wie bei [Weg 1](#weg-1-ein-befehl) |

### Über die Oberfläche von Proxmox

Geht auch, dann mit den Vorgaben für Zertifikat und Ports. Adresse des Templates für Intel/AMD:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-proxmox.tar.zst
```

Für ARM:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-proxmox-arm.tar.zst
```

Die Adressen bleiben gleich, dahinter liegt immer die neueste Fassung.

> [!NOTE] Der Download funktioniert ab der Veröffentlichung.

1. Öffne in Proxmox einen Speicher, etwa `local`, dann „Container-Templates“ und „Von URL herunterladen“. Füge die Adresse ein, klicke auf „URL abfragen“ und dann auf „Herunterladen“.
2. Klicke auf „Erstelle CT“ und wähle Namen, Kennwort und das Template. Gut sind 32 GB Platte, 2 Kerne und 4096 MB Speicher. „Unprivilegierter Container“ und „Nesting“ bleiben angehakt.
3. Starte den Container und öffne seine Konsole. Nach ein paar Minuten stehen dort Adresse und Passwort für `admin`.

Gut zu wissen:

- „Nesting“ ist keine verschachtelte Virtualisierung. Es erlaubt nur Container im Container, und StreamCow besteht aus mehreren Docker-Containern. Ohne den Haken startet es nicht. Verschachtelte Virtualisierung brauchst du nicht.
- Zu wenig Speicher oder eine zu kleine Platte? Die Konsole sagt, was du ändern musst. Danach geht es von selbst weiter.
- Netzwerk, Name und Kennwort änderst du auch später in Proxmox, sie gelten ab dem nächsten Start.
- Hinein kommst du auf dem Proxmox-Host mit `pct enter <nummer>`, per SSH als `root` nur mit einem Schlüssel. An der Konsole brauchst du ein Kennwort, das vergibst du in der Oberfläche beim Erstellen oder im Container mit `passwd`.
- StreamCow und CoreOS aktualisieren sich wie in der VM von selbst. Dafür müssen kurz 3,5 GB frei sein.
- Läuft eine neue Fassung von CoreOS nicht, kehrt der Container nach 20 Minuten zur vorigen zurück.

## Weg 4: Docker Compose von Hand

Nur sinnvoll, wenn du die Container selbst verwalten willst. Du brauchst die `docker-compose.yml` aus dem Projekt und daneben eine Datei `.env`:

```text
STREAMCOW_DB_PASSWORD=<lange Zufallszeichen>
STREAMCOW_SECRET_KEY=<noch längere Zufallszeichen>
STREAMCOW_PUBLIC_HOST=tv.example.org
STREAMCOW_TLS=selfsigned
TZ=Europe/Berlin
```

Zufallswerte erzeugt `openssl rand -hex 48`. Danach starten und den ersten Benutzer anlegen:

```bash
chmod 600 .env
docker compose up -d
docker compose exec app python -m streamcow.cli init-admin
```

Der letzte Befehl zeigt das Passwort für `admin` an.

> [!WARNING] Bewahre die `.env` gut auf. Mit `STREAMCOW_SECRET_KEY` sind die gespeicherten Zugangsdaten verschlüsselt. Ohne ihn sind sie nicht mehr lesbar.

## Was danach läuft

| Container | Aufgabe |
|---|---|
| `app` | Server, Oberfläche und Streaming |
| `db` | PostgreSQL, nur intern erreichbar |
| `front` | Caddy, nimmt alle Verbindungen von außen per HTTPS an |
| `addons` | Telerising und easyEPG |

Weiter geht es mit den [ersten Schritten](doc:start).
