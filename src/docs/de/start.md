---
slug: erste-schritte
nav: Erste Schritte
title: Erste Schritte mit StreamCow nach der Installation
description: Zum ersten Mal anmelden, eine Quelle hinzufügen, Sender ansehen und das erste Gerät koppeln. Dazu ein Rundgang durch die Oberfläche von StreamCow.
---
# Erste Schritte

Der Server läuft. Jetzt meldest du dich an, legst die erste Quelle an und schaust den ersten Sender.

## Anmelden

Öffne die Adresse der Verwaltung, zum Beispiel `https://192.168.1.10:8443`. Bei einem selbst signierten Zertifikat warnt der Browser beim ersten Mal. Das ist normal, du kannst die Warnung bestätigen.

![Anmeldeseite mit Feldern für Benutzername und Passwort](d-login "Anmelden mit admin und dem Passwort aus der Installation")

Passwort vergessen? Der Installationsbefehl setzt ein neues:

```installer
--reset-password
```

## Die erste Quelle

1. Öffne **Provider** und klicke auf **Provider hinzufügen**.
2. Wähle deinen Anbieter. Unter dem Namen steht, ob du ein Konto brauchst.
3. Melde dich mit den Zugangsdaten deines Abos an.
4. StreamCow lädt die Senderliste und ordnet sie ein. Mit **Senderliste ansehen** springst du direkt dorthin.

![Auswahl der Provider in einer Seitenleiste](add "Provider hinzufügen: oben die Anbieter, darunter Telerising und eigene Quellen")

Du willst erst einmal ohne Konto testen? ORF ON und Yallo brauchen keine Anmeldung, Zattoo und Teleboy gehen auch anonym. Die Anbieter prüfen allerdings, aus welchem Land du kommst.

## Der erste Sender

Öffne **Jetzt**. Jede Kachel ist ein Sender mit der laufenden Sendung, das Abspielsymbol startet ihn direkt im Browser. Damit weißt du, dass Quelle und Server funktionieren, bevor du den Fernseher einrichtest.

Danach richtest du [Kodi](doc:kodi) ein oder koppelst ein anderes Gerät.

## Rundgang durch die Oberfläche

| Bereich | Seiten |
|---|---|
| Start | **Jetzt** zeigt laufende Sender, Zuschauer und den Zustand der Quellen |
| Fernsehen | **Programm**, **Sender**, **Aufnahmen**, **24/7-Sender** |
| Quellen | **Provider**, **Proxys**, **DNS**, **EPG-Quellen**, **Videotext** |
| Zuschauer | **Meine Geräte**, **Stream-Zugänge**, **Senderlisten**, **Statistik**, **Live**, **Nutzer**, **Pakete**, **Kodi einrichten** |
| System | **Status**, **Einstellungen**, **Über StreamCow** |

- Die Suche oben öffnest du mit Strg+K. Sie findet Sender, Sendungen, Aufnahmen und Einstellungen.
- Sprache (Deutsch, Englisch) und helles oder dunkles Design stellst du oben rechts um.
- In den **Einstellungen** speichert jede Karte für sich. Über **Einstellung suchen** findest du ein Feld, ohne den Reiter zu kennen.

## Gleich mit erledigen

- Dein eigenes **Stream-Limit** unter **Nutzer** erhöhen, wenn du auf mehreren Geräten gleichzeitig schauen willst. Ab Werk ist es 1.
- [Aufnahmeverzeichnis und Aufbewahrung](doc:recordings) prüfen. Ab Werk werden Aufnahmen nach 30 Tagen gelöscht.
- Ein [Backup](doc:maintenance) einrichten.
- Für andere Personen eigene [Nutzer](doc:users) anlegen, statt das Passwort von `admin` weiterzugeben.
