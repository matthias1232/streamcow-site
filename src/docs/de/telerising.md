---
slug: telerising
nav: Telerising und easyEPG
title: Telerising und easyEPG in StreamCow nutzen
description: Telerising und easyEPG sind in StreamCow schon eingebaut. So fügst du o2 TV, blue TV, Salt TV und weitere Anbieter hinzu und holst fehlende Programmdaten.
---
# Telerising und easyEPG

Beide Programme sind im StreamCow-Image vorinstalliert und fertig verbunden. Telerising bringt viele weitere TV-Anbieter, easyEPG liefert Programmdaten für Sender ohne eigenes Programm. Du musst nichts zusätzlich installieren.

![Einstellungen, Reiter Dienste, mit Telerising und easyEPG](services "Einstellungen, Reiter „Dienste“: beide laufen")

## Einen Anbieter über Telerising hinzufügen

1. Öffne **Einstellungen** → **Dienste** und lass dir bei Telerising mit **Anzeigen** das Passwort zeigen.
2. Klicke auf **Anbieter in Telerising verwalten**. Die Oberfläche öffnet sich auf Port 5000.
3. Melde dich dort mit dem Passwort an und füge deinen Anbieter mit deinen Zugangsdaten hinzu.
4. Nach wenigen Sekunden erscheint er in StreamCow unter **Provider**, Reiter **Telerising**.

![Oberfläche von Telerising mit einem angemeldeten Anbieter](telerising "Telerising, hier auf Englisch: Der Status OK heißt, dass der Anbieter angemeldet ist")

Über Telerising laufen unter anderem o2 TV, 1&1 TV, M-net TVplus, NetTV, blue TV Air, Salt TV, SAK TV und Monaco Telecom TV. Die ganze Liste steht auf der [Startseite](home#providers).

## Die Karte in StreamCow

Jeder Anbieter wird ein eigener Provider mit eigener Priorität, eigenen Streams und eigenen Proxys.

![Karte eines Telerising-Servers mit Zustandsanzeigen](trcard "Die Punkte zeigen, ob Telerising erreichbar, angemeldet und die Anbieterliste geladen ist")

- **Anbieter wählen** legt fest, welche Anbieter StreamCow übernimmt, mit wie vielen Streams und welcher Priorität.
- **Jetzt abgleichen** holt Änderungen sofort.
- Alle 30 Sekunden prüft StreamCow, ob alles läuft. Fällt ein Anbieter aus, nimmt StreamCow so lange andere Quellen.

## Ein eigenes Telerising anbinden

Läuft bei dir schon ein Telerising, wähle unter **Provider hinzufügen** den Punkt **Telerising API**. Trage Adresse und Passwort ein und klicke auf **Scannen**. Danach wählst du die Anbieter aus und bestätigst mit **Übernehmen**.

## Passwort, API-Code und Ausgang

Alles unter **Einstellungen** → **Dienste**:

- **Passwort** schützt die Oberfläche von Telerising. Beim Ändern startet Telerising kurz neu, laufende Sender überbrückt StreamCow.
- **API-Code (API protection code)** verhindert, dass jemand Senderlisten direkt bei Telerising abholt. StreamCow stellt sich selbst darauf um.
- **Internet-Ausgang von Telerising** leitet alle Telerising-Anbieter über einen Proxy. Teleboy braucht dort zum Beispiel einen Ausgang in der Schweiz.

## easyEPG

easyEPG holt Programmdaten für Sender, bei denen der Anbieter keine liefert.

1. Klicke unter **Einstellungen** → **Dienste** auf **easyEPG öffnen**.
2. Wähle dort deine Sender aus und speichere.
3. Zurück in StreamCow startet **Programm jetzt holen** den ersten Abruf.

![Oberfläche von easyEPG mit Senderliste und laufendem Abruf](easyepg "easyEPG, hier auf Englisch: gewählte Sender, während das Programm geladen wird")

StreamCow liest das Ergebnis als EPG-Quelle ein. Wie Quellen und Sender zusammenfinden, steht unter [Programm und Videotext](doc:epg).

easyEPG hat ab Werk kein Passwort, ist aber nur aus dem Heimnetz erreichbar. Setzt du eines, lautet der Benutzername `streamcow`.

## Abschalten und aktualisieren

Brauchst du einen der beiden nicht, schalte **Aktiviert** aus. Neue Versionen kommen mit den [Updates](doc:maintenance) von StreamCow.

Dank an sunsettrack4 und DEvmIb für beide Projekte. Hilfe zu Telerising und easyEPG selbst gibt es im [Kodinerds-Forum](https://www.kodinerds.net/thread/72127/).
