---
slug: nutzer
nav: Nutzer und Pakete
title: Nutzer, Pakete und Limits in StreamCow verwalten
description: Familie und Freunden eigene Zugänge geben, mit Paketen Rechte und Limits festlegen, Registrierung und Google-Anmeldung steuern und Wiedergaben beenden.
---
# Nutzer, Pakete und Limits

Gib anderen Personen ein eigenes Konto. Dann kannst du Rechte und Limits je Person festlegen und einen Zugang jederzeit entziehen, ohne dein eigenes Passwort zu ändern.

> [!WARNING] Viele Abos gelten nur für einen Haushalt. Prüfe die Bedingungen deiner Anbieter, bevor du Zugänge weitergibst.

## Rollen

| Rolle | Darf |
|---|---|
| **Admin** | alles |
| **Operator** | verwalten, aber ohne **Live**, **Nutzer** und **Pakete** |
| **Endnutzer** | nur die [Seite für Zuschauer](doc:browser), so weit das Paket reicht |

Für Admins und Operatoren gilt kein Paket, sondern das **Stream-Limit** auf ihrer Karte unter **Nutzer**. Es steht ab Werk auf 1. Willst du selbst auf mehreren Geräten gleichzeitig schauen, erhöhe es dort.

## Zuerst ein Paket

Ein Paket legt fest, was ein Endnutzer darf. Neue Konten bekommen automatisch das Standard-Paket, und das erlaubt ab Werk nur die Anmeldung.

1. **Pakete** → **Paket anlegen**.
2. Unter **Rechte** einschalten, was erlaubt sein soll: **Live-TV**, **Programm (EPG)**, **Rückschau**, **Aufnahmen**, **24/7-Sender** und so weiter.
3. Unter **Limits** Geräte, Streaming-Zugänge und gleichzeitige Streams festlegen. 0 Streams sperrt jede Wiedergabe.
4. **Alle Sender** ausschalten, wenn nur bestimmte Provider oder Gruppen erlaubt sein sollen.
5. **Laufzeit** wählen und **Speichern**.

![Dialog zum Anlegen eines Pakets](d-package-edit "Rechte, Limits, Sender und Laufzeit")

Passen Einstellungen nicht zusammen, etwa Live-TV ohne Streams, weist dich StreamCow darauf hin.

## Dann der Nutzer

1. **Nutzer** → **Nutzer anlegen**.
2. Benutzername und Passwort vergeben, Rolle **Endnutzer** und das Paket wählen.
3. **Anlegen**. Danach kann sich die Person unter `https://<server>` anmelden.

![Dialog zum Anlegen eines Nutzers](d-user-add "Das Paket gilt sofort")

![Nutzerliste mit Paket und Verbrauch](d-users "Jede Karte zeigt Paket, Geräte, Zugänge und Streams")

- **Paket zuordnen** wechselt das Paket oder verlängert es. Einzelne Limits lassen sich dort für eine Person abweichend setzen.
- **Sofort beenden** beendet das Paket.
- **Passwort setzen** hilft, wenn jemand seines vergessen hat.
- Läuft ein Paket ab, gilt wieder das Standard-Paket.

## Registrierung und Google

Unter **Einstellungen** → **Anmeldung & Konten**:

![Einstellungen, Reiter Anmeldung und Konten](d-set-accounts "Portal, offene Konten und Google-Login")

| Schalter | Wirkung |
|---|---|
| **Portal eingeschaltet** | ohne ihn kann sich kein Endnutzer anmelden |
| **Registrierung erlauben** | Besucher legen selbst ein Konto an |
| **Neue Konten automatisch freischalten** | ausgeschaltet landen sie unter **Offene Konten** und warten auf dich |

> [!TIP] Ist dein Server aus dem Internet erreichbar und du brauchst keine Registrierung, schalte sie aus.

Für **Anmeldung mit Google** brauchst du einen OAuth-Client aus der Google Cloud Console. Trage dort die angezeigte **Redirect-Adresse** ein und hier **Client-ID** und **Client-Secret**.

## Wer schaut gerade?

**Live** zeigt alle laufenden Wiedergaben, **Beenden** trennt eine sofort. **Statistik** zeigt Dauer und Datenmenge nach Provider, Proxy, Nutzer, Gerät und Sender, auch als CSV.

![Statistik mit Datenmenge je Tag](d-stats "Statistik der letzten 30 Tage")
