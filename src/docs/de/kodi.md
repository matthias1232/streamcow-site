---
slug: kodi
nav: Kodi
title: StreamCow in Kodi einrichten: Add-on, Kopplung, Bedienung
description: Das StreamCow-Add-on in Kodi 21 oder 22 installieren, den Fernseher per Code koppeln und Rewind-Leiste, Qualität, Untertitel und Videotext bedienen.
---
# Kodi einrichten und bedienen

Dein Server liefert das Add-on für Kodi selbst aus. Du brauchst Kodi 21 oder 22 auf Android TV, Fire TV, Windows, Linux, macOS oder einem Raspberry Pi. Auf Xbox, iPhone, iPad und Apple TV geht es nicht.

## 1. Add-on installieren

Die genaue Adresse für deinen Server steht unter **Kodi einrichten**.

![Seite Kodi einrichten mit Adresse und vier Schritten](d-kodi "Adresse und Schritte auf deinem eigenen Server")

1. Erlaube in Kodi unter *Einstellungen → System → Addons* die Option *Unbekannte Quellen*.
2. Gehe zu *Einstellungen → Dateimanager → Quelle hinzufügen* und trage die Adresse ein: `https://<server>/repo/`. Als Name passt „StreamCow“.
3. Öffne *Addons → Aus ZIP-Datei installieren*, wähle die Quelle „StreamCow“ und dort `repository.streamcow-….zip`.
4. Öffne *Aus Repository installieren → StreamCow Repository → PVR-Clients → StreamCow* und installiere das Add-on.

> [!NOTE] Mit selbst signiertem Zertifikat lautet die Adresse `https://<server>/repo/|verifypeer=false`, sonst kann Kodi die Quelle nicht öffnen.

Auf CoreELEC, LibreELEC mit Raspberry Pi 2 und anderen Systemen mit 32-Bit-ARM installierst du stattdessen das **Repository für 32-Bit-ARM**. Der Link steht auf derselben Seite.

## 2. Koppeln

1. Öffne die Einstellungen des Add-ons: *Addons → Benutzer-Addons → PVR-Clients → StreamCow → Konfigurieren*.
2. Trage unter **Server-Adresse** die Adresse ein, zum Beispiel `https://tv.example.org`. Ohne Port gilt 443.
3. Nur bei selbst signiertem Zertifikat: **Jedem Zertifikat vertrauen** einschalten.
4. Wähle **Gerät koppeln**. Am Fernseher erscheinen ein Code und ein QR-Code.
5. Scanne den QR-Code mit dem Handy oder öffne im Browser **Meine Geräte** → **Gerät koppeln** und gib den Code ein. Bestätige.

![Kopplungscode mit QR-Code in Kodi](pair "Am Fernseher")

![Dialog Gerät koppeln im Browser](d-pair "Im Browser")

Nach wenigen Sekunden erscheinen Sender und Programm. Jedes Gerät steht danach unter **Meine Geräte** und lässt sich dort umbenennen oder mit **Sperren** abschalten.

## Fernsehen

![Senderliste in Kodi](channels "Senderliste mit laufender Sendung")

Im Programm zeigen zwei Punkte, was mit einer Sendung noch geht: Grün heißt ansehen, Blau heißt nachträglich [aufnehmen](doc:recordings). Um etwas Verpasstes zu sehen, gehst du im Programm zurück, öffnest die Sendung und wählst *Sendung ansehen*.

![Programm in Kodi mit grünen und blauen Punkten](guide "Programm mit Punkten")

## Die Rewind-Leiste

Drücke während der Wiedergabe nach links, dann erscheint die Sendung als Zeitleiste.

![Rewind-Leiste mit Wiedergabeposition, Ziel und Werbeblöcken](r-open "Weiß ist die Wiedergabe, Gelb das Ziel, Rot ist Live, Lila ist Werbung")

| Taste | Wirkung |
|---|---|
| Links, Rechts | Ziel um 10 Sekunden verschieben, gedrückt halten geht schneller |
| Hoch | Anfang der Sendung, noch einmal für die Sendung davor |
| Runter | nächste Sendung |
| OK | springen |
| Stopp | zurück zu Live |
| Zurück | abbrechen |

Rechts oben steht, wie weit du bei diesem Sender zurückspulen kannst und welche Quelle gerade das Bild liefert.

### Werbeblöcke

Lila Balken zeigen, wann im Sender Werbung lief. Steht das Ziel in einem Block, liest du darüber, bis wann er dauert. Hältst du dort rechts gedrückt, stoppt das Ziel am Ende der Werbung.

![Rewind-Leiste, das Ziel steht in einem Werbeblock](r-ads "Ziel in der Werbung, mit Uhrzeit des Endes")

Die Zeiten kommen aus den Schnittmarken der Sender. Sie erscheinen nur, wenn einer deiner Anbieter sie für den Sender mitliefert, derzeit Joyn oder xploreTV. Welcher Anbieter was kann, steht auf der [Startseite](home#providers). StreamCow springt nicht von selbst über Werbung und schneidet sie nicht aus Aufnahmen.

## Wenn es ruckelt

In der Player-Leiste gibt es den Knopf für Qualität und Verbindung. Der Test misst die Verbindung zum Server und schlägt passende Werte für Qualität und Puffer vor, die du mit einem Klick übernimmst.

![Fenster Qualität und Verbindung mit Messwerten](r-result "Messung mit Empfehlung")

## Untertitel, Ton, Videotext

- Untertitel und Tonspuren wählst du wie gewohnt im Player.
- **Bevorzugte Tonspur** in den Einstellungen legt fest, ob ein Sender mit Dolby oder Stereo startet.
- Videotext musst du [auf dem Server einschalten](doc:epg). Danach hat der Player einen eigenen Knopf dafür.

## Verschlüsselte Sender

Android bringt das nötige Widevine-Modul mit. Unter Linux und Windows muss es in Kodi eingerichtet sein. Ein Gerät ohne Widevine blendet die Sender aus, die es nicht abspielen kann.

## Einstellungen des Add-ons

![Einstellungen des Add-ons in Kodi](settings "Einstellungen in Kodi")

| Einstellung | Wofür |
|---|---|
| **Stream-Format** | DASH ist die Vorgabe. HLS nur nehmen, wenn DASH Probleme macht. |
| **Untertitelspuren laden** | ausschalten, wenn du nie Untertitel nutzt |
| **Bevorzugte Tonspur** | Automatisch, Dolby oder Stereo |
| **Gerät entkoppeln** | trennt Kodi vom Server |

## Updates

Kodi holt neue Fassungen von deinem Server, beim Start und alle 24 Stunden. Dafür muss *Einstellungen → System → Addons → Aktualisierungen* auf *Aktualisierungen automatisch installieren* stehen. Neue Fassungen kommen mit den [Updates von StreamCow](doc:maintenance) auf den Server.
