---
nav: Übersicht
title: StreamCow Dokumentation: Einrichten und bedienen
description: Die komplette Anleitung zu StreamCow: installieren, Provider und Playlists anbinden, Kodi koppeln, aufnehmen, Nutzer anlegen, aktualisieren und sichern.
---
# StreamCow einrichten und bedienen

StreamCow läuft auf deinem eigenen Server und macht aus Streaming-Abos, Playlists und Plex eine gemeinsame Senderliste für Kodi, den Browser und andere Apps. Hier steht, wie du es einrichtest und was jede Seite der Oberfläche tut.

![Startseite der Oberfläche mit Kacheln der laufenden Sender](now "Die Seite „Jetzt“: was läuft, wer schaut und ob die Quellen in Ordnung sind")

## Der schnellste Weg zum ersten Bild

1. [Server installieren](doc:install): ein Befehl auf einem Linux-Rechner, eine fertige VM, ein [Proxmox-Container](doc:proxmox) oder eine [Compose-Datei](doc:compose).
2. [Anmelden und die erste Quelle anlegen](doc:start), zum Beispiel ein TV-Abo oder eine M3U-Liste.
3. [Kodi verbinden](doc:kodi) oder gleich [im Browser schauen](doc:browser).

Rechne für diese drei Schritte mit einer guten halben Stunde. Alles Weitere kannst du später nach und nach einstellen.

## Was willst du tun?

| Ziel | Kapitel |
|---|---|
| Ein TV-Abo wie Zattoo, Joyn oder waipu.tv einbinden | [Provider](doc:providers) |
| o2 TV, blue TV, Salt TV und andere über Telerising nutzen | [Telerising und easyEPG](doc:telerising) |
| Eine eigene M3U- oder Xtream-Quelle anlegen | [Eigene Quellen](doc:sources) |
| Einen Sender aus einer Plex-Playlist bauen | [24/7-Sender aus Plex](doc:plex) |
| Einen Provider über Proxy oder SmartDNS leiten | [Proxys und DNS](doc:network) |
| Sender sortieren und Ersatzquellen festlegen | [Senderliste](doc:channels) |
| Sendungen aufnehmen | [Aufnahmen](doc:recordings) |
| VLC oder eine IPTV-App verbinden | [Andere Apps](doc:apps) |
| Familie oder Freunden einen Zugang geben | [Nutzer und Pakete](doc:users) |
| Von unterwegs schauen | [Adresse, Ports und Zertifikat](doc:access) |
| Sender, Programm und Plex von einer KI einrichten lassen | [KI-Assistent](doc:assistant) |
| Aktualisieren und sichern | [Wartung](doc:maintenance) |
| Einen Fehler finden | [Fehlersuche](doc:trouble) |
| Feineinstellungen in der `.env` nachschlagen | [Umgebungsvariablen](doc:env) |

## So hängt alles zusammen

- **Provider** sind deine Quellen: TV-Abos, Telerising, eigene Listen und Plex.
- Jeder Sender einer Quelle ist zunächst ein eigener Dienst. StreamCow fasst gleiche Dienste zu einem Sender mit mehreren Quellen zusammen.
- Deine Geräte sprechen nur mit StreamCow, nie direkt mit dem Anbieter.
- Verschlüsselte Sender bleiben auf dem ganzen Weg verschlüsselt. Entschlüsselt wird erst auf deinem Gerät, mehr dazu unter [Technik](doc:internals).

## Was StreamCow nicht ist

- Es bringt keine Sender mit. Du brauchst bei jedem Anbieter dein eigenes Konto und musst dessen Bedingungen einhalten.
- Es unterstützt keine Antennen-, Kabel- oder Satellitenkarten. Dafür ist Tvheadend die richtige Wahl.
- Verschlüsselte Sender lassen sich ansehen, aber nicht aufnehmen.

> [!NOTE] Fett gedruckte Begriffe stehen genau so in der Oberfläche. Die Bilder stammen aus einem Testserver, fast alle Sender darauf sind erfunden.
