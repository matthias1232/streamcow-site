#!/usr/bin/env node
/**
 * Erzeugt alle Markengrafiken von StreamCow als flache SVGs.
 *
 *   node scripts/art.mjs            schreibt nach src/brand/ und public/img/
 *   node scripts/art.mjs --assets   zusätzlich Kopie nach ../streamcow-assets/svg/
 *
 * Alle Grafiken bestehen aus denselben Bauteilen (Kuhkopf, Kuhkörper, Geräte),
 * damit Logo, Maskottchen und Illustrationen zusammenpassen. Die Dateien sind
 * eingecheckt; das Skript muss nur nach einer Änderung hier laufen.
 */
import { mkdirSync, writeFileSync, copyFileSync } from "node:fs";
import { dirname, resolve, basename } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export const C = {
  brown: "#7a4a2a",
  ink: "#3b2416",
  eye: "#2a1a10",
  cream: "#f6efe2",
  creamShade: "#e6d7bd",
  horn: "#efe0bd",
  pink: "#f0a8a0",
  nostril: "#b8615a",
  green: "#4c9a52",
  greenDark: "#367a3d",
  greenLight: "#8cc26b",
  sky: "#e3f1e6",
  sun: "#ffd98a",
  screen: "#20372a",
};

const S = `stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;

/** Kuhkopf im Raster 128×128 (sichtbar etwa x 6–122, y 11–108). */
export function cowHead(id) {
  return `<defs><clipPath id="${id}-h"><rect x="32" y="24" width="64" height="76" rx="30"/></clipPath></defs>
  <g ${S}>
    <path d="M45 34C38 28 36 20 39 11c5 6 10 12 16 17z" fill="${C.horn}"/>
    <path d="M83 34c7-6 9-14 6-23-5 6-10 12-16 17z" fill="${C.horn}"/>
    <ellipse cx="23" cy="52" rx="17" ry="9.5" transform="rotate(-22 23 52)" fill="${C.cream}"/>
    <ellipse cx="105" cy="52" rx="17" ry="9.5" transform="rotate(22 105 52)" fill="${C.brown}"/>
    <rect x="32" y="24" width="64" height="76" rx="30" fill="${C.cream}"/>
  </g>
  <ellipse cx="21" cy="53" rx="9" ry="4.2" transform="rotate(-22 21 53)" fill="${C.pink}"/>
  <ellipse cx="107" cy="53" rx="9" ry="4.2" transform="rotate(22 107 53)" fill="${C.pink}"/>
  <g clip-path="url(#${id}-h)" fill="${C.brown}">
    <path d="M28 42c8-12 28-12 32 4 3 14-6 24-18 24-10 0-18-6-18-14z"/>
    <path d="M76 22c10-2 22 4 22 12-8 6-18 4-22-2z"/>
  </g>
  <rect x="32" y="24" width="64" height="76" rx="30" fill="none" ${S}/>
  <ellipse cx="38" cy="76" rx="5" ry="3" fill="${C.pink}" opacity=".6"/>
  <ellipse cx="90" cy="76" rx="5" ry="3" fill="${C.pink}" opacity=".6"/>
  <ellipse cx="64" cy="90" rx="30" ry="18" fill="${C.pink}" ${S}/>
  <ellipse cx="53" cy="90" rx="4" ry="5.5" fill="${C.nostril}"/>
  <ellipse cx="75" cy="90" rx="4" ry="5.5" fill="${C.nostril}"/>
  <circle cx="49" cy="56" r="7.5" fill="${C.eye}"/>
  <circle cx="79" cy="56" r="7.5" fill="${C.eye}"/>
  <circle cx="51.5" cy="53" r="2.6" fill="#fff"/>
  <circle cx="81.5" cy="53" r="2.6" fill="#fff"/>`;
}

/** Ganze junge Kuh im Raster 300×240, Kopf zum Betrachter. */
export function cow(id) {
  const leg = (x, shade) =>
    `<rect x="${x}" y="158" width="24" height="60" rx="10" fill="${shade ? C.creamShade : C.cream}" ${S}/>
     <path d="M${x + 1.75} 204h20.5v6a8 8 0 0 1-8 8h-4.5a8 8 0 0 1-8-8z" fill="${C.ink}"/>`;
  return `<defs><clipPath id="${id}-b"><rect x="92" y="92" width="180" height="98" rx="48"/></clipPath></defs>
  <ellipse cx="170" cy="222" rx="118" ry="10" fill="#000" opacity=".08"/>
  <path d="M266 118c18 8 22 34 14 58" fill="none" ${S}/>
  <path d="M272 172c6-4 14 0 14 8s-8 12-14 8c-4-4-4-12 0-16z" fill="${C.brown}" ${S}/>
  ${leg(132, true)}${leg(234, true)}
  <rect x="92" y="92" width="180" height="98" rx="48" fill="${C.cream}" ${S}/>
  <g clip-path="url(#${id}-b)" fill="${C.brown}">
    <path d="M182 104c20-14 58-8 62 18 4 26-18 42-40 38-24-4-38-36-22-56z"/>
    <path d="M250 92c14 0 26 10 24 22-10 4-22-2-26-12z"/>
    <ellipse cx="128" cy="178" rx="16" ry="11"/>
  </g>
  <rect x="92" y="92" width="180" height="98" rx="48" fill="none" ${S}/>
  ${leg(108, false)}${leg(206, false)}
  <g transform="translate(2 2) scale(1.18)">${cowHead(id)}</g>`;
}

/** Fernseher mit Senderliste; Raster 220×176 (inkl. Fuß). */
function tv() {
  const rows = [C.green, C.cream, C.cream, C.cream];
  return `<path d="M80 136l-14 38M140 136l14 38" ${S} fill="none"/>
  <rect x="0" y="0" width="220" height="140" rx="16" fill="${C.ink}"/>
  <rect x="10" y="10" width="200" height="120" rx="9" fill="${C.screen}"/>
  ${rows
    .map(
      (c, i) => `<rect x="22" y="${22 + i * 26}" width="16" height="16" rx="4" fill="${i === 0 ? C.green : C.brown}"/>
  <rect x="46" y="${25 + i * 26}" width="${i === 0 ? 70 : 54 + (i % 2) * 14}" height="10" rx="5" fill="${c}" opacity="${i === 0 ? 1 : 0.55}"/>`,
    )
    .join("")}
  <rect x="130" y="22" width="68" height="44" rx="7" fill="${C.greenLight}"/>
  <path d="M157 34v20l16-10z" fill="${C.cream}"/>
  <rect x="130" y="74" width="68" height="8" rx="4" fill="${C.cream}" opacity=".45"/>
  <rect x="130" y="88" width="46" height="8" rx="4" fill="${C.cream}" opacity=".3"/>
  <rect x="130" y="108" width="68" height="6" rx="3" fill="${C.cream}" opacity=".2"/>
  <rect x="130" y="108" width="40" height="6" rx="3" fill="${C.green}"/>`;
}

/** Tablet mit Programmführer; Raster 120×86. */
function tablet() {
  const bars = [
    [0, 44, C.green],
    [48, 50, C.brown],
    [0, 30, C.brown],
    [34, 64, C.green],
    [0, 58, C.green],
    [62, 36, C.brown],
  ];
  return `<rect x="0" y="0" width="120" height="86" rx="12" fill="${C.ink}"/>
  <rect x="8" y="8" width="104" height="70" rx="6" fill="${C.cream}"/>
  ${bars
    .map(
      ([x, w, c], i) =>
        `<rect x="${14 + x}" y="${16 + Math.floor(i / 2) * 20}" width="${w}" height="13" rx="4" fill="${c}" opacity="${c === C.brown ? 0.75 : 1}"/>`,
    )
    .join("")}`;
}

/** Smartphone; Raster 50×92. */
function phone() {
  return `<rect x="0" y="0" width="50" height="92" rx="10" fill="${C.ink}"/>
  <rect x="5" y="9" width="40" height="72" rx="5" fill="${C.screen}"/>
  <rect x="10" y="16" width="30" height="22" rx="4" fill="${C.greenLight}"/>
  <path d="M22 21v12l9-6z" fill="${C.cream}"/>
  <rect x="10" y="46" width="30" height="6" rx="3" fill="${C.cream}" opacity=".6"/>
  <rect x="10" y="57" width="22" height="6" rx="3" fill="${C.cream}" opacity=".4"/>
  <rect x="10" y="68" width="26" height="6" rx="3" fill="${C.cream}" opacity=".3"/>
  <rect x="19" y="3.5" width="12" height="2.5" rx="1.25" fill="${C.screen}"/>`;
}

/** Kleiner Server im Kuh-Look; Raster 90×64. */
function server() {
  return `<rect x="0" y="0" width="90" height="64" rx="12" fill="${C.cream}" ${S}/>
  <path d="M8 4c10 0 18 8 16 18-8 4-18 0-20-8z" fill="${C.brown}"/>
  <ellipse cx="66" cy="44" rx="12" ry="8" fill="${C.brown}"/>
  <rect x="0" y="0" width="90" height="64" rx="12" fill="none" ${S}/>
  <circle cx="74" cy="16" r="5" fill="${C.green}"/>
  <rect x="30" y="14" width="30" height="5" rx="2.5" fill="${C.ink}" opacity=".35"/>
  <rect x="30" y="26" width="22" height="5" rx="2.5" fill="${C.ink}" opacity=".35"/>`;
}

/** Signalwellen: Viertelbögen nach oben rechts. */
function waves(cx, cy, radii, color = C.green) {
  return radii
    .map(
      (r, i) =>
        `<path d="M${cx - r * 0.7} ${cy - r * 0.7}A${r} ${r} 0 0 1 ${cx + r * 0.7} ${cy - r * 0.7}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" opacity="${1 - i * 0.22}"/>`,
    )
    .join("");
}

function card(w, h, id, inner, bg = C.sky) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs><clipPath id="${id}-c"><rect width="${w}" height="${h}" rx="28"/></clipPath></defs>
  <g clip-path="url(#${id}-c)">
  <rect width="${w}" height="${h}" fill="${bg}"/>
  ${inner}
  </g>
</svg>
`;
}

const flowers = (pts) =>
  pts
    .map(
      ([x, y, c]) =>
        `<g transform="translate(${x} ${y})"><circle r="4" cx="-4" fill="${c}"/><circle r="4" cx="4" fill="${c}"/><circle r="4" cy="-4" fill="${c}"/><circle r="4" cy="4" fill="${c}"/><circle r="3" fill="${C.sun}"/></g>`,
    )
    .join("");

const cloud = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".9"><rect x="0" y="14" width="96" height="26" rx="13"/><circle cx="34" cy="16" r="18"/><circle cx="60" cy="14" r="14"/></g>`;

// ---------------------------------------------------------------- Grafiken

const files = {};

files["src/brand/cow-mark.svg"] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">
  ${cowHead("scm")}
</svg>
`;

files["public/favicon.svg"] = files["src/brand/cow-mark.svg"];

files["src/brand/wordmark.svg"] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 128" width="520" height="128">
  ${cowHead("scw")}
  <text x="140" y="86" font-family="ui-rounded, 'Nunito', 'Arial Rounded MT Bold', 'Segoe UI', system-ui, sans-serif" font-size="64" font-weight="800" letter-spacing="-1" fill="${C.brown}">Stream<tspan fill="${C.green}">Cow</tspan></text>
</svg>
`;

files["public/img/mascot.svg"] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 240" width="300" height="240">
  ${cow("scc")}
</svg>
`;

files["public/img/hero.svg"] = card(
  640,
  520,
  "sch",
  `<circle cx="540" cy="92" r="46" fill="${C.sun}" opacity=".8"/>
  ${cloud(70, 60, 1)}${cloud(400, 34, 0.75)}
  <path d="M0 318C120 262 258 286 360 312s200-36 280-18V520H0z" fill="${C.greenLight}"/>
  <path d="M0 392c160-44 380-26 640-38V520H0z" fill="${C.green}"/>
  ${flowers([
    [40, 470, "#fff"],
    [318, 486, C.pink],
    [610, 440, "#fff"],
    [470, 500, "#fff"],
  ])}
  <g transform="translate(392 180)">${tv()}</g>
  <g transform="translate(250 92) rotate(-8 60 43)">${tablet()}</g>
  <g transform="translate(578 262) rotate(8 25 46)">${phone()}</g>
  <g transform="translate(292 386)">${server()}</g>
  ${waves(337, 372, [34, 56, 78])}
  <g transform="translate(8 262) scale(0.9)">${cow("schc")}</g>`,
);

files["public/img/feature-one-list.svg"] = card(
  480,
  320,
  "sf1",
  `<path d="M0 262c140-24 320-20 480-30V320H0z" fill="${C.greenLight}" opacity=".7"/>
  <g transform="translate(130 56) scale(1.0)">${tv()}</g>
  ${[
    [40, 70, C.brown],
    [40, 120, C.green],
    [40, 170, C.brown],
  ]
    .map(
      ([x, y, c]) =>
        `<g transform="translate(${x} ${y})"><rect width="64" height="34" rx="10" fill="${C.cream}" ${S}/><rect x="10" y="10" width="14" height="14" rx="4" fill="${c}"/><rect x="30" y="13" width="24" height="8" rx="4" fill="${C.ink}" opacity=".35"/></g>
         <path d="M${x + 70} ${y + 17}C${x + 84} ${y + 17} ${x + 80} 130 128 130" fill="none" stroke="${C.green}" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/>`,
    )
    .join("")}
  <g transform="translate(372 196) scale(0.62)">${cowHead("sf1h")}</g>`,
);

files["public/img/feature-license.svg"] = card(
  480,
  320,
  "sf2",
  `<path d="M0 270c140-24 320-20 480-30V320H0z" fill="${C.greenLight}" opacity=".7"/>
  <g transform="translate(28 60)">
    <rect x="0" y="22" width="110" height="48" rx="24" fill="#fff" ${S}/>
    <circle cx="36" cy="28" r="22" fill="#fff" ${S}/><circle cx="68" cy="22" r="18" fill="#fff" ${S}/>
    <rect x="4" y="30" width="102" height="36" rx="18" fill="#fff"/>
    <rect x="30" y="42" width="50" height="8" rx="4" fill="${C.ink}" opacity=".3"/>
  </g>
  <g transform="translate(196 196)">${server()}</g>
  <g transform="translate(330 70) scale(0.62)">${tv()}</g>
  <g transform="translate(372 98)">
    <circle cx="20" cy="20" r="24" fill="${C.cream}" ${S}/>
    <path d="M10 18h20v16H10z" fill="${C.green}" ${S}/>
    <path d="M14 18v-5a6 6 0 0 1 12 0v5" fill="none" ${S}/>
  </g>
  <path d="M140 116C200 116 210 180 236 192" fill="none" stroke="${C.brown}" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 11"/>
  <path d="M290 192C318 170 320 150 330 140" fill="none" stroke="${C.brown}" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 11"/>
  <g transform="translate(220 128)">
    <circle cx="20" cy="20" r="20" fill="${C.sun}" ${S}/>
    <circle cx="14" cy="20" r="6" fill="none" ${S}/>
    <path d="M20 20h14M30 20v6" fill="none" ${S}/>
  </g>`,
);

files["public/img/feature-devices.svg"] = card(
  480,
  320,
  "sf3",
  `<path d="M0 262c140-24 320-20 480-30V320H0z" fill="${C.greenLight}" opacity=".7"/>
  <g transform="translate(36 70) scale(0.9)">${tv()}</g>
  <g transform="translate(130 244)">
    <rect width="96" height="26" rx="8" fill="${C.ink}"/>
    <circle cx="80" cy="13" r="4" fill="${C.green}"/>
    <rect x="12" y="10" width="40" height="6" rx="3" fill="${C.cream}" opacity=".4"/>
  </g>
  <g transform="translate(250 92)">
    <rect x="10" y="0" width="150" height="100" rx="10" fill="${C.ink}"/>
    <rect x="18" y="8" width="134" height="84" rx="5" fill="${C.cream}"/>
    <rect x="28" y="18" width="70" height="44" rx="6" fill="${C.green}"/>
    <path d="M56 30v20l16-10z" fill="${C.cream}"/>
    <rect x="106" y="18" width="38" height="8" rx="4" fill="${C.brown}" opacity=".7"/>
    <rect x="106" y="32" width="30" height="8" rx="4" fill="${C.brown}" opacity=".5"/>
    <rect x="28" y="72" width="116" height="8" rx="4" fill="${C.brown}" opacity=".3"/>
    <path d="M0 100h170l-8 12H8z" fill="${C.ink}"/>
  </g>
  <g transform="translate(398 150) rotate(6 25 46)">${phone()}</g>`,
);

files["public/img/feature-install.svg"] = card(
  480,
  320,
  "sf4",
  `<path d="M0 262c140-24 320-20 480-30V320H0z" fill="${C.greenLight}" opacity=".7"/>
  <g transform="translate(40 52)">
    <rect width="230" height="150" rx="14" fill="${C.ink}"/>
    <circle cx="20" cy="18" r="5" fill="${C.pink}"/><circle cx="36" cy="18" r="5" fill="${C.sun}"/><circle cx="52" cy="18" r="5" fill="${C.greenLight}"/>
    <path d="M20 50l12 9-12 9" fill="none" stroke="${C.green}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="42" y="54" width="120" height="9" rx="4.5" fill="${C.cream}" opacity=".75"/>
    <rect x="20" y="84" width="150" height="9" rx="4.5" fill="${C.cream}" opacity=".4"/>
    <rect x="20" y="106" width="96" height="9" rx="4.5" fill="${C.cream}" opacity=".4"/>
    <rect x="124" y="106" width="40" height="9" rx="4.5" fill="${C.green}"/>
  </g>
  ${[
    [300, 160, C.cream],
    [372, 160, C.cream],
    [336, 104, C.cream],
  ]
    .map(
      ([x, y, c], i) =>
        `<g transform="translate(${x} ${y})"><rect width="64" height="52" rx="8" fill="${c}" ${S}/>${
          i === 2 ? `<ellipse cx="18" cy="16" rx="10" ry="7" fill="${C.brown}"/><circle cx="48" cy="38" r="5" fill="${C.green}"/>` : `<rect x="12" y="20" width="40" height="5" rx="2.5" fill="${C.ink}" opacity=".3"/><ellipse cx="50" cy="12" rx="8" ry="6" fill="${C.brown}"/>`
        }<rect width="64" height="52" rx="8" fill="none" ${S}/></g>`,
    )
    .join("")}`,
);

// Icons für Bild-Agent und Plugin: reine Kopfmarke auf Kreis (Plugin-Icon).
files["public/img/icon-badge.svg"] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
  <rect width="256" height="256" rx="56" fill="${C.green}"/>
  <g transform="translate(24 30) scale(1.62)">${cowHead("scib")}</g>
</svg>
`;

for (const [rel, svg] of Object.entries(files)) {
  const out = resolve(root, rel);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, svg.replace(/\n\s*\n/g, "\n"));
}
console.log(`${Object.keys(files).length} Grafiken geschrieben.`);

if (process.argv.includes("--assets")) {
  const target = resolve(root, "../streamcow-assets/svg");
  mkdirSync(target, { recursive: true });
  const names = {
    "src/brand/cow-mark.svg": "logo-mark.svg",
    "src/brand/wordmark.svg": "logo-wordmark.svg",
    "public/img/mascot.svg": "mascot.svg",
    "public/img/hero.svg": "hero.svg",
    "public/img/icon-badge.svg": "icon-badge.svg",
  };
  for (const rel of Object.keys(files)) {
    if (rel === "public/favicon.svg") continue;
    copyFileSync(resolve(root, rel), resolve(target, names[rel] ?? basename(rel)));
  }
  console.log(`Kopie nach ${target}`);
}
