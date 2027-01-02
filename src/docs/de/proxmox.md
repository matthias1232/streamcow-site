---
slug: proxmox
nav: Proxmox
title: StreamCow auf Proxmox installieren: VM oder Container, mit Bildern
description: Schritt für Schritt: ISO in Proxmox hochladen, VM anlegen oder einen Container mit einem Befehl erstellen. Mit Bildschirmfotos, Sicherung und Wiederherstellung.
---
# StreamCow auf Proxmox

Unter Proxmox VE läuft StreamCow als Container oder als VM. Beide richten sich selbst ein, halten sich selbst aktuell und brauchen kein vorhandenes Linux.

| | Container | VM |
|---|---|---|
| Speicher | nutzt nur, was er wirklich braucht | belegt seine 4 GB fest |
| Anlegen | ein Befehl, oder über die Oberfläche | ISO hochladen und durchklicken |
| Passt, wenn | du es einfach haben willst | du StreamCow ganz vom Host trennen willst |

Für die meisten ist der Container richtig. Die Bilder zeigen Proxmox VE 9 auf Deutsch.

> [!NOTE] Befehl und Downloads funktionieren ab der Veröffentlichung.

## Container mit einem Befehl

1. Trage deine Angaben im [Formular](home#install) unter „Als Proxmox-Container“ ein und kopiere den Befehl.
2. Klicke in Proxmox links auf deinen Host, öffne „Shell“ und füge den Befehl ein.

![Shell des Proxmox-Hosts mit eingefügtem Befehl](p-ct-shell "Den Befehl in die Shell des Hosts einfügen und Enter drücken")

3. Der Befehl lädt das Template, legt den Container an und startet ihn. Nach ein paar Minuten stehen dort Adresse und Passwort für `admin`.

![Shell mit Adresse und Passwort am Ende der Einrichtung](p-ct-done "Fertig: Adresse und Passwort stehen in der Shell")

Alle Angaben des Befehls stehen unter [Installation](doc:install#weg-3-fertiger-proxmox-container).

## Container über die Oberfläche

Geht auch ohne Shell, dann mit den Vorgaben für Ports und Zertifikat.

### Template laden

Klicke links auf einen Speicher, etwa `local`, dann auf „Container-Templates“ und „Von URL herunterladen“. Füge die Adresse ein, klicke auf „URL abfragen“ und dann auf „Herunterladen“:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-proxmox.tar.zst
```

![Liste der Container-Templates im Speicher local](p-ct-list "Speicher local, Container-Templates")
![Fenster zum Herunterladen von einer URL](p-ct-url "Adresse einfügen und abfragen")

### Container erstellen

Klicke oben rechts auf „Erstelle CT“ und gehe die Seiten durch.

1. Allgemein: Name und Kennwort eintragen. „Unprivilegierter Container“ und „Nesting“ bleiben angehakt. Ohne Nesting startet StreamCow nicht.
2. Template: das eben geladene auswählen.

![Assistent für Container, Seite Allgemein](p-ct-general "Allgemein: Name und Kennwort, Nesting bleibt an")
![Assistent für Container, Seite Template](p-ct-template "Template auswählen")

3. Disks: 32 GB, für Aufnahmen mehr.
4. CPU und Speicher: 2 Kerne und 4096 MB.

![Assistent für Container, Seite Disks](p-ct-disk "32 GB Platte")
![Assistent für Container, Seite Speicher](p-ct-memory "4096 MB Speicher")

5. Netzwerk: IPv4 auf „DHCP“, oder „Statisch“ mit fester Adresse wie `192.168.1.50/24` und dem Gateway.
6. Bestätigen: „Nach Erstellen starten“ anhaken und abschließen.

![Assistent für Container, Seite Netzwerk](p-ct-network "IPv4 per DHCP oder mit fester Adresse")
![Zusammenfassung des neuen Containers](p-ct-confirm "Nach Erstellen starten anhaken")

Öffne danach die Konsole des Containers. Nach ein paar Minuten zeigt sie Adresse und Passwort für `admin`.

![Konsole des Containers mit Adresse, Zertifikat und Ports](p-ct-console "Die Konsole zeigt Adresse, Zertifikat und Ports")

## VM mit dem ISO

### ISO hochladen

1. Lade das ISO im [Formular](home#install) unter „Als fertige VM“ herunter. Für eine feste Adresse oder einen SSH-Schlüssel schreibst du deine Angaben dort gleich hinein.
2. Klicke in Proxmox links auf einen Speicher, etwa `local`, dann auf „ISO-Images“ und „Hochladen“.
3. Wähle die Datei aus und klicke auf „Hochladen“. Das dauert je nach Netz ein paar Minuten.

![Liste der ISO-Images im Speicher local](p-iso-list "Speicher local, ISO-Images")
![Fenster zum Hochladen mit ausgewähltem ISO](p-iso-upload "ISO auswählen und hochladen")

Brauchst du keine eigenen Angaben, nimm „Von URL herunterladen“ mit dieser Adresse:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-vm.iso
```

### VM erstellen

Klicke oben rechts auf „Erstelle VM“ und gehe die Seiten durch. Was hier nicht steht, lässt du, wie es ist.

1. Allgemein: einen Namen eintragen, zum Beispiel `streamcow`.
2. OS: das hochgeladene ISO auswählen. Typ „Linux“ stimmt schon.

![Assistent für VMs, Seite Allgemein](p-vm-general "Allgemein: nur der Name")
![Assistent für VMs, Seite OS mit ausgewähltem ISO](p-vm-os "OS: das ISO von StreamCow")

3. System: „Qemu Agent“ anhaken. Dann zeigt Proxmox die IP-Adresse an und fährt die VM sauber herunter.
4. Disks: 32 GB, für Aufnahmen mehr. Nur eine Platte anlegen.

![Assistent für VMs, Seite System](p-vm-system "System: Qemu Agent anhaken")
![Assistent für VMs, Seite Disks](p-vm-disk "Disks: eine Platte mit 32 GB")

5. CPU: 2 Kerne.
6. Speicher: 4096 MB.

![Assistent für VMs, Seite CPU](p-vm-cpu "CPU: 2 Kerne")
![Assistent für VMs, Seite Speicher](p-vm-memory "Speicher: 4096 MB")

7. Netzwerk: meist stimmt `vmbr0`.
8. Bestätigen: „Nach Erstellen starten“ anhaken und abschließen.

![Assistent für VMs, Seite Netzwerk](p-vm-network "Netzwerk: vmbr0")
![Zusammenfassung der neuen VM](p-vm-confirm "Nach Erstellen starten anhaken")

### Warten und anmelden

Öffne die Konsole der VM. Sie installiert sich selbst, startet neu und richtet StreamCow ein. Das dauert etwa fünf bis zehn Minuten.

![Konsole während der Installation](p-vm-install "Die Installation läuft ohne Rückfragen")
![Konsole mit Adresse und Passwort](p-vm-console "Fertig: Adresse, Benutzer und Passwort")

Öffne die Adresse im Browser und melde dich als `admin` an. Das ISO kann eingelegt bleiben, eine fertige Installation überschreibt es nicht.

## Sichern und wiederherstellen

Proxmox sichert VM und Container samt allen Daten und Aufnahmen.

1. Wähle links die VM oder den Container, dann „Backup“ und „Backup starten“.
2. Lass den Modus auf „Snapshot“, dann läuft StreamCow weiter.

![Fenster für eine neue Sicherung](p-backup "Modus Snapshot: StreamCow läuft beim Sichern weiter")
![Sicherung zum Wiederherstellen auswählen](p-restore "Zurückspielen ersetzt den jetzigen Stand")

Zum Wiederherstellen fährst du die VM oder den Container herunter, wählst an derselben Stelle die Sicherung aus und klickst auf „Zurückspielen“. Das ersetzt den jetzigen Stand. Läuft der Gast noch, bricht Proxmox ab.

Gibt es die VM oder den Container nicht mehr, oder soll eine zweite Fassung entstehen, öffne den Speicher der Sicherung, dort „Backups“, und stelle sie unter neuer Nummer wieder her.

Regelmäßig geht es unter „Rechenzentrum“, „Backup“, „Hinzufügen“. Ein zweites Gerät als Ziel schützt auch, wenn der Host ausfällt.

> [!WARNING] Starte nie Original und Kopie gleichzeitig. Beide hätten dieselbe Adresse und dieselben Aufnahmen geplant.

Eine kleine Sicherung ohne Aufnahmen, die auch auf einem gewöhnlichen Linux läuft, beschreibt [Updates und Backup](doc:maintenance#backup).
