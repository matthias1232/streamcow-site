---
slug: sender
nav: Senderliste
title: Senderliste sortieren und Ersatzquellen in StreamCow
description: Sender in StreamCow sortieren, nummerieren und zusammenlegen, mehrere Quellen priorisieren und festlegen, welche bei einem Ausfall automatisch übernimmt.
---
# Senderliste und Prioritäten

Unter **Sender** bestimmst du, was in Kodi, im Browser und in Apps erscheint. Diese eine Liste gilt für alle Geräte.

![Senderliste mit einem aufgeklappten Sender und drei Quellen](pool "Ein Sender mit drei Quellen, die oberste ist erste Wahl")

## Aufbau der Liste

| Abschnitt | Inhalt |
|---|---|
| **Favoriten** | Sender mit eigener Nummer, in deiner Reihenfolge |
| **24/7** | Sender aus Plex, alphabetisch |
| **Weitere Sender** | alles Übrige, alphabetisch, auch automatisch angelegte Sender |
| **Ausgeschaltet** | auf den Geräten nicht zu sehen |

- **Sortieren:** Ziehe einen Favoriten an eine andere Stelle.
- **Aufnehmen in die Favoriten:** Ziehe einen Sender nach oben oder wähle in seinen Details **In die Favoriten**.
- **Ausblenden:** Schalte den Sender aus. Er bleibt erhalten und lässt sich jederzeit wieder einschalten.
- **Neu:** **Neuer Sender** legt einen leeren Sender an, in den du Quellen ziehst.

## Mehrere Quellen für einen Sender

Klappe einen Sender auf, dann siehst du seine Quellen. Rang 1 wird zuerst versucht. Antwortet sie nicht oder sind ihre Streams belegt, nimmt StreamCow die nächste, auch mitten in der Sendung.

- **Quelle hinzufügen:** Ziehe einen Eintrag aus **Freie Dienste** in der Seitenleiste auf den Sender.
- **Reihenfolge ändern:** Quelle ziehen. Der Sender hat dann eine eigene Reihenfolge, **Zurück auf Standard** hebt sie auf.
- **Zwei Sender vereinen:** In den Details bei **Zusammenlegen** den anderen Sender wählen und **Hierher übernehmen**.
- **Falsche Quelle entfernen:** **Lösen** macht daraus wieder einen eigenen Sender.

**Automatisch zuordnen …** fasst alle gleichnamigen Sender auf einmal zusammen.

## Reihenfolge der Provider

Im Reiter **Prioritäten** legst du fest, welcher Provider grundsätzlich zuerst kommt. Das gilt für alle Sender ohne eigene Reihenfolge.

![Reiter Prioritäten mit der Reihenfolge der Provider](prio "Oben ist erste Wahl")

Eine gute Reihenfolge stellt Provider mit bester Qualität und vielen Streams nach oben und knappe oder langsame nach unten.

## Die weiteren Reiter

- **Sichtbarkeit:** Sender für einen Nutzer oder ein Gerät ausblenden, etwa für einen schwachen Player.
- **Nicht verfügbar:** Sender, die gerade bei keiner Quelle zu haben sind.
- **Qualität:** gemessene Auflösung, Bildrate und Ton je Anbieter.
- **Auslastung:** wie viele Streams je Provider gerade belegt sind.

![Reiter Qualität mit Auflösung und Bildrate je Dienst](d-quality "Die Werte stammen aus Messungen, nicht aus dem Namen des Senders")

## RTL bleibt schwarz?

Manche Anbieter verlangen für die RTL-Gruppe mindestens HDCP 2.0 am HDMI-Kabel. Kann dein Fernseher oder AV-Receiver das nicht, bleibt das Bild schwarz. Hast du den Sender bei einem weiteren Anbieter ohne diese Vorgabe, wechselt StreamCow für dieses Gerät dorthin. Ein zweiter Anbieter als Ersatzquelle löst das Problem also oft.
