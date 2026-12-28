---
slug: plex
nav: 24/7-Sender aus Plex
title: 24/7-Sender aus Plex-Playlists bauen mit StreamCow
description: Aus jeder Plex-Playlist macht StreamCow einen TV-Sender mit Programm und Rückschau. So verbindest du Plex, legst Playlists an und stellst die Nummern ein.
---
# 24/7-Sender aus Plex

Aus jeder Video-Playlist in Plex macht StreamCow einen Sender, der rund um die Uhr läuft, mit Programm und Rückschau. Schaut niemand, entsteht auch kein Datenverkehr.

![24/7-Sender im Kodi-Programm](247 "Drei Sender aus Plex im Kodi-Programm")

## Plex verbinden

1. **Provider** → **Provider hinzufügen** → **Plex**.
2. Klicke auf **Bei Plex anmelden** und bestätige auf der Plex-Seite. Das Fenster merkt selbst, wenn du fertig bist.
3. Alternativ geht **Mit Benutzername und Passwort anmelden**, auch mit Code aus der Authenticator-App.
4. StreamCow holt die Playlists und legt für jede einen Sender an.

Das gilt auch für weitere Benutzer deines Plex-Servers, die auf der Karte unter **Plex-Benutzer** stehen.

## Eine Playlist wird ein Sender

- Der Sender heißt `24x7` plus Name der Playlist.
- Die Titel laufen in der Reihenfolge der Playlist, danach beginnt sie von vorn.
- Das Programm reicht 14 Tage voraus und ab Werk 14 Tage zurück.
- Änderst du die Playlist, läuft die aktuelle Sendung zu Ende, danach gilt der neue Plan.
- Löschst du sie in Plex, verschwindet auch der Sender.

Playlists kannst du in Plex anlegen oder in StreamCow unter **24/7-Sender** → **Playlists**. Für die Suche nach Titeln liest StreamCow einmal am Tag den Katalog ein, sofort geht es mit **Katalog einlesen** auf der Plex-Karte.

![Playlist mit fünf Filmen und Laufzeiten](plexlist "Eine Playlist in StreamCow")

## Plex über einen VPN-Proxy

Ohne eigenen Proxy verbindet sich StreamCow direkt mit Plex. Sobald es unter **Proxys** einen Eintrag mit eingeschaltetem **VPN (für Plex erlaubt)** gibt, läuft Plex nur noch über solche Proxys. Sind alle davon ausgeschaltet, bleibt Plex ohne Verbindung, statt direkt hinauszugehen. Normale Proxys nutzt Plex nie. Wie du einen anlegst, steht unter [Proxys und DNS](doc:network).

## Nummern und Rückschau

Unter **Einstellungen** → **Automatik**:

| Feld | Bedeutung |
|---|---|
| **Automatischer Abgleich** | prüft Plex laufend auf neue, geänderte und gelöschte Playlists |
| **Erste Sendernummer** | ab hier stehen die 24/7-Sender alphabetisch, belegte Nummern werden übersprungen |
| **Rückschau (Tage)** | 1 bis 30 Tage |
| **Neu aufbauen** | schreibt Sendeplan und Programm aller Sender neu |

## Wenn etwas nicht passt

- **Kein Sender erschienen:** Nur Video-Playlists zählen, keine Musik. Mit **Jetzt abgleichen** auf der Karte startest du den Abgleich sofort.
- **Playlist in Plex und StreamCow geändert:** Die Karte fragt, welche Fassung gelten soll.
- **Es ruckelt:** Passende Formate werden nur kopiert, andere muss der Server umrechnen. Das kostet Rechenleistung.
