---
slug: zugang
nav: Adresse, Ports, Zertifikat
title: StreamCow: Ports, Zertifikat und Zugriff von unterwegs
description: Welche Ports StreamCow braucht, wie du sicher von unterwegs schaust, die Verwaltung freigibst und ein Zertifikat von Let's Encrypt bekommst.
---
# Adresse, Ports und Zertifikat

StreamCow trennt streng zwischen dem, was Geräte brauchen, und der Verwaltung. Nur ein einziger Port gehört ins Internet.

## Die vier Ports

| Port | Wofür | Erreichbar |
|---|---|---|
| 443 | Geräte, Streams, Senderlisten, Kodi-Repository, Seite für Zuschauer | für alle |
| 8443 | Verwaltung | nur Heimnetz und Freigabeliste |
| 5000 | Oberfläche von Telerising | nur Heimnetz und Freigabeliste |
| 4000 | Oberfläche von easyEPG | nur Heimnetz und Freigabeliste |

Alle vier sprechen nur HTTPS und nutzen dasselbe Zertifikat.

## Von unterwegs schauen

1. Leite im Router nur Port 443 an den Server weiter.
2. Lass eine Domain auf deinen Anschluss zeigen. Wechselt deine IP-Adresse, hilft ein DynDNS-Dienst.
3. Sorge für ein gültiges Zertifikat, siehe unten.
4. Trage die Domain unter **Einstellungen** → **Zugang** bei **Fester Hostname (optional)** ein und klicke auf **Hostname übernehmen**.

Der feste Hostname steht danach in allen Adressen, die StreamCow ausgibt: Senderlisten, Stream-Zugänge, Kopplung und Kodi-Repository. Lässt du ihn leer, gilt der Name, unter dem der Server gerade aufgerufen wird.

![Einstellungen, Reiter Zugang, mit Hostname, Freigabeliste und Proxys](d-set-access "Einstellungen, Reiter „Zugang“")

> [!TIP] Funktioniert die Domain unterwegs, aber nicht im Heimnetz, unterstützt dein Router kein NAT-Loopback. Trage dann im Router oder in deinem DNS-Server die lokale IP-Adresse für die Domain ein.

## Verwaltung von außen freigeben

Von außen antwortet die Verwaltung nur Adressen, die du ausdrücklich erlaubst.

1. Öffne **Einstellungen** → **Zugang**.
2. Klicke bei der **Freigabeliste** auf **+ Eintrag**. Erlaubt sind IPv4- und IPv6-Adressen, Bereiche und DNS-Namen. **+ Meine Adresse** trägt die ein, mit der du gerade zugreifst.
3. Wähle unter **Gilt für**, ob der Eintrag für alles gilt oder nur für Verwaltung, Telerising oder easyEPG.
4. Klicke auf **Speichern und anwenden** und danach innerhalb der angezeigten Zeit auf **Bestätigen**. Ohne Bestätigung stellt StreamCow die alten Regeln wieder her, damit du dich nicht aussperrst.

DNS-Namen löst StreamCow regelmäßig neu auf. Das ist praktisch bei wechselnden Adressen.

Hast du dich doch ausgesperrt, leert dieser Befehl auf dem Server die Liste:

```bash
cd /opt/streamcow
docker compose exec app python -m streamcow.cli access-reset
```

## Eigener Reverse-Proxy

Steht vor StreamCow ein eigener Proxy, trage dessen Adresse unter **Vertrauenswürdige Proxys** ein, eine je Zeile. Nur dann zählt die echte Adresse des Besuchers aus `X-Forwarded-For`. Ohne diesen Eintrag sieht StreamCow nur den Proxy.

Der Proxy muss die Verbindung zu StreamCow per HTTPS aufbauen und den ursprünglichen Hostnamen weitergeben.

## Zertifikat

| Art | Geeignet für |
|---|---|
| Selbst signiert | Heimnetz. Browser warnen einmal, in Kodi schaltest du **Jedem Zertifikat vertrauen** ein. |
| Let's Encrypt | eigene Domain. Keine Warnungen, StreamCow verlängert von selbst. |
| Eigenes Zertifikat | wenn du schon eines hast, etwa ein Wildcard-Zertifikat |

Am einfachsten legst du die Art bei der [Installation](doc:install) fest.

### Zertifikat später ändern

In der Oberfläche gibt es dafür noch keine eigene Seite. Es geht aber über die eingebaute API-Seite, die mit deiner Anmeldung arbeitet:

1. Melde dich als Admin an und öffne `https://<server>:8443/docs`.
2. Suche den passenden Eintrag und klicke auf *Try it out*.
3. Fülle die Werte aus und klicke auf *Execute*.

Let's Encrypt über Port 443, mit `POST /api/system/acme/request`:

```text
{ "method": "tls-alpn", "domains": ["tv.example.org"], "email": "du@example.org" }
```

Ein eigenes Zertifikat lädst du mit `POST /api/system/certificate/upload` hoch. Mit `"check_only": true` wird es nur geprüft.

Kannst du Port 443 nicht öffnen oder brauchst ein Wildcard-Zertifikat, geht Let's Encrypt auch über DNS: Zugangsdaten mit `PUT /api/system/acme/providers/{provider}` speichern, dann mit der Methode `dns-api` anfordern. Unterstützt werden Cloudflare, Hetzner, deSEC, DuckDNS und AutoDNS.

## Ports später ändern

Die Ports von Telerising und easyEPG stehen unter **Einstellungen** → **Zugang**. **Port übernehmen** speichert sie.

Die Ports 443 und 8443 änderst du über dieselbe API-Seite mit `PUT /api/system/access`. Einen neuen Verwaltungs-Port musst du innerhalb von 60 Sekunden unter der neuen Adresse bestätigen, sonst gilt wieder der alte. Gekoppelte Geräte brauchen nach einem Wechsel des Geräte-Ports die neue Adresse.
