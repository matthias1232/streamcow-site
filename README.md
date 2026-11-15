# StreamCow — Landing Page

Statische Projektseite für GitHub Pages, zweisprachig (Deutsch unter `/`,
Englisch unter `/en/`). Kein Framework, kein API-Zugriff, kein Tracking.

## Warum ohne Framework?

Die Seite hat genau drei interaktive Teile: Sprachwechsel (normale Links),
Theme-Umschalter und die Scroll-Einblendung des Architekturdiagramms. Dafür
wäre eine SolidJS-Runtime (~7 kB gzip plus Router) unnötiger Ballast und würde
das Lighthouse-Ziel erschweren. Die Inhalte werden deshalb zur Build-Zeit in
HTML gerendert (siehe `plugins/landing.ts`), das ausgelieferte Ergebnis ist
reines HTML, CSS und rund 2 kB JavaScript.

## Aufbau

| Pfad | Zweck |
|---|---|
| `index.html`, `en/index.html` | Einstiegspunkt je Sprache; enthält nur Kopf und Platzhalter |
| `src/content/de.ts`, `en.ts` | sämtliche Texte, typisiert über `src/content/types.ts` |
| `src/sections.ts` | rendert die zehn Abschnitte zu HTML |
| `src/diagram.ts` | animiertes SVG-Architekturdiagramm |
| `src/style.css` | importiert die Tokens aus `web/src/app.css`, ergänzt Landing-Stile |
| `plugins/landing.ts` | Vite-Plugin: setzt Sections, Meta-Tags, hreflang zur Build-Zeit ein |
| `public/` | Fonts, Favicon, OpenGraph-Bild, robots.txt, sitemap.xml |

## Befehle

```bash
cd site
npm install
npm run dev        # http://localhost:5173/streamcow-open/
npm run build      # dist/
npm run preview    # http://localhost:4173/streamcow-open/
# in einem zweiten Terminal, waehrend preview auf 4311 laeuft:
SF_PREVIEW_PORT=4311 npm run lighthouse
```

Die letzten Messungen (2026-11-04, Lighthouse 12, Mobile-Profil) liegen unter
`reports/lighthouse-de.report.html` und `reports/lighthouse-en.report.html`.

## Regeln

- Nur belegte Aussagen. Jede Funktionsaussage stammt aus `README.md`,
  `docs/architecture.md`, `docs/drm-delivery.md` oder
  `docs/features-vs-tvheadend.md`.
- Keine Senderlogos, keine Programmbilder, keine Kodi-Screenshots mit fremden
  Inhalten. Die Galerie zeigt neutrale Platzhalter, bis echte GUI-Screenshots
  vorliegen.
- Keine Drittanbieter-Ressourcen zur Laufzeit: Inter liegt unter
  `public/fonts/`, es gibt keine Tracker und keine externen Skripte.
- Marke: Bildzeichen, Wortmarke, Favicon und beide OG-Karten stammen aus
  `web/src/brand/` (Richtung 3 „Signal-S“). Bildzeichen und Wortmarke werden
  zur Build-Zeit aus `site/src/brand/` inline gesetzt (Schriftzug
  `currentColor`), die OG-Karten liegen als `public/og.png` (DE) und
  `public/og-en.png` (EN). Bei einer Markenänderung beide Dateien und die
  OG-Karten neu kopieren.
