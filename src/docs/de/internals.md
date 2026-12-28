---
slug: technik
nav: Technik
title: So funktioniert StreamCow: Aufbau, Widevine, API
description: Aufbau von StreamCow, Weg eines Streams vom Anbieter zum Gerät, Umgang mit Widevine und Zugangsdaten, dazu API, Import und wichtige Umgebungsvariablen.
---
# Technik und Aufbau

Für alle, die wissen wollen, was im Hintergrund passiert. Zum Einrichten brauchst du dieses Kapitel nicht.

## Aufbau

```text
Kodi, Browser, VLC
      │  HTTPS
      ▼
Caddy        443 Geräte · 8443 Verwaltung · 5000 Telerising · 4000 easyEPG
      │  nur intern
      ▼
StreamCow    Python mit FastAPI  ──  PostgreSQL
      │
      ▼
Anbieter     direkt, über Proxy oder mit SmartDNS
```

Von außen ist nur Caddy erreichbar. Datenbank, Server, Telerising und easyEPG hören ausschließlich auf `127.0.0.1`.

## Der Weg eines Streams

1. Das Gerät fordert einen Sender an und weist sich mit seinem Token aus.
2. StreamCow prüft Paket und Limits und wählt die erste freie Quelle.
3. Es holt das Manifest beim Anbieter, vereinheitlicht die Zeitachse und ersetzt die Adressen durch eigene.
4. Die Videosegmente laufen über den Server zum Gerät. Schauen mehrere denselben Sender, wird ein Segment möglichst nur einmal geholt.
5. Fällt die Quelle aus, liefert StreamCow von der nächsten weiter.

Der Server überträgt also den ganzen Datenverkehr. Ein HD-Sender braucht grob 5 bis 8 Mbit/s je Zuschauer, unterwegs zählt der Upload deines Anschlusses.

## Verschlüsselte Sender

StreamCow entschlüsselt nichts und bekommt nie einen Schlüssel zu sehen.

- Verschlüsselte Segmente werden unverändert durchgereicht.
- Die Lizenzanfrage deines Geräts geht unverändert an den Anbieter, die Antwort unverändert zurück.
- Entschlüsselt wird im Widevine-Modul deines Geräts.

Darum lassen sich solche Sender nicht aufnehmen, und Geräte ohne Widevine können sie nicht zeigen.

## Zugangsdaten und Geräte

- Passwörter deiner Provider liegen verschlüsselt in der Datenbank, der Schlüssel in der `.env`.
- Jedes Gerät bekommt beim Koppeln ein eigenes Token. Du kannst es einzeln sperren.
- Ohne Kopplung gibt es keine Sender, kein Programm und keine Streams.

## API

Die Beschreibung aller Endpunkte liegt auf deinem Server unter `https://<server>:8443/docs`. Anfragen von dort laufen mit deiner Anmeldung und ändern echte Daten.

## Daten importieren

Aus einem anderen System übernimmst du Zugänge, Sender, Nutzer und Playlists mit einer JSON-Datei:

```bash
docker compose exec -T app python -m streamcow.cli import --dry-run - < import.json
docker compose exec -T app python -m streamcow.cli import - < import.json
```

Der erste Befehl zählt nur, der zweite schreibt.

## Nützliche Umgebungsvariablen

Sie gehören unter `app` → `environment` in die `docker-compose.override.yml`, so wie beim [Videotext](doc:epg) gezeigt.

| Variable | Vorgabe | Wirkung |
|---|---|---|
| `STREAMCOW_TELETEXT` | 0 | 1 schaltet den Videotext ein |
| `STREAMCOW_EPG_CACHE_MB` | 32 | Arbeitsspeicher für das Programm |
| `STREAMCOW_IDLE_TRIM_S` | 300 | gibt nach so vielen Sekunden Leerlauf Speicher frei |

## Lizenzen

Der Server steht unter der MIT-Lizenz, das Kodi-Add-on unter GPL-2.0-or-later. StreamCow ist ein unabhängiges Projekt ohne Verbindung zu TV-Anbietern, Kodi, Plex oder Tvheadend.
