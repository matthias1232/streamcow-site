---
slug: umgebungsvariablen
nav: Umgebungsvariablen
title: StreamCow: alle Variablen der .env mit Vorgabe
description: Alle Umgebungsvariablen von StreamCow mit Vorgabe und möglichen Werten, vom Port über anonyme Identitäten und Videotext bis zu 24/7-Sendern.
---
# Alle Umgebungsvariablen

Fast alles stellst du in der Oberfläche ein. Für den Rest gibt es Variablen in der Datei `/opt/streamcow/.env`. Hier stehen alle mit Vorgabe und möglichen Werten. Du brauchst nur die, die du ändern willst.

## Variablen setzen

Die Variablen unter [Grundeinstellungen](#grundeinstellungen) wirken direkt aus der `.env`. Alle anderen kommen erst beim Server an, wenn du die Datei einmal durchreichst. Gibt es die `docker-compose.override.yml` schon, ergänze darin nur die Zeile `env_file: .env` unter `app`. Sonst lege sie als root an:

```bash
cd /opt/streamcow
cat > docker-compose.override.yml <<'EOF'
services:
  app:
    env_file: .env
EOF
```

Die Datei bleibt bei Updates erhalten.

Danach genügt eine Zeile je Variable am Ende der `.env`, zum Beispiel:

```text
STREAMCOW_ANON_IDENTITIES=3
STREAMCOW_TELETEXT=1
```

```bash
docker compose up -d
```

Der letzte Befehl übernimmt die Änderung und startet den Server dabei neu. Laufende Wiedergaben brechen kurz ab. `docker compose restart` reicht nicht.

> [!TIP] Zurück zur Vorgabe geht es, indem du die Zeile löschst. Ein leerer Wert ist nicht überall dasselbe wie die Vorgabe. Schreib Dezimalzahlen mit Punkt. Startet der Server nach einer Änderung nicht mehr, zeigt `docker compose logs app` den Grund.

## Kürzel der Anbieter

Einige Variablen erwarten eine Liste von Anbietern. Gemeint sind diese Kürzel:

| Anbieter | Kürzel |
|---|---|
| xploreTV | `xploretv` |
| Joyn Deutschland, Österreich | `joyn`, `joynat` |
| ORF ON | `orfon` |
| PŸUR | `pyurde` |
| simpliTV | `simplitv` |
| Teleboy | `teleboych` |
| waipu.tv | `waipu` |
| Yallo | `yalloch` |
| Zattoo Deutschland, Österreich, Schweiz | `zattoode`, `zattooat`, `zattooch` |
| Eigene Playlists | `custom` |

## Grundeinstellungen

Diese Werte schreibt der Installer. Adresse, Ports und Zertifikat gelten nur beim ersten Start, danach zählt die Einstellung in StreamCow, siehe [Adresse, Ports und Zertifikat](doc:access).

```env setup
```

## Nur für den Installer

Beide gehören nicht in die `.env`, sondern vor den Aufruf von `sh`, zum Beispiel `sudo STREAMCOW_ENGINE=podman sh`.

```env installer
```

## Provider und Identitäten

Was eine Identität ist, steht unter [Provider](doc:providers#gleichzeitige-streams-und-identitaeten).

```env accounts
```

## Wiedergabe und Quellenwechsel

```env sessions
```

## Streams und Rückschau

```env streams
```

## Prüfung der Quellen

```env scan
```

## Programm

```env epg
```

## Videotext

```env teletext
```

## Plex

```env plex
```

## 24/7-Sender aus Plex

Die Vorgaben halten den Datenverkehr klein. Für die meisten Server sind nur die ersten fünf interessant.

```env p247
```

## Kodi-Add-on

```env kodi
```

## Anmeldung und Sicherheit

```env security
```

## Leistung und Speicher

Ändere hier nur etwas, wenn du ein bestimmtes Problem lösen willst.

```env performance
```

## Protokoll und Fehlersuche

```env debug
```

## Interne Werte

Diese Werte setzt das Image oder die Compose-Datei passend, oder sie sind für Entwickler gedacht. Lass sie, wie sie sind.

```env internal
```
