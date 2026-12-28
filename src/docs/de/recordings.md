---
slug: aufnahmen
nav: Aufnahmen
title: Sendungen aufnehmen mit StreamCow: Timer und Serien
description: Einzelne Sendungen, ganze Serien und sogar schon gelaufene Sendungen mit StreamCow aufnehmen. Mit Speicherort, Aufbewahrung, Vorlauf und Grenzen.
---
# Aufnahmen

StreamCow nimmt auf dem Server auf. Kodi oder der Browser müssen dafür nicht laufen.

## Was sich aufnehmen lässt

| | Unverschlüsselte Quelle | Nur mit Widevine |
|---|---|---|
| Kommende Sendung | ja | nein |
| Laufende Sendung | ja, der verpasste Anfang kommt aus der Rückschau | nein |
| Bereits gelaufen | ja, bis 3 Tage zurück, soweit die Quelle reicht | nein |

Hat ein Sender mehrere Quellen, genügt eine unverschlüsselte. Ob du eine Sendung aufnehmen darfst, regeln Gesetz und die Bedingungen deines Anbieters.

## Aufnehmen

**In Kodi:** Sendung im Programm auswählen und *Aufnehmen* drücken. Ein blauer Punkt zeigt, dass es auch nachträglich noch geht.

**Im Browser:** Sendung unter **Programm** öffnen und aufnehmen, oder unter **Aufnahmen** im Reiter **Timer** mit **Timer anlegen** eine feste Zeit eintragen.

![Liste fertiger Aufnahmen in Kodi](recordings "Aufnahmen in Kodi")

## Serienregeln

1. **Aufnahmen** → **Serienregeln** → **Serienregel anlegen**.
2. Titel und Wochentage eintragen. **Volltextsuche** sucht auch in Untertitel und Beschreibung.
3. **Max. Aufnahmen** begrenzt die Zahl, 0 heißt unbegrenzt.
4. **Anwenden** legt die Timer für das schon bekannte Programm sofort an.

![Serienregeln im Browser](autorec "Eine Regel für eine Krimiserie")

Eine Regel gilt für alle Sender. Je genauer der Titel, desto weniger unerwünschte Treffer.

## Speicherort und Aufbewahrung

Unter **Einstellungen** → **Aufnahmen**:

![Einstellungen, Reiter Aufnahmen](d-set-rec "Einstellungen, Reiter „Aufnahmen“")

| Feld | Ab Werk | Bedeutung |
|---|---|---|
| **Aufnahmeverzeichnis** | `/data/dvr` | Pfad im Container, nicht auf dem Server |
| **Aufbewahrung (Tage)** | 30 | ältere Aufnahmen werden gelöscht, 0 behält alles |
| **Vorlauf (Minuten)** | 10 | beginnt früher |
| **Nachlauf (Minuten)** | 10 | endet später |

> [!WARNING] Willst du Aufnahmen dauerhaft behalten, stelle die Aufbewahrung auf 0.

### Auf eine andere Platte aufnehmen

Lass das Aufnahmeverzeichnis auf `/data/dvr` und hänge dort deinen Ordner ein, hier `/mnt/tv`. Als root:

```bash
mkdir -p /mnt/tv
chown 1000:1000 /mnt/tv
cd /opt/streamcow
nano docker-compose.override.yml
```

Inhalt der Datei. Gibt es sie schon, ergänze nur die letzten beiden Zeilen unter `app`:

```text
services:
  app:
    volumes:
      - /mnt/tv:/data/dvr
```

Danach `docker compose up -d`. Vorhandene Aufnahmen kopierst du am besten vorher in den neuen Ordner.

## Abspielen und herunterladen

Aufnahmen erscheinen in Kodi unter *TV* → *Aufnahmen* und im Browser unter **Aufnahmen**. Zuschauer sehen auf ihrer eigenen Seite nur ihre eigenen Aufnahmen und können sie dort auch herunterladen.
