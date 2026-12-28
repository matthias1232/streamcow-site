---
slug: provider
nav: Provider
title: TV-Abos in StreamCow einbinden: Zattoo, Joyn, waipu.tv
description: So bindest du Zattoo, Joyn, waipu.tv, ORF ON und weitere TV-Abos in StreamCow ein, nutzt mehrere Konten und stellst gleichzeitige Streams richtig ein.
---
# Provider: deine TV-Abos

Ein Provider ist ein Streaming-Anbieter, bei dem sich StreamCow mit deinem Konto anmeldet. Einmal eingerichtet, kümmert sich StreamCow um Sitzung, Senderliste und Programm.

![Provider-Seite mit Karten für mehrere Quellen](providers "Jede Quelle hat eine Karte mit Zustand, Sendern und Aktionen")

## Eingebaute Anbieter

| Land | Anbieter | Anmeldung |
|---|---|---|
| Deutschland | Joyn, PŸUR, waipu.tv | Konto |
| Deutschland | Zattoo | Konto oder anonym |
| Österreich | Joyn, simpliTV, xploreTV | Konto |
| Österreich | Zattoo | Konto oder anonym |
| Österreich | ORF ON | keine |
| Schweiz | Teleboy, Zattoo | Konto oder anonym |
| Schweiz | Yallo | keine |

Weitere Anbieter wie o2 TV, blue TV Air oder Salt TV kommen über [Telerising](doc:telerising). Wie weit sich bei wem zurückspulen lässt, steht auf der [Startseite](home#providers).

Die meisten Anbieter senden nur in ihr eigenes Land. Steht dein Server woanders, brauchst du einen [Proxy oder SmartDNS](doc:network).

## Provider hinzufügen

1. **Provider** → **Provider hinzufügen**, Anbieter auswählen.
2. Bei **Art der Anmeldung** wählst du **Mit meinem Konto** oder, wenn möglich, **Ohne Konto**. Anonym gibt es weniger Sender und nur einen Stream.
3. **Name des Zugangs** hilft, wenn du mehrere Konten beim selben Anbieter hast. Leer lassen geht auch.
4. **Anmelden**. Verlangt der Anbieter einen Code per E-Mail oder SMS, fragt StreamCow danach.
5. StreamCow holt die Sender, ordnet sie vorhandenen zu und legt neue an.

## Gleichzeitige Streams und Identitäten

Dein Abo erlaubt eine bestimmte Zahl gleichzeitiger Streams. StreamCow muss sie kennen, damit es rechtzeitig auf eine andere Quelle ausweicht. Trage die Zahl unter **Login & Streams** ein, falls sie nicht automatisch erkannt wurde.

Manche Anbieter zählen Geräte statt Streams. Dafür gibt es **+ Identität**: derselbe Login, aber ein weiteres Gerät beim Anbieter. Auch anonyme Zugänge bekommen so einen zusätzlichen Stream. Ab Werk ist je Provider nur eine anonyme Identität erlaubt, mehr erlaubst du mit [`STREAMCOW_ANON_IDENTITIES`](doc:env#streamcow-anon-identities).

> [!NOTE] Trage nie mehr Streams ein, als dein Abo erlaubt. Der Anbieter bricht sonst Wiedergaben ab, und StreamCow hält die Quelle für gestört.

## Was die Karte anzeigt

| Anzeige | Bedeutung | Was tun |
|---|---|---|
| **angemeldet** | alles in Ordnung | nichts |
| **Code nötig** | der Anbieter wartet auf eine Bestätigung | **Code eingeben** |
| **Anmeldung nötig** | Sitzung abgelaufen oder Passwort geändert | **Neu anmelden** |
| **Fehler** | der Anbieter antwortet nicht wie erwartet | **Prüfen**, dann [Fehlersuche](doc:trouble) |
| **pausiert** | von dir angehalten | **Fortsetzen** |

**Pausieren** nimmt eine Quelle vorübergehend heraus, ohne etwas zu löschen. **Entfernen** löscht den Zugang samt gespeichertem Passwort. Kommt der Anbieter später zurück, landen seine Sender wieder an ihrem alten Platz.

## Automatischer Abgleich

StreamCow hält Senderlisten und Sitzungen selbst aktuell. Die Abstände stehen unter **Einstellungen** → **Automatik**: **Kanallisten (Minuten)** mit 360 und **Sessions prüfen (Minuten)** mit 60 als Vorgabe. 0 schaltet einen Lauf ab.

![Einstellungen, Reiter Automatik](d-set-auto "Einstellungen, Reiter „Automatik“")
