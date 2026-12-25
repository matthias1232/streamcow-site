# streamcow.org

Quelltext der Projektseite von StreamCow: Englisch unter `/`, Deutsch unter `/de/`.
Statisches HTML aus Vite, ohne Framework, Cookies oder fremde Ressourcen. Ohne
JavaScript bleibt alles lesbar; nur der Vorführ-Fernseher ist dann ein Standbild.

| Pfad | Zweck |
|---|---|
| `src/content/en.ts`, `de.ts` | alle Texte, gleiche Struktur über `types.ts` |
| `src/sections.ts` | rendert die Abschnitte beim Build zu HTML |
| `src/tv.ts` | Fernseher zum Ausprobieren |
| `src/style.css` | Gestaltung, hell und dunkel |
| `plugins/landing.ts` | Kopfdaten, Sitemap, robots.txt, CSS in die Seite |
| `public/img/` | Bilder (KI-generiert) |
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
- Keine Logos von Sendern oder Anbietern; Namen nur als Text.
- Sobald Quellcode und Add-on öffentlich sind: Hinweis im Hero, Installation und die
  erste Frage in beiden Sprachdateien anpassen.
