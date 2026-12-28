---
slug: programm-videotext
nav: Programm und Videotext
title: Programmführer (EPG) und Videotext in StreamCow
description: Woher StreamCow sein Fernsehprogramm bekommt, wie du XMLTV-Quellen anlegst, falsche Zuordnungen korrigierst und den Videotext für Kodi einschaltest.
---
# Programm (EPG) und Videotext

Die meisten Provider liefern ihr Programm gleich mit. Nur für Sender ohne eigenes Programm brauchst du eine weitere Quelle.

![Programmraster im Browser](webguide "Die Seite „Programm“ zeigt alle Sender auf einer Zeitachse")

## Woher das Programm kommt

- vom Provider selbst
- aus dem EPG-Link einer [eigenen Quelle](doc:sources)
- von [easyEPG](doc:telerising), schon eingebaut
- aus jeder XMLTV-Adresse, die du selbst anlegst

## XMLTV-Quelle anlegen

1. **EPG-Quellen** → **Quelle anlegen**.
2. Name und Adresse eintragen.
3. **Intervall (Minuten)** bestimmt, wie oft neu geladen wird. Zweimal am Tag (720) genügt fast immer.
4. **Priorität:** Die kleinere Zahl wird zuerst gefragt.
5. **Anlegen**, danach **Jetzt aktualisieren**.

![Dialog zum Anlegen einer EPG-Quelle](d-epg-add "Große Dateien brauchen beim ersten Mal einige Minuten")

**Zuordnungen automatisch ermitteln** verbindet die Sender der Quelle mit deinen eigenen.

## Falsches oder fehlendes Programm

1. Öffne **Sender** und schalte den Filter **Nur ohne Quelle oder EPG** ein. So siehst du alle Lücken.
2. Klappe den Sender auf. Unter **EPG-Quellen** stehen alle Quellen, die ihn kennen.
3. Ziehe die richtige nach oben oder wähle mit **Treffer ändern** den passenden Eintrag.
4. **Zurücksetzen** nimmt wieder den automatischen Treffer.

Ist die Uhrzeit überall um eine oder zwei Stunden verschoben, stimmt die Zeitzone des Servers nicht. Sie steht als `TZ` in der Datei `.env`, siehe [Wartung](doc:maintenance).

## Videotext einschalten

Videotext ist ab Werk aus. Du schaltest ihn einmal auf dem Server ein. Lege als root neben der Compose-Datei eine zweite Datei an, `/opt/streamcow/docker-compose.override.yml`:

```bash
cd /opt/streamcow
cat > docker-compose.override.yml <<'EOF'
services:
  app:
    environment:
      STREAMCOW_TELETEXT: "1"
EOF
docker compose up -d
```

Gibt es die Datei schon, ergänze darin nur die fehlenden Zeilen. Sie bleibt bei Updates erhalten. Weitere Schalter für den Videotext stehen unter [Umgebungsvariablen](doc:env#videotext). Unter **Videotext** siehst du danach die Quellen und wie viele Sender sie abdecken.

![Videotextseite 100 über dem laufenden Bild in Kodi](teletext "So sieht Videotext in Kodi aus")

Welche Quelle einen Sender beliefert, stellst du in der Senderliste unter **Videotext-Quellen** ein.
