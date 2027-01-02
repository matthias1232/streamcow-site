---
slug: unbeaufsichtigt
nav: Linux unbeaufsichtigt
title: Linux mit StreamCow unbeaufsichtigt installieren
description: Ubuntu, RHEL, AlmaLinux, Rocky Linux oder ein Cloud-Image samt StreamCow ohne Rückfragen installieren, mit Autoinstall, Kickstart oder cloud-init.
---
# Linux unbeaufsichtigt installieren

Ein kleines zweites ISO beantwortet alle Fragen des Installationsprogramms. Am Ende läuft ein gewöhnliches Linux deiner Wahl mit StreamCow darin. Willst du dich um das System gar nicht kümmern, nimm lieber die [fertige VM](doc:install#weg-2-fertige-vm), sie aktualisiert sich selbst.

## Welches System?

| System | Was du brauchst | Technik |
|---|---|---|
| Ubuntu Server 22.04, 24.04, 26.04 | das normale Server-ISO | Autoinstall |
| RHEL, AlmaLinux, Rocky Linux 9 und 10 | das ISO „minimal“ oder „DVD“ | Kickstart |
| Debian und andere | ein Cloud-Image oder einen gemieteten Server | cloud-init |

RHEL 10 und Verwandte brauchen einen Prozessor ab etwa 2013 (x86-64-v3). Auf älteren läuft AlmaLinux 10 in der Fassung `x86_64_v2`, dort nimmt StreamCow Podman.

## Datei erzeugen

1. Wähle im [Formular](home#install) „Linux, das sich selbst installiert“ und dein System.
2. Trage Rechnername, Netzwerk und Benutzer ein. Du brauchst ein Passwort oder einen SSH-Schlüssel, sonst kommst du später nicht hinein.
3. Klicke auf „Kleines ISO speichern“.

> [!WARNING] Ein Passwort steht lesbar in der Datei. Ändere es nach dem ersten Anmelden mit `passwd` und lösche das kleine ISO.

## Installieren

> [!WARNING] Alle Platten im Rechner werden gelöscht. Hänge andere vorher ab.

1. Lege eine VM mit 2 Kernen, 4 GB RAM und einer Platte ab 20 GB an.
2. Lege das Installations-ISO in das erste Laufwerk und das kleine ISO in ein zweites. In Proxmox: VM auswählen, „Hardware“, „Hinzufügen“, „CD/DVD-Laufwerk“.
3. Starte vom Installations-ISO.

Ubuntu fragt einmal „Continue with autoinstall?“, tippe `yes` ein. Andere Meldungen schieben die Frage manchmal weg, mit Enter kommt sie wieder. RHEL, AlmaLinux und Rocky Linux fragen nichts.

Nach dem Neustart lädt der Rechner StreamCow. Adresse und Passwort für `admin` stehen danach auf dem Bildschirm und hier:

```bash
sudo cat /root/streamcow-install.log
```

Klappt es nicht gleich, etwa weil das Internet noch fehlt, versucht es der Rechner alle 30 Sekunden wieder.

## Gemieteter Server und Cloud-Image

Kopiere den Text aus dem Formular in das Feld „User data“ oder „Cloud-init“ deines Anbieters, bevor du den Server anlegst. Die Netzwerkkarte stellt der Anbieter ein, lass sie im Formular auf DHCP.

Ein Cloud-Image zu Hause startest du mit dem kleinen ISO im Laufwerk. Darin steht auch eine feste IP-Adresse, falls du eine eingetragen hast.

> [!WARNING] Ein gemieteter Server ist aus dem ganzen Internet erreichbar. Verwaltung, Telerising und easyEPG antworten von dort erst, wenn du deine Adresse freigibst, siehe [Adresse, Ports und Zertifikat](doc:access).

## Danach

Aktualisieren, sichern und wiederherstellen geht wie bei der [Installation mit einem Befehl](doc:maintenance).
