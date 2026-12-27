# streamcow.org

Quelltext der Projektseite von StreamCow: Englisch unter `/`, Deutsch unter `/de/`, Spanisch
unter `/es/`.
Statisches HTML aus Vite, ohne Framework, Cookies oder fremde Ressourcen. Ohne
JavaScript bleibt alles lesbar; die Aufnahmen startet man dann selbst.

| Pfad | Zweck |
|---|---|
| `src/content/en.ts`, `de.ts`, `es.ts` | alle Texte, gleiche Struktur über `types.ts` |
| `src/content/index.ts` | Liste der Sprachen; Umschalter, hreflang und Sitemap folgen ihr |
| `src/content/guides.ts` | Themenseiten (`/de/kodi-live-tv/` …), je Thema und Sprache eine Adresse |
| `src/content/release.ts` | Schalter `released`: stellt die ganze Seite auf „veröffentlicht“ um |
| `src/content/platforms.ts` | Geräte und Systeme mit Stufe, einzeln abschaltbar; speist alle Stellen der Seite |
| `src/content/media.ts` | welche Fassung (noch) Aufnahmen einer anderen Sprache zeigt |
| `src/sections.ts` | rendert die Abschnitte beim Build zu HTML |
| `src/style.css` | Gestaltung, hell und dunkel |
| `plugins/landing.ts` | Kopfdaten, strukturierte Daten, Themenseiten (aus `guide.html`), Sitemap, robots.txt, CSS in die Seite |
| `public/img/` | Bilder (KI-generiert); `s-<Sprache>-<Name>.webp` sind echte Bildschirmfotos |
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
npm run screens      # Screenshots Desktop/Handy, hell/dunkel
npm run lighthouse
npm run og           # Vorschaubilder und PNG-Icons neu erzeugen
```

`check`, `screens` und `og` brauchen Playwright mit Chromium. Ist es nicht im Projekt
installiert: `PLAYWRIGHT_MODULE=/pfad/zu/playwright/index.mjs`, optional `CHROME_PATH`.

## Veröffentlichung

Ein Push auf `main` baut die Seite und veröffentlicht sie über GitHub Pages auf
https://streamcow.org/ (`.github/workflows/pages.yml`).

## Inhaltliche Regeln

- Nur Funktionen nennen, die es im Code gibt. Keine Rechtsversprechen.
- Anbieter, Länder und Rückspulzeiten stammen aus den Adaptern in StreamCow
  (`providers/`, `catchup_seconds`). Logos sind die offiziellen App-Symbole
  (`public/img/logo-*.webp`, über Telerising `logo-tr-*.webp`), Rechte bei den Inhabern. Keine Senderlogos.
- Keine Anzahl der Anbieter nennen, sie ändert sich.
- Bildschirmfotos und Videos stammen aus echtem Kodi mit `pvr.streamcow` und einem echten Server,
  aber nur mit erfundenen Sendern und Beispieladressen. Nie echte Sender, Konten,
  IP-Adressen oder Tokens zeigen. Jedes Bild gibt es als `.webp` und `-720.webp`.
- Aufnahmen aus Kodi entstehen mit `scripts/aufnahmen/` (Anleitung dort), je Sprache eigene.
  Bilder der Web-Oberfläche zeigt Spanisch auf Englisch; was es auf Spanisch gibt, steht in
  `src/content/media.ts`.
- Das Kodi-Plugin gibt es auf Deutsch, Englisch und Spanisch, die Web-Oberfläche des Servers
  nur auf Deutsch und Englisch. Spanische Texte: neutral, tú-Form.
- Geräte nur in `src/content/platforms.ts` pflegen, als Gerätenamen statt Architektur-Kürzel.
  „Im Einsatz“ heißt wirklich benutzt; „Sollte laufen“ ist ungetestet. Marken nur als
  Gerätenamen, keine Partnerschaft andeuten.
- Der Vergleich nennt auch, was StreamCow nicht kann. Aussagen zu Tvheadend vor
  Änderungen prüfen.
- Zur Veröffentlichung nur `released` in `src/content/release.ts` auf `true` stellen. Ansehen geht vorher mit
  `RELEASED=1 npm run build`. Vorher müssen das Repo `streamcow` und das Image
  `ghcr.io/matthias1232/streamcow` öffentlich sein, sonst laufen Links und Befehl ins Leere.
- Bis dahin sind beide Installationswege sichtbar und ausfüllbar, aber Kopieren und Download gesperrt.
- Der Download der fertigen VM hat den eigenen Schalter `isoReady` (Vorschau: `RELEASED=1 ISO=1`). Vorher muss
  der Speicher stehen, Anleitung in `coreos/README.md` im Repo `streamcow`. Ohne ihn blendet die
  veröffentlichte Seite den VM-Weg aus.
- `src/coreos/` ist eine Kopie aus dem Repo `streamcow` und wird nur dort geändert: `npm run coreos`.
- Der Installationsbefehl entsteht in `src/installer.ts`. Optionen, erlaubte Zeichen und interne Ports
  müssen zu `install.sh` im Repo `streamcow` passen.
- Titel höchstens 70, Beschreibungen 100 bis 165 Zeichen (`npm run check` prüft die Themenseiten).
