---
slug: apps
nav: VLC und andere Apps
title: StreamCow mit VLC, IPTV-Apps und Xtream nutzen
description: StreamCow-Sender in VLC, IPTV-Apps, Kodi IPTV Simple oder Xtream-Playern: eigene Senderlisten als M3U, einzelne Zugänge und was dort nicht geht.
---
# VLC, IPTV-Apps und Xtream

StreamCow gibt deine Sender auch als M3U-Liste oder Xtream-Zugang aus. So funktionieren Apps, für die es kein eigenes Add-on gibt.

> [!NOTE] VLC und die meisten IPTV-Apps können kein Widevine. Dort laufen nur unverschlüsselte Sender. Alles andere schaust du in [Kodi](doc:kodi) oder [im Browser](doc:browser).

## Senderliste erstellen

1. **Senderlisten** → **Neue Liste**.
2. Unter **Player** deine App wählen. StreamCow stellt dann Format und Optionen passend ein.
3. Bei Bedarf unter **Auswahl nach Provider, Gruppe und Land** eingrenzen. Unten steht, wie viele Sender übrig bleiben.
4. **Speichern**, dann mit **Liste kopieren** die Adresse holen. **EPG kopieren** liefert die Adresse für das Programm.

![Dialog für eine neue Senderliste](d-list-add "Für VLC wählt StreamCow HLS und nur unverschlüsselte Sender")

Lege am besten für jedes Gerät eine eigene Liste an. **Neue Adresse** macht die alte ungültig, falls sie in falsche Hände geraten ist.

### In VLC

*Medien → Netzwerkstream öffnen* und die Adresse einfügen. Die Senderliste zeigt *Ansicht → Wiedergabeliste*.

### In IPTV-Apps

Die Adresse als M3U-Playlist eintragen, die EPG-Adresse als XMLTV-Quelle. In den meisten Listen steht das Programm schon drin.

## Xtream-Zugang

Manche Apps wollen Server, Benutzer und Passwort. Das legt jeder Zuschauer selbst auf [seiner Seite](doc:browser) an:

1. **Zugänge** öffnen, Namen vergeben.
2. Bei **Art** auf **Xtream** stellen und **Anlegen**.
3. In der App „Xtream Codes“ wählen und die drei Angaben eintragen.

![Seite Zugänge für Zuschauer](d-w-access "Zugänge legen Zuschauer selbst an, wenn ihr Paket es erlaubt")

## Einzelne Stream-Zugänge

Unter **Stream-Zugänge** erzeugst du ein Token für HLS, DASH oder MPEG-TS, etwa für ein Skript oder einen Mediaplayer.

> [!WARNING] Das Token wird nur einmal angezeigt. Wer die Adresse kennt, schaut auf dein Konto. Gib sie nicht weiter.

## Limits

Jede Liste und jedes Token zählt als eigenes Gerät, und jede Wiedergabe zählt zum Stream-Limit. Mit selbst signiertem Zertifikat verweigern manche Apps die Verbindung. Dann hilft nur ein [gültiges Zertifikat](doc:access).
