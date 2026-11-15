# StreamCow – Landingpage

Statische, zweisprachige Projektseite für StreamCow: Englisch unter `/`,
Deutsch unter `/de/`. Kein Framework, keine Cookies, kein Tracking, keine
externen Ressourcen (Systemschriften, alle Grafiken lokal). Ausgeliefert werden
reines HTML, rund 12 kB CSS und 2 kB JavaScript (Hell/Dunkel-Schalter, mobiles
Menü, Kopierknöpfe). Ohne JavaScript ist die Seite voll lesbar und folgt dem
Farbschema des Systems.

## Aufbau

| Pfad | Zweck |
|---|---|
| `index.html`, `de/index.html`, `404.html` | Einstiegspunkte; enthalten nur Kopf und Platzhalter |
| `src/content/en.ts`, `de.ts` | sämtliche Texte, typisiert über `src/content/types.ts` |
| `src/sections.ts` | rendert die Abschnitte und die 404-Seite zu HTML (zur Build-Zeit) |
| `plugins/landing.ts` | Vite-Plugin: setzt Inhalt, Meta-Tags, hreflang, JSON-LD ein; erzeugt `sitemap.xml` und `robots.txt` |
| `src/style.css` | Gestaltung, Farben für hell und dunkel |
| `src/main.ts` | Theme-Schalter, Menü, Kopieren |
| `src/brand/` | Bildmarke (Kuhkopf) und Wortmarke als SVG |
| `public/img/` | Hero, Maskottchen, Feature-Illustrationen (SVG) |
| `public/og-en.png`, `og-de.png` | Social-Vorschau 1200×630 je Sprache |
| `public/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Icons |
| `scripts/art.mjs` | Generator aller SVG-Grafiken (gemeinsame Bauteile) |
| `scripts/og.mjs` | Social-Vorschau und PNG-Icons per Playwright (HTML → PNG) |
| `scripts/screens.mjs` | Screenshots Desktop/Mobil × hell/dunkel |
| `scripts/lighthouse.mjs` | Lighthouse-Messung gegen `vite preview` |

## Befehle

```bash
npm ci
npm run dev          # http://localhost:5173/streamcow-site/
npm run build        # Typprüfung + Ausgabe in dist/
npm run preview -- --port 4321 --strictPort
```

Grafiken und Vorschaubilder sind eingecheckt und müssen nur nach Änderungen
neu erzeugt werden:

```bash
node scripts/art.mjs            # SVGs nach src/brand/ und public/img/
node scripts/art.mjs --assets   # zusätzlich Kopie nach ../streamcow-assets/svg/
npm run og                      # og-*.png, favicon-32.png, apple-touch-icon.png
SCREENS_URL=http://localhost:4321/streamcow-site/ npm run screens
LH_URL=http://localhost:4321/streamcow-site/ npm run lighthouse
```

`og`, `screens` brauchen Playwright mit Chromium. Ist es nicht im Projekt
installiert: `PLAYWRIGHT_MODULE=/pfad/zu/node_modules/playwright/index.mjs`
und optional `CHROME_PATH=/pfad/zu/chrome` setzen.

## Adresse und base-Pfad

Standard ist die spätere GitHub-Pages-Adresse
`https://matthias1232.github.io/streamcow-site/`. Beides lässt sich beim Build
ändern; Canonical, hreflang, og:image, Sitemap und robots.txt folgen automatisch:

```bash
SITE_BASE=/ SITE_ORIGIN=https://streamcow.example npm run build
```

## Veröffentlichung (später)

Das Repository ist privat, deshalb ist der Workflow deaktiviert:
`.github/workflows-disabled/pages.yml`. Zum Veröffentlichen die Datei nach
`.github/workflows/` verschieben, in den Repository-Einstellungen unter
*Pages* „GitHub Actions“ als Quelle wählen und auf `main` pushen.

In den Installationsschritten steht `<owner>` als Platzhalter für die noch
privaten Repositories – vor der Veröffentlichung in `src/content/en.ts` und
`de.ts` ersetzen.

## Inhaltliche Regeln

- Sachlich, keine Rechts- oder Legalitätsversprechen. Kernaussage: Widevine
  läuft im Player (Kodi mit inputstream.adaptive, Browser); der Server reicht
  nur die Lizenzanfrage weiter und entschlüsselt nichts.
- Keine Senderlogos und keine Logos der Anbieter; Anbieter nur als Text.
- Beide Sprachdateien immer gemeinsam pflegen (gleiche Struktur über den Typ).
