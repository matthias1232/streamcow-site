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

Nutzt du Podman, ersetze `docker compose` durch `podman-compose` und `docker` durch `podman`.

## Aktualisieren

Führe den Installationsbefehl noch einmal aus. Er erkennt die vorhandene Installation und aktualisiert nur. Daten, Konten und Einstellungen bleiben.

```installer
```

Telerising, easyEPG und das Kodi-Add-on kommen dabei mit. Wähle einen Zeitpunkt, zu dem niemand schaut und keine Aufnahme läuft, denn die Container starten neu.

Hast du einen eigenen Ordner gewählt, gib ihn mit `--dir` wieder an. Die [fertige VM und der Proxmox-Container](doc:install) aktualisieren sich nachts selbst.

## Backup

Drei Dinge gehören in ein Backup:

| Was | Warum |
|---|---|
| `.env` | enthält den Schlüssel, ohne den die gespeicherten Zugangsdaten nicht lesbar sind |
| Datenbank | Provider, Sender, Nutzer, Einstellungen, Timer |
| Volumes | Zertifikate, Telerising, easyEPG, Logos und Aufnahmen |

```bash
mkdir -p /root/streamcow-backup
cp -p .env docker-compose*.yml /root/streamcow-backup/
docker compose exec -T db pg_dump -U streamcow -h 127.0.0.1 -p 5433 streamcow > /root/streamcow-backup/streamcow.sql
for v in front caddy telerising easyepg; do
  docker run --rm -v streamcow_$v:/v:ro -v /root/streamcow-backup:/b alpine tar czf /b/$v.tgz -C /v .
done
```

Das Volume `streamcow_data` enthält auch die Aufnahmen und kann sehr groß sein. Sichere es bei Bedarf genauso.

> [!WARNING] Das Backup enthält Schlüssel und Zugangsdaten. Bewahre es geschützt auf, möglichst auf einem anderen Gerät.

## Wiederherstellen und umziehen

1. Installiere StreamCow auf dem neuen Server ganz normal.
2. Übernimm aus der alten `.env` die Zeile `STREAMCOW_SECRET_KEY` in die neue. Lass `STREAMCOW_DB_PASSWORD` unverändert.
3. Spiele die Datenbank zurück:

```bash
docker compose stop app front addons
docker compose exec -T db dropdb -U streamcow -h 127.0.0.1 -p 5433 streamcow
docker compose exec -T db createdb -U streamcow -h 127.0.0.1 -p 5433 streamcow
docker compose exec -T db psql -q -U streamcow -h 127.0.0.1 -p 5433 streamcow < /root/streamcow-backup/streamcow.sql
```

4. Spiele die Volumes zurück und starte alles:

```bash
for v in front caddy telerising easyepg; do
  docker run --rm -v streamcow_$v:/v -v /root/streamcow-backup:/b alpine tar xzf /b/$v.tgz -C /v
done
docker compose up -d
```

Behält der Server seine Adresse, bleiben alle Geräte gekoppelt. Mit dem Volume `front` kommen auch Hostname, Ports und Zertifikat vom alten Server mit. Danach gelten wieder deine alten Passwörter.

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
