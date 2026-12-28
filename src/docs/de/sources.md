---
slug: eigene-quellen
nav: Eigene Quellen
title: M3U, Xtream und einzelne Streams in StreamCow
description: Eigene M3U-Playlists, Xtream-Zugänge und einzelne Streams in StreamCow einbinden, automatisch aktualisieren und mit vorhandenen Sendern zusammenführen.
---
# Eigene Quellen: M3U, Xtream, einzelne Streams

Neben TV-Abos kannst du eigene Listen einbinden. Sie landen in derselben Senderliste und können auch als Ersatz einspringen, wenn eine andere Quelle ausfällt.

## M3U-Liste oder Stream-Link

1. **Provider** → **Provider hinzufügen** → **Eigene M3U / Stream-Link**.
2. Füge den Link ein oder lade eine Datei hoch.
3. Klicke auf **Erkennen**. StreamCow prüft den Inhalt und sagt dir, ob es eine Liste oder ein einzelner Sender ist.
4. Vergib einen Namen und klicke auf **Speichern**.

![Dialog zum Anlegen einer eigenen M3U-Liste](d-src-m3u "Ein Link genügt, der Rest wird erkannt")

Für einzelne Sender gehen HLS, DASH, MPEG-TS, RTSP, RTMP und UDP.

### Einstellungen der Liste

Auf der Karte der Quelle öffnet **Einstellungen** diese Felder:

![Einstellungen einer eigenen Playlist](d-src-edit "Gruppen, User-Agent, EPG-Link und automatisches Neuladen")

| Feld | Wofür |
|---|---|
| **Nur diese Gruppen übernehmen** | eine Gruppe je Zeile, leer heißt alle |
| **User-Agent (optional)** | nur ändern, wenn der Anbieter einen bestimmten verlangt |
| **EPG-Link (optional)** | Programm im XMLTV-Format. StreamCow legt daraus eine EPG-Quelle an. |
| **Automatisch neu laden** | neue Sender kommen dazu, verschwundene fallen weg |
| **Wie oft** | von stündlich bis wöchentlich |

Ist eine Liste beim Neuladen plötzlich leer oder viel kleiner als sonst, entfernt StreamCow zur Sicherheit nichts.

## Xtream Codes

1. **Provider hinzufügen** → **Xtream Codes**.
2. **Server (IP oder Hostname)**, **Port**, **Benutzer** und **Passwort** eintragen.
3. **Anmelden und Sender laden**.

Übernommen werden die Live-Sender, keine Filme und Serien.

Hast du bei demselben Anbieter mehrere Zugänge (Lines), lege nicht mehrere Quellen an. Klicke auf der Karte auf **+ Identität** und gib Benutzer und Passwort der weiteren Line ein. StreamCow verteilt die Wiedergaben dann auf alle Lines. **Streams je Line** steht ab Werk auf 1.

## Manueller Provider

**Manueller Provider** ist eine Liste, die du von Hand pflegst: Jeder Eintrag ist ein Sender mit eigener Adresse. Praktisch für ein paar Kameras oder feste Streams.

## Sender zuordnen

Neue Sender deiner Liste sollen oft denselben Sender ergänzen, den du schon von einem Abo hast. Dafür gibt es zwei Wege:

- **Automatisch zuordnen** auf der Karte der Quelle: Gleiche Namen finden von selbst zusammen, HD, SD und Länderkürzel spielen keine Rolle.
- Unklare Fälle sammelt die Seite **Zuordnung**. Prüfe den Vorschlag und klicke auf **Bestätigen** oder **Ablehnen**.

![Seite Zuordnung mit Vorschlägen und Sicherheit in Prozent](d-assign "Vorschläge prüfen. Ohne deine Bestätigung ändert sich nichts.")

Optional hilft eine KI bei schwierigen Namen. Unter **KI-Endpunkt** trägst du dafür einen OpenAI-kompatiblen Dienst ein. Ohne ihn vergleicht StreamCow nur die Namen.
