---
slug: proxy-dns
nav: Proxys und DNS
title: Proxy und SmartDNS je TV-Anbieter in StreamCow
description: Leite einzelne TV-Anbieter in StreamCow über Proxy oder SmartDNS, getrennt nach Anmeldung, Manifest, Video und Lizenz. Mit Test und typischen Beispielen.
---
# Proxys und DNS je Provider

Viele Anbieter senden nur in ihr eigenes Land. In StreamCow bestimmst du für jeden Provider einzeln, auf welchem Weg er erreicht wird. An deinen Geräten stellst du nichts um, denn sie sprechen nur mit StreamCow.

Halte dich dabei an die Bedingungen deines Anbieters. Nicht jeder erlaubt die Nutzung aus dem Ausland oder über einen Proxy.

## Proxy anlegen

1. **Proxys** öffnen und auf **Proxy** klicken.
2. Name und Adresse eintragen, zum Beispiel `socks5h://192.0.2.10:1080` oder `http://benutzer:passwort@192.0.2.10:8080`.
3. **Speichern** und mit **Test** prüfen, ob der Proxy antwortet.

![Dialog zum Anlegen eines Proxys](d-proxy-add "Erlaubt sind http, https, socks5 und socks5h")

Bei `socks5h` löst der Proxy auch die Namen auf. Das ist meist die bessere Wahl. **VPN (für Plex erlaubt)** schaltest du nur bei einem Proxy ein, über den [Plex](doc:plex) laufen soll.

## Einem Provider zuweisen

Öffne auf der Karte des Providers den Menüpunkt **Proxy**. Du wählst je Art des Abrufs:

![Proxy-Dialog eines Providers mit vier Auswahlfeldern](proxy "Vier Arten von Abrufen, einzeln einstellbar")

| Abruf | Menge | Hinweis |
|---|---|---|
| **Anmeldung & API** | wenig | hier prüfen Anbieter fast immer das Land |
| **Manifest** | wenig | ebenso |
| **Video** | sehr viel | direkt spart Proxy-Verkehr, wenn der Anbieter es zulässt |
| **Lizenz (DRM)** | wenig | nur bei verschlüsselten Sendern |

**Für alle gleich** setzt alle vier auf einmal. Fang damit an. Läuft der Sender, stelle **Video** probeweise auf **Direkt (kein Proxy)**.

Soll ein einzelner Zugang einen anderen Weg nehmen, schalte bei ihm **Eigene Proxys für diese Identität** ein. Den Überblick über alles zeigt **Proxys** → **Zuordnung**.

### Wechsel bei Ausfall

Unter **Ausfall & Wechsel (für Experten)** stehen zwei Werte: wie lange StreamCow auf einen Abruf wartet, bevor es die nächste Quelle nimmt (ab Werk 8 Sekunden), und wie lange ein ausgefallener Sender gemieden wird (5 Minuten). Bei einem langsamen Proxy darf die Wartezeit etwas höher sein.

## SmartDNS

Ein SmartDNS-Dienst leitet nur einzelne Namen um. Dafür legst du ein DNS-Set an.

1. **DNS** → **DNS-Set anlegen**.
2. **Primary** und am besten **Secondary** eintragen. Möglich sind eine IP-Adresse, ein Servername oder eine Adresse wie `https://dns.example.net/dns-query`.
3. **Standard für alle** nur einschalten, wenn das Set für jeden Provider ohne Proxy gelten soll.

![Dialog zum Anlegen eines DNS-Sets](d-dns-add "Beide Server sollten vom selben Dienst sein")

Danach wählst du das Set auf der Karte des Providers bei **DNS des Providers** oder für ein einzelnes Konto bei **DNS dieses Accounts**.

![DNS-Seite mit einem angelegten DNS-Set](dns "Ein DNS-Set mit zwei Servern, darunter die Regeln")

> [!TIP] SmartDNS-Dienste verlangen oft, dass du deine öffentliche IP-Adresse bei ihnen freischaltest. **Testen** zeigt sie dir an und vergleicht die Antworten mit dem DNS des Systems.

## Was hat Vorrang?

1. Die Wahl am einzelnen Konto.
2. Die Wahl am Provider.
3. Das Standard-Set, aber nur ohne Proxy.

Ein ausdrücklich gewähltes DNS-Set ersetzt den Proxy. **System-DNS** lässt ihn bestehen. Plex hat keine DNS-Auswahl, siehe [Plex über einen VPN-Proxy](doc:plex#plex-ueber-einen-vpn-proxy).
