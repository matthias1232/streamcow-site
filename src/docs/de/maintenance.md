---
slug: wartung
nav: Updates und Backup
title: StreamCow aktualisieren, sichern und umziehen
description: StreamCow aktualisieren, Datenbank und Schlüssel sichern, auf einen neuen Server umziehen und die wichtigsten Befehle für Logs, Neustart und Passwort.
---
# Updates, Backup und Befehle

Alle Befehle auf dieser Seite laufen als root auf dem Server, im Ordner der Installation:

```bash
sudo -i
cd /opt/streamcow
```

Nutzt du Podman, ersetze `docker compose` durch `podman-compose` und `docker` durch `podman`. Hast du die Container mit einer eigenen [Compose-Datei](doc:compose) gestartet, gelten die Befehle dort.

## Aktualisieren

Führe den Installationsbefehl noch einmal aus. Er erkennt die vorhandene Installation und aktualisiert nur. Daten, Konten und Einstellungen bleiben.

```installer
```

Telerising, easyEPG und das Kodi-Add-on kommen dabei mit. Wähle einen Zeitpunkt, zu dem niemand schaut und keine Aufnahme läuft, denn die Container starten neu.

Hast du einen eigenen Ordner gewählt, gib ihn mit `--dir` wieder an. Die [fertige VM und der Proxmox-Container](doc:install) aktualisieren sich nachts selbst.

## Backup

Ein Befehl schreibt alles Wichtige in eine Datei:

```installer
--backup /root/streamcow.tar.gz
```

Darin stehen Datenbank, Einstellungen, Schlüssel, Zertifikate, Telerising und easyEPG. StreamCow läuft dabei weiter. Aufnahmen können sehr groß sein und fehlen deshalb, mit `--with-recordings` kommen sie dazu. Nennst du statt einer Datei einen vorhandenen Ordner, bekommt die Datei dort das Datum als Namen.

> [!WARNING] Die Datei enthält Schlüssel und Zugangsdaten. Bewahre sie geschützt auf, möglichst auf einem anderen Gerät.

### In der fertigen VM und im Proxmox-Container

Unter Proxmox sicherst du am einfachsten die ganze [VM oder den Container](doc:proxmox#sichern-und-wiederherstellen). Sonst liegt das Skript schon bereit:

```bash
sudo sh /var/lib/streamcow-install.sh --backup /root/streamcow.tar.gz
```

### Jede Nacht von selbst

```bash
mkdir -p /root/sicherung
echo '15 4 * * * root sh /root/streamcow-install.sh --backup /root/sicherung && find /root/sicherung -name "streamcow-*.tar.gz" -mtime +14 -delete' > /etc/cron.d/streamcow
curl -fsSL https://github.com/matthias1232/streamcow/releases/download/install/install.sh -o /root/streamcow-install.sh
```

Das sichert um 4:15 Uhr und löscht Sicherungen nach 14 Tagen. Kopiere den Ordner regelmäßig auf ein anderes Gerät. Minimale Systeme haben kein cron, installiere dort das Paket `cron` oder `cronie`.

## Wiederherstellen und umziehen

Kopiere die Datei auf den Rechner. Auf einem neuen ohne StreamCow installiert dieser Befehl alles und spielt die Sicherung ein:

```installer
--restore /root/streamcow.tar.gz
```

Läuft dort schon StreamCow, ersetzt die Sicherung dessen Daten nur mit `--overwrite`:

```installer
--restore /root/streamcow.tar.gz --overwrite
```

Danach gelten wieder die Benutzer, Passwörter und Ports aus der Sicherung, und gekoppelte Geräte bleiben gekoppelt. Lief der alte Server unter einer IP-Adresse, übernimmt StreamCow die des neuen Rechners. Auf den Geräten trägst du sie dann ebenfalls neu ein. Ein Name wie `tv.example.org` bleibt, einen anderen gibst du mit `--host` an.

Der Umzug geht auch von Docker zu Podman und von der fertigen VM auf ein gewöhnliches Linux.

## Wichtige Befehle

| Aufgabe | Befehl |
|---|---|
| Laufen alle Container? | `docker compose ps` |
| Protokoll mitlesen | `docker compose logs -f app` |
| Server neu starten | `docker compose restart app` |
| Alles anhalten und starten | `docker compose down`, dann `docker compose up -d` |
| Ausgesperrt: Freigabeliste leeren | `docker compose exec app python -m streamcow.cli access-reset` |
| Läuft oder beginnt gleich eine Aufnahme? | `docker compose exec app python -m streamcow.cli busy` |

Ein neues Passwort für `admin` setzt der Installationsbefehl:

```installer
--reset-password
```

## Einstellungen in der .env

Adresse, Ports und Zertifikat sind in der `.env` nur Startwerte. Nach der Installation gilt, was in StreamCow steht. Die Zeitzone kannst du dort ändern, zum Beispiel `TZ=Europe/Vienna`, danach `docker compose up -d`.

Alle weiteren Variablen mit Vorgabe und möglichen Werten stehen unter [Umgebungsvariablen](doc:env).

Eigene Ergänzungen gehören in `docker-compose.override.yml`. Die `docker-compose.yml` ersetzt jedes Update.

## Entfernen

> [!WARNING] `down -v` löscht alles: Datenbank, Aufnahmen und Einstellungen. Das lässt sich nicht rückgängig machen.

```bash
docker compose down -v
rm -r /opt/streamcow
```
