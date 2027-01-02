# streamcow.org

Quelltext der Projektseite von StreamCow: Englisch unter `/`, Deutsch unter `/de/`, Spanisch
unter `/es/`.
Statisches HTML aus Vite, ohne Framework, Cookies oder fremde Ressourcen; Statistik nur nach Zustimmung. Ohne
JavaScript bleibt alles lesbar; die Aufnahmen startet man dann selbst.

| Pfad | Zweck |
|---|---|
| `src/content/en.ts`, `de.ts`, `es.ts` | alle Texte, gleiche Struktur über `types.ts` |
| `src/content/index.ts` | Liste der Sprachen; Umschalter, hreflang und Sitemap folgen ihr |
| `src/content/assistants.ts` | Einrichtung je KI-Assistent; dieselben Formate wie auf der Seite MCP im Repo `streamcow`, beide zusammen ändern |
| `src/content/guides.ts` | Themenseiten (`/de/kodi-live-tv/` …), je Thema und Sprache eine Adresse |
| `src/content/guide-assistant.ts`, `mcp-tools.ts` | Themenseite zum MCP-Server mit Beispiel-Prompts und die Liste seiner Werkzeuge (`check:docs` vergleicht sie mit dem Server) |
| `src/docs/` | Doku (`/docs/`, `/de/doku/`, `/es/docs/`): ein Markdown je Kapitel und Sprache, `index.ts` macht daraus HTML |
| `src/content/about.ts` | Seite über den Entwickler und seine Profile; ein leeres Profil erscheint nirgends |
| `src/content/release.ts` | Schalter `released`: stellt die ganze Seite auf „veröffentlicht“ um |
| `src/content/legal.ts` | Kontakt, Datenschutz und Text des Banners; mit Anschrift in `contact` wird aus Kontakt ein Impressum |
| `src/stats.ts` | Banner und Seitenstatistik (Umami Cloud) |
| `src/content/platforms.ts` | Geräte und Systeme mit Stufe, einzeln abschaltbar; speist alle Stellen der Seite |
| `src/content/media.ts` | welche Fassung (noch) Aufnahmen einer anderen Sprache zeigt |
| `src/recipes.ts` | Compose-Datei mit ihren Befehlen, Autoinstall, Kickstart und cloud-init; baut das kleine ISO |
| `src/sections.ts` | rendert die Abschnitte beim Build zu HTML |
| `src/style.css` | Gestaltung, hell und dunkel |
| `plugins/landing.ts` | Kopfdaten, strukturierte Daten, Themenseiten (aus `guide.html`), Sitemap, robots.txt, CSS in die Seite |
| `public/img/` | Bilder (KI-generiert); `s-<Sprache>-<Name>.webp` sind echte Bildschirmfotos, mit `p-` am Anfang des Namens aus einem leeren Proxmox VE |
| `public/video/` | echte Aufnahmen aus Kodi je Sprache (H.264, stumm) mit Standbild |
| `scripts/aufnahmen/` | nimmt Bildschirmfotos und Videos aus einem Demo-Kodi neu auf |
| `src/fonts/` | Bricolage Grotesque und Figtree (SIL OFL, Lizenztexte liegen bei) |

## Befehle

```bash
npm ci
npm run dev
npm run build
npm run preview -- --port 4321 --strictPort
npm run check        # Verhaltenstest gegen die Vorschau (CHECK_URL für andere Adressen)
npm run check:docs   # Doku: stimmen Beschriftungen und Umgebungsvariablen mit dem Repo streamcow überein?
npm run screens      # Screenshots Desktop/Handy, hell/dunkel
npm run lighthouse
npm run og           # Vorschaubilder und PNG-Icons neu erzeugen
```

`check`, `screens` und `og` brauchen Playwright mit Chromium. Ist es nicht im Projekt
installiert: `PLAYWRIGHT_MODULE=/pfad/zu/playwright/index.mjs`, optional `CHROME_PATH`.

## Veröffentlichung

Ein Push auf `main` baut die Seite und veröffentlicht sie über GitHub Pages auf
https://streamcow.org/ (`.github/workflows/pages.yml`).

## Statistik

`umamiId` in `src/content/release.ts` ist die Website-ID aus Umami Cloud (Konto mit Region **EU**). Damit erscheint das
Banner, ein leerer Wert schaltet beides ab. Downloads zählt GitHub, auch ohne Zustimmung: im Repo `streamcow`
`tools/install-release.sh zahlen` (Linux-Befehl) und `coreos/upload.sh zahlen` (ISO und Proxmox-Template).

Vorschau ohne Statistik: `UMAMI_ID= npm run build`. Umamis eigenes Skript nicht einbauen,
es würde ohne Zustimmung laden.

- Vor der Zustimmung geht keine Anfrage an Umami; `npm run check` prüft das samt Ablehnung und Widerruf.
- `track("Name")` zählt ein Ereignis, höchstens einmal je Seitenaufruf und nie mit Eingaben aus Formularen. Was gesendet
  wird, steht im Datenschutztext: beides zusammen ändern.
- Umamis Gratis-Plan umfasst 100.000 Ereignisse im Monat (Seitenaufrufe und Ereignisse zusammen) und speichert
  sechs Monate. Bei einem anderen Plan die Frist im Datenschutztext anpassen.

## Inhaltliche Regeln

- Nur Funktionen nennen, die es im Code gibt. Keine Rechtsversprechen.
- Anbieter, Länder und Rückspulzeiten stammen aus den Adaptern in StreamCow
  (`providers/`, `catchup_seconds`). Logos sind die offiziellen App-Symbole
  (`public/img/logo-*.webp`, über Telerising `logo-tr-*.webp`), Rechte bei den Inhabern. Keine Senderlogos.
- Keine Anzahl der Anbieter nennen, sie ändert sich.
- Bildschirmfotos und Videos stammen aus echtem Kodi mit `pvr.streamcow` und einem echten Server,
  aber nur mit erfundenen Sendern und Beispieladressen. Nie echte Sender, Konten,
  IP-Adressen oder Tokens zeigen. Jedes Bild gibt es als `.webp` und `-720.webp`.
- Aufnahmen aus Kodi entstehen mit `scripts/aufnahmen/` (Anleitung dort), je Sprache eigene. Bei neuen Videos das
  Datum in `clipDates` (`plugins/landing.ts`) mitziehen.
  Bilder der Web-Oberfläche zeigt Spanisch auf Englisch; was es auf Spanisch gibt, steht in
  `src/content/media.ts`.
- Das Kodi-Plugin gibt es auf Deutsch, Englisch und Spanisch, die Web-Oberfläche des Servers
  nur auf Deutsch und Englisch. Spanische Texte: neutral, tú-Form.
- Geräte nur in `src/content/platforms.ts` pflegen, als Gerätenamen statt Architektur-Kürzel.
  „Im Einsatz“ heißt wirklich benutzt; „Sollte laufen“ ist ungetestet. Marken nur als
  Gerätenamen, keine Partnerschaft andeuten.
- StreamCow ist nicht nur für Kodi da, aber ausdrücklich dafür optimiert: immer beides sagen, nie „für Kodi gebaut“.
- Botschaft: Tvheadend-Alternative mit vollem Kodi-Support. Reihenfolge: Hero, Kurzvergleich (`tvheadend`), Aufnahme mit
  Erklärung zum Tempo, dann das Plugin mit der Übersicht aller Funktionen (`kodi.overview`). Neue Funktion im Plugin:
  dort eintragen, `to` zeigt auf den Abschnitt, der sie erklärt; die wichtigsten stehen auch im Hero (`hero.features`).
- Im Kurzvergleich steht immer auch, was StreamCow nicht kann (Tuner, Radio, HTSP). „Werbeerkennung“ nur zusammen mit
  dem Hinweis, dass der Anbieter Schnittmarken liefern muss.
- Ändert sich der Titel im Hero, auch `texts` in `scripts/og.mjs` anpassen und `npm run og` ausführen.
- Zum Tempo keine Zahlen ohne Messung; das Balkenbild (`race` in `src/sections.ts`) ist nur ein Schema.
- Der Vergleich nennt auch, was StreamCow nicht kann. Aussagen zu Tvheadend vor
  Änderungen prüfen.
- Zur Veröffentlichung nur `released` in `src/content/release.ts` auf `true` stellen. Ansehen geht vorher mit
  `RELEASED=1 npm run build`. Vorher müssen das Repo `streamcow` und das Image
  `ghcr.io/matthias1232/streamcow` öffentlich sein, sonst laufen Links und Befehl ins Leere.
- Bis dahin sind alle Installationswege sichtbar und ausfüllbar, aber Kopieren und Download gesperrt.
- Der Download der fertigen VM hat den eigenen Schalter `isoReady` (Vorschau: `RELEASED=1 ISO=1`, mit `ISO_BASE=/iso`
  kommen die Dateien aus dem Ordner `iso/` neben der Seite; nur intern anbieten). Vorher müssen die Dateien im Release
  `images` liegen, siehe `coreos/README.md` im Repo `streamcow`. Ohne den Schalter blendet die
  veröffentlichte Seite den VM-Weg aus.
- `src/coreos/` ist eine Kopie aus dem Repo `streamcow` und wird nur dort geändert: `npm run coreos`.
- Der Installationsbefehl entsteht in `src/installer.ts`. Optionen, erlaubte Zeichen und interne Ports
  müssen zu `install.sh` im Repo `streamcow` passen.
- Titel höchstens 70, Beschreibungen 100 bis 165 Zeichen (`npm run check` prüft die Themenseiten).

## Doku

Kapitel und Reihenfolge stehen in `docGroups` (`src/docs/index.ts`), die Texte in `src/docs/<sprache>/<id>.md`.
Jedes Kapitel gibt es in allen drei Sprachen. Kopf: `slug`, `nav`, `title`, `description`, danach `# Überschrift`.

- **Fett** nur für Beschriftungen aus der Oberfläche oder dem Kodi-Plugin, *kursiv* für Kodis eigene Menüs.
  Hervorhebung am Zeilenanfang endet mit Doppelpunkt. `npm run check:docs` prüft das.
- Spanisch nennt die englischen Beschriftungen, weil es die Web-Oberfläche nur auf Deutsch und Englisch gibt.
- Nur beschreiben, was der Code wirklich kann. Ändert sich eine Seite der Oberfläche, Kapitel und Bild mitziehen.
- Links: `[Text](doc:kodi)`, `doc:plex#abschnitt`, `home#install` für die Startseite.
- Bilder: `![Beschreibung](d-login "Unterschrift")`, Name ohne `s-<sprache>-`. Zwei Zeilen direkt untereinander
  stehen nebeneinander. Neue Bilder: `scripts/aufnahmen/doku.mjs`.
- Kästen: `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`. HTML ist nicht erlaubt.
- Code: ` ```installer ` enthält nur die Optionen von `install.sh`, den Rest ergänzt der Baustein. ` ```text ` hat
  keinen Kopierknopf.
- Umgebungsvariablen stehen in `src/docs/env.json`: Name, Vorgabe (`!` = Pflicht), Werte, Einheit, Text auf Deutsch,
  Englisch, Spanisch. ` ```env <gruppe> ` setzt eine Gruppe ein. `npm run check:docs` meldet, was fehlt oder abweicht.
