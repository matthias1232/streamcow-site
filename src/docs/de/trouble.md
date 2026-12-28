---
slug: fehlersuche
nav: Fehlersuche
title: StreamCow Fehlersuche: schwarzes Bild, Login, Ruckeln
description: Lösungen für häufige Probleme mit StreamCow: Verwaltung nicht erreichbar, Kodi ohne Sender, schwarzes Bild, Ruckeln, fehlendes Programm und Limits.
---
# Fehlersuche

Grenze zuerst ein, wo es hakt. Läuft der Sender auf der Seite **Jetzt** im Browser, sind Server und Quelle in Ordnung und das Problem liegt am Gerät. Läuft er auch dort nicht, schau bei **Provider** nach.

## Installation

### „Diese Ports sind schon belegt“

Ein anderes Programm nutzt einen der Ports, oft ein Webserver auf 443. Der Installer zeigt, welches. Beende es oder wähle andere Ports, zum Beispiel `--port 4443 --admin-port 9443`.

### Kein Zertifikat von Let's Encrypt

Die Domain muss auf deinen Anschluss zeigen und Port 443 aus dem Internet muss den Server erreichen. StreamCow versucht es weiter. Bis dahin erreichst du die Verwaltung über die IP-Adresse.

## Anmeldung und Zugriff

### Die Verwaltung antwortet von außen nicht

Das ist Absicht: Port 8443 antwortet nur dem Heimnetz und der [Freigabeliste](doc:access).

### Ausgesperrt

Im Heimnetz geht es fast immer noch. Sonst hilft `access-reset`, siehe [Wartung](doc:maintenance).

### Zuschauer sehen „Kein aktives Paket“

Das Standard-Paket erlaubt ab Werk nur die Anmeldung. Ordne unter **Nutzer** ein [Paket](doc:users) zu.

## Kodi

### Kodi kann die Quelle nicht öffnen

Mit selbst signiertem Zertifikat muss an die Adresse `|verifypeer=false`, also `https://<server>/repo/|verifypeer=false`.

### Keine Sender nach der Installation

Das Gerät ist noch nicht gekoppelt, oder die **Server-Adresse** stimmt nicht. Sie beginnt mit `https://` und enthält nicht den Verwaltungs-Port 8443. Bei selbst signiertem Zertifikat muss **Jedem Zertifikat vertrauen** eingeschaltet sein.

### Einzelne Sender fehlen

Das Gerät meldet kein Widevine, dann blendet StreamCow verschlüsselte Sender aus. Unter **Meine Geräte** siehst du, was gemeldet wurde. Prüfe auch **Sender** → **Sichtbarkeit**.

### Ein Code funktioniert nicht

Kopplungscodes gelten nur kurz. Starte die Kopplung am Fernseher neu.

## Wiedergabe

### Bild bleibt schwarz, Ton läuft oder gar nichts

Häufigste Ursache bei der RTL-Gruppe ist [HDCP](doc:channels). In den Einstellungen des Add-ons prüft „Widevine & HDCP testen“, was dein Gerät kann. Abhilfe schafft eine zweite Quelle für den Sender.

### Es ruckelt oder lädt nach

1. Starte in Kodi den Verbindungstest in der Player-Leiste und übernimm die Empfehlung.
2. Verbinde das Gerät per Kabel statt WLAN.
3. Läuft **Video** über einen langsamen Proxy? Stelle es probeweise auf direkt.

### „Limit erreicht“

Alle erlaubten Streams sind belegt. Kodi zeigt, welches Gerät schaut. Beende dort die Wiedergabe oder unter **Live**, oder erhöhe das Limit am [Nutzer oder Paket](doc:users) oder beim [Provider](doc:providers).

### Manche Sender laufen nicht in VLC

VLC kann kein Widevine. Nimm Kodi oder den Browser.

## Provider

### „Anmeldung nötig“ oder „Fehler“

Klicke auf **Prüfen**, dann auf **Neu anmelden**. Kommst du auf der Webseite des Anbieters mit denselben Daten hinein? Wenn nicht, liegt es am Konto.

### Falsches Land

Der Anbieter meldet eine Geo-Sperre oder zeigt keine Sender. Du brauchst einen [Proxy oder SmartDNS](doc:network) im passenden Land. Beginne mit **Für alle gleich**.

### Plex verbindet sich nicht

Hast du einen Proxy mit **VPN (für Plex erlaubt)** angelegt, läuft Plex nur noch darüber. Prüfe unter **Proxys**, ob er eingeschaltet ist und auf **Test** antwortet. Sonst hilft auf der Plex-Karte **Neu anmelden**.

### Telerising ist nicht erreichbar

Schau unter **Einstellungen** → **Dienste** nach dem Zustand und klicke auf **Neu starten**. Fehlt der Container ganz, startet ihn `docker compose up -d`.

## Programm

### Sender ohne Programm

Filter **Nur ohne Quelle oder EPG** in der Senderliste einschalten und eine [EPG-Quelle](doc:epg) zuordnen.

### Uhrzeiten verschoben

`TZ` in der `.env` prüfen, siehe [Wartung](doc:maintenance).

## Log lesen

Unter **Status** → **Log** liest du live mit. Für einen schwierigen Fall:

1. Unter **Debug-Level** die Stufe und eine Dauer wählen, den passenden Bereich markieren und **Einschalten**.
2. Den Fehler noch einmal auslösen.
3. Mit **Suchen** nach dem Sendernamen filtern.

![Log mit Debug-Level, Bereichen und Filtern](d-log "Nach Ablauf der Dauer schaltet sich das Debug-Log selbst ab")

> [!WARNING] Entferne Passwörter, Tokens und Adressen, bevor du Auszüge weitergibst oder in einem Forum postest.
