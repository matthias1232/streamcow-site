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

Die Verwaltung im Browser arbeitet selbst über diese API. Alles, was du dort einstellst, geht deshalb auch aus eigenen Skripten.

Die Beschreibung aller Endpunkte liegt auf deinem Server unter `https://<server>:8443/docs`, auf Deutsch, Englisch und Spanisch:

- **Swagger UI:** zum Ausprobieren. Anfragen von dort laufen mit deiner Anmeldung und ändern echte Daten.
- **ReDoc:** zum Nachlesen, mit Suche und fertigen Beispielen für 14 Sprachen und Werkzeuge.
- **OpenAPI-Datei:** die Beschreibung nach OpenAPI 3.1 zum Herunterladen, etwa um einen Client zu erzeugen.

Skripte melden sich einmal an und schicken das Token bei jeder Anfrage mit:

```bash
export STREAMCOW_TOKEN=$(curl -fsS https://SERVER:8443/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"username": "admin", "password": "…"}' | jq -r .access_token)
curl -fsS https://SERVER:8443/api/channels -H "Authorization: Bearer $STREAMCOW_TOKEN"
```

Das Token gilt 15 Minuten, `POST /api/auth/refresh` erneuert es. Bei einem selbst signierten Zertifikat muss der Aufrufer ihm vertrauen, bei curl mit `--cacert`.

## Daten importieren

Aus einem anderen System übernimmst du Zugänge, Sender, Nutzer und Playlists mit einer JSON-Datei:

```bash
docker compose exec -T app python -m streamcow.cli import --dry-run - < import.json
docker compose exec -T app python -m streamcow.cli import - < import.json
```

Der erste Befehl zählt nur, der zweite schreibt.

## Umgebungsvariablen

Feineinstellungen, die es in der Oberfläche nicht gibt, stehen mit Vorgabe und möglichen Werten unter [Umgebungsvariablen](doc:env).

## Lizenzen

Der Server steht unter der MIT-Lizenz, das Kodi-Add-on unter GPL-2.0-or-later. StreamCow ist ein unabhängiges Projekt ohne Verbindung zu TV-Anbietern, Kodi, Plex oder Tvheadend.
