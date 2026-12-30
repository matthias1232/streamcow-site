---
slug: ki-assistent
nav: KI-Assistent (MCP)
title: KI-Assistent über MCP mit StreamCow verbinden
description: Claude Code, OpenCode, Codex, Cursor oder VS Code über den MCP-Server mit StreamCow verbinden und Sender, Programm, Plex, Proxys und Nutzer verwalten.
---
# KI-Assistent über MCP verbinden

StreamCow hat einen MCP-Server eingebaut. Darüber bedient ein KI-Assistent die Verwaltung für dich: Du schreibst, was du möchtest, er sucht, sortiert und richtet ein. Das ist freiwillig. StreamCow läuft komplett ohne KI, und ein API-Key wird hier nirgends hinterlegt.

## Verbinden

1. Öffne in der Verwaltung **MCP** und trage einen Namen ein, zum Beispiel den deines Rechners.
2. Wähle **Gültigkeit**. Soll der Assistent nur nachsehen, schalte **Nur lesen** ein.
3. Klicke auf **Token anlegen**. Das Token steht nur dieses eine Mal da, zusammen mit dem fertigen Eintrag.
4. Wähle bei **Assistent** dein Programm und kopiere den Eintrag dorthin.

![Seite MCP mit dem Formular für ein Token und der Einrichtung](mcp "Den fertigen Eintrag gibt es für Claude Code, OpenCode, Codex, Cursor und VS Code")

Für Claude Code ist es ein Befehl im Terminal:

```bash
claude mcp add --transport http streamcow \
  https://SERVER:8443/api/mcp \
  --header "Authorization: Bearer scmcp_…"
```

Die Adresse gehört zur Verwaltung, also zu Port 8443 und nicht zum Geräte-Port 443. Assistenten, die nur eine Anmeldung per OAuth kennen, lassen sich nicht verbinden.

### Mit selbst signiertem Zertifikat

Viele Assistenten lehnen ein selbst signiertes Zertifikat ab. Entweder richtest du [ein eigenes Zertifikat](doc:access) ein, oder du verbindest dich über SSH. Dafür brauchst du kein Token:

```json
{
  "mcpServers": {
    "streamcow": {
      "command": "ssh",
      "args": ["root@SERVER", "docker exec -i streamcow-app-1 python -m streamcow.cli mcp"]
    }
  }
}
```

Der Assistent arbeitet dann als erster Admin. Hänge `--read-only` an den Befehl, wenn er nichts ändern soll, oder `--username NAME` für ein anderes Konto.

## Was du sagen kannst

| Auftrag | Was passiert |
|---|---|
| „Räum meine Senderliste auf.“ | Freie Dienste zuordnen, Dubletten zusammenlegen, Gruppen bilden, nummerieren, beste Quelle zuerst |
| „Ergänze das fehlende Programm.“ | Sender ohne Programm in den Quellen und in easyEPG suchen, hinzufügen und zuordnen |
| „Bau aus Plex einen Sender mit Krimiserien der 90er.“ | Mediathek durchsuchen, Folgen mischen, 24/7-Sender anlegen |
| „Leite die Anmeldung von Joyn über den Proxy DE 1, das Video direkt.“ | Proxy zuweisen, getrennt nach Art des Abrufs |
| „Welche Sender haben keinen Videotext? Ordne passende zu.“ | Quellen nach ähnlichen Namen durchsuchen, Treffer und Reihenfolge setzen |
| „Leg ein Paket Familie mit Live-TV und 3 Geräten an und gib es Anna bis Jahresende.“ | Paket speichern und mit Enddatum zuordnen |
| „Kopple Annas Box, der Code ist ABCD-EFGH.“ | Gerät für das Konto freischalten |
| „Warum läuft der Sender nicht?“ | Quellen, Zugänge und Protokoll ansehen |

Ein Auftrag umfasst beliebig viele Sender. Bitte bei größeren Änderungen zuerst um eine Vorschau, dafür haben die Werkzeuge eine Probefunktion.

Einige Assistenten bieten außerdem fünf fertige Aufträge des Servers als Befehl an: Senderliste aufräumen, Programm ergänzen, 24/7-Sender bauen, Anbieter einrichten und Server prüfen.

### Gut zu wissen

- Sender mit fester Nummer behalten sie, wenn du die Liste neu nummerieren lässt. Sag dazu, wenn auch diese Nummern weichen dürfen.
- Nach Bildqualität ordnen geht erst, wenn die Quellen einmal gemessen sind. Das geschieht auf der Seite [Sender](doc:channels) unter **Qualität**.
- Videotext muss auf dem Server [eingeschaltet](doc:epg) sein. Die Quellen sind fest eingebaut, wählbar sind Reihenfolge und Treffer.
- easyEPG holt neue Sender im Hintergrund. Bis das Programm da ist, vergehen einige Minuten.
- Plex nimmt nur Proxys, die als VPN markiert sind. Mehr dazu unter [Proxys und DNS](doc:network).

## Rechte und Datenschutz

- Ein Token gehört zu deinem Konto und darf nie mehr als dieses. Mit **Widerrufen** ist es sofort ungültig.
- Jede Änderung steht im Protokoll, mit dem Namen des Tokens.
- Was der Assistent abfragt und was du ihm schreibst, geht an seinen Anbieter. Trage Passwörter deshalb besser selbst in der Oberfläche ein.

> [!WARNING] Ein Token ohne **Nur lesen** ist so mächtig wie dein Konto. Bewahre es auf wie ein Passwort und lass dir Löschungen vorher zeigen.
