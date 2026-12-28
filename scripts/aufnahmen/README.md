# Aufnahmen aus Kodi

Erzeugt die Bildschirmfotos und Videos der Seite: echtes Kodi 21 mit `pvr.streamcow`, ein
echter StreamCow-Server, erfundene Sender. Sprachen: `de`, `en`, `es`.

## Neue Plugin-Fassung aufnehmen

```bash
cd scripts/aufnahmen
./sprachpaket.sh                                   # einmalig: Kodi auf Deutsch und Spanisch
./plugin.sh /pfad/pvr.streamcow-…-linux-x86_64.zip # alte Fassung bleibt in $AUFNAHME_DIR/plugin-alt
./alles.sh es ../../public                         # Fotos, Videos, Zuschnitt, Kodierung
```

Danach jedes Bild ansehen. Neue spanische Namen in `src/content/media.ts` eintragen.
Zum Ausprobieren einen anderen Zielordner angeben. Mit `DEMO_NICE=10` läuft alles mit
niedriger Priorität; für die endgültigen Videos sollte der Rechner möglichst frei sein.

Einzelne Schritte, wenn etwas wiederholt werden soll:

```bash
./start.sh 1920x1080 && ./aufsetzen.sh es && ./fotos.sh es   # Fotos
./start.sh 1920x1080 && ./aufsetzen.sh es && ./leiste.sh es  # nur die Rewind-Leiste samt Werbeblöcken
./start.sh 1920x1080 && ./aufsetzen.sh es && ./limit.sh es   # nur „Limit erreicht“
./start.sh 1920x1080 && ./aufsetzen.sh de && ./portal.sh de  # Zuschauerseite, nur de und en
./start.sh 1280x720  && ./aufsetzen.sh es && ./video.sh es   # Rohvideos
./stop.sh
python3 zuschnitt.py es ../../public r-open r-start          # nur bestimmte Bilder
NUR=rewind REWIND="1 21.52 12.3" ./umwandeln.sh es ../../public  # nur ein Video; Anfang, Länge, Standbild in Sekunden
```

`gui.mjs` und `portal.mjs` brauchen `PLAYWRIGHT_MODULE` (Pfad zu Playwrights `index.mjs`), das Portal dazu
`CHROME_H264`: ein Google Chrome, weil Playwrights eigenes Chromium kein H.264 abspielt.

Mit `AUFNAHME_DIR` außerhalb des Standards muss die Variable für alle Schritte gesetzt sein.

## Aufbau

| Datei | Zweck |
|---|---|
| `texte.py` | Sprache und gemeinsame Namen; `t(de, en, es)` überall sonst |
| `programm.py` | Sender, Programm (XMLTV), Playlists, Logos |
| `quelle.py`, `proxy.py` | erfundene IPTV-Quelle mit sieben Tagen Rückschau, Demo-Proxys |
| `leiste.sh` | Rewind-Leiste. Die Werbeblöcke sind echt: `programm.py` plant sie (`origin/werbung.json`), `quelle.py` sendet sie als SCTE-35-Marken im Manifest, Server und Plugin werten sie wie bei einem richtigen Sender aus. `kodi.py` wartet, bis ein Block passend liegt (bis 20 min) |
| `demo_app.py` | StreamCow samt erfundenem Videotext, Untertiteln und gebremster „Hotel“-Leitung |
| `seed1.py` … `seed5.py`, `koppeln.py` | füllen den Server über seine API |
| `kodi.py` | bedient Kodi über JSON-RPC und fotografiert |
| `limit.py` | „Limit erreicht“: zweites Gerät belegt den einzigen Stream, danach startet der Sender von selbst |
| `gui.mjs` | Bilder der Web-Oberfläche, nur Deutsch und Englisch |
| `doku.mjs` | Bilder für die Doku: `doku.mjs <de\|en> [Namen]` nach `aufsetzen.sh`, legt `shots/d-<Sprache>-*.png` an; als `s-<Sprache>-d-<Name>.webp` (1600 Pixel) und `-720.webp` nach `public/img` |
| `portal_seed.py`, `portal.mjs` | Zuschauerseite mit Webplayer an Rechner und Handy (`w-<Sprache>-d-*`, `-m-*`) |
| `zuschnitt.py`, `umwandeln.sh` | WebP in zwei Größen; H.264 stumm samt Standbild |
| `material/` | Sendermotive und Clips (KI) und ihre Umwandlung in Segmente |

Nicht im Repo, sondern in `$AUFNAHME_DIR` (Standard `~/.cache/sc-demo`): `root/` (Debian-artiges
chroot mit Kodi 21, Xvfb, PulseAudio, ffmpeg und dem Hilfs-Add-on `script.demo`), `srv/`
(StreamCow), `pg/` (PostgreSQL), `motive/` und `origin/seg/` (Bildmaterial), `data/` (Zertifikat)
sowie `env` mit den Zugangsdaten der Demo (Vorlage `env.beispiel`).

## Regeln

- Nur erfundene Sender, Sendungen und Vereine. Adresse ist immer `tv.example.org`.
- Neben der Aufnahme können andere Kodis laufen. Deshalb eigenes Display (`:87`) und eigene Ports
  (JSON-RPC 9119, Web 8119), und Prozesse werden nur über das eigene chroot gefunden. Nie `pkill kodi`.
- Teletext-Texte ohne Akzente: Der Zeichensatz der Demo-Quelle kennt nur deutsche Umlaute.
