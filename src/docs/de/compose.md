---
slug: compose
nav: Docker Compose
title: StreamCow mit Docker Compose: fertige Datei, Start und Backup
description: Die Compose-Datei für StreamCow ausgefüllt erzeugen, mit Docker, Podman, Portainer oder Dockge starten, aktualisieren, sichern und wiederherstellen.
---
# StreamCow mit Docker Compose

Verwaltest du deine Container selbst, nimm eine eigene Compose-Datei. Für alle anderen ist der [Befehl](doc:install) einfacher, er erledigt das Gleiche und legt auch den ersten Benutzer an.

## Datei erzeugen

Das [Formular](home#install) füllt sie aus, wähle dort „Als Compose-Datei“. Ports, Zeitzone und Ordner sind vorbelegt, Telerising und easyEPG sind dabei. Nur die Adresse deines Servers fehlt.

| Angabe | Bedeutung |
|---|---|
| Ordner für die Compose-Datei | dort laufen später alle Befehle |
| Daten | in Volumes, die Docker oder Podman verwaltet, oder in einem eigenen Ordner |
| Ordner für Aufnahmen | freiwillig, etwa auf einer großen Platte |
| Schlüssel | in einer eigenen Datei, oder direkt in der Compose-Datei |

Die Schlüssel würfelt dein Browser. Sie werden nicht übertragen und nirgends gespeichert.

> [!WARNING] Hebe die Datei mit den Schlüsseln gut auf. Mit `STREAMCOW_SECRET_KEY` sind deine Zugangsdaten verschlüsselt, ohne ihn sind sie verloren.

## Starten

Docker mit Docker Compose oder Podman mit podman-compose muss installiert sein. Das Formular zeigt die Befehle mit deinen Ordnern. Mit den Vorgaben sehen sie so aus:

```bash
sudo mkdir -p /opt/streamcow
sudo nano /opt/streamcow/compose.yaml
sudo nano /opt/streamcow/streamcow.env
sudo chmod 600 /opt/streamcow/compose.yaml /opt/streamcow/streamcow.env
cd /opt/streamcow && sudo docker compose up -d
```

`nano` öffnet eine leere Datei. Füge den kopierten Text ein, speichere mit Strg+O und Enter und schließe mit Strg+X.

Öffne nach ein bis zwei Minuten `https://<server>:8443` und lege den ersten Benutzer an. Mach das gleich, denn bis dahin kann es jeder im Netz.

### Portainer und Dockge

1. Wähle im Formular bei „Schlüssel“ die Angabe „Direkt in der Compose-Datei“.
2. Lege einen neuen Stack an und füge die Compose-Datei ein.
3. Liegen die Daten in einem eigenen Ordner, lege ihn vorher mit den Befehlen aus dem Formular an. Der Server schreibt als Benutzer 1000.

### Fedora, RHEL und Verwandte

Bei eigenen Ordnern endet jeder Eintrag mit `:z`, damit SELinux den Zugriff erlaubt. Liegen die Aufnahmen auf einem Netzlaufwerk, entferne dort das `:z`. Öffne außerdem die Ports in der Firewall:

```bash
sudo firewall-cmd --permanent --add-port={443,8443,5000,4000}/tcp
sudo firewall-cmd --reload
```

## Aktualisieren

```bash
cd /opt/streamcow
sudo docker compose pull
sudo docker compose up -d
```

Wähle einen Zeitpunkt, zu dem niemand schaut und keine Aufnahme läuft.

## Sichern

Die Befehle dafür zeigt das Formular mit deinen Ordnern. Danach liegt alles im Ordner `backup` neben der Compose-Datei:

| Datei | Inhalt |
|---|---|
| `compose.yaml`, `streamcow.env` | deine Angaben und Schlüssel |
| `database.sql` | Provider, Sender, Nutzer, Einstellungen, Timer |
| `data.tar.gz` | Zertifikat, Telerising, easyEPG, Logos |
| `caddy.tar.gz` | Zertifikate von Let's Encrypt |

Aufnahmen sind nicht dabei, sie können sehr groß sein. Kopiere den Ordner auf ein anderes Gerät.

## Wiederherstellen

1. Lege auf dem Zielrechner den Ordner `backup` in den Ordner der Compose-Datei.
2. Führe die Befehle aus dem Formular aus. Sie starten die Container, spielen Datenbank und Dateien ein und starten noch einmal.
3. Melde dich mit deinem alten Passwort an.

Hat der Rechner eine neue Adresse, trage sie unter **Einstellungen** > **Zugang** ein. Die Ports stehen ebenfalls dort, siehe [Adresse, Ports und Zertifikat](doc:access).
