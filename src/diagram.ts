/**
 * StreamCow architecture diagram: provider -> gateway -> client.
 *
 * Returns a self-contained SVG string (no width/height, no styles, no scripts).
 * Every visible word comes from the passed labels; only symbols and numbers are
 * authored here. Colours read the page's CSS variables so light/dark both work.
 */

import type { DiagramLabels } from "./content/types";

const VIEW_WIDTH = 1000;
const VIEW_HEIGHT = 460;

/* -------------------------------------------------------------------------- */
/* Text measuring / wrapping (approximate advance widths, good enough for SVG) */
/* -------------------------------------------------------------------------- */

const NARROW_CHARS = "iljtfrI.,:;!'|()[]{}";
const WIDE_CHARS = "mwMW@%&";
const UPPER_CHARS = "ABCDEFGHKNOPQRSTUVXYZÄÖÜ";

function charEm(char: string): number {
  if (char === " ") return 0.3;
  if (NARROW_CHARS.includes(char)) return 0.32;
  if (WIDE_CHARS.includes(char)) return 0.9;
  if (UPPER_CHARS.includes(char)) return 0.68;
  if (char >= "0" && char <= "9") return 0.57;
  return 0.54;
}

/** 1.06 keeps a margin for real font metrics (the table above is an estimate). */
const WIDTH_SAFETY = 1.06;

function measure(text: string, size: number): number {
  let total = 0;
  for (const char of text) total += charEm(char);
  return total * size * WIDTH_SAFETY;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function round(value: number): number {
  return Math.round(value * 10) / 10;
}

function ellipsize(text: string, maxWidth: number, size: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (measure(clean, size) <= maxWidth) return clean;
  let cut = "";
  for (const char of Array.from(clean)) {
    if (measure(`${cut}${char}…`, size) > maxWidth) break;
    cut += char;
  }
  return `${cut.trimEnd()}…`;
}

function hardSplit(word: string, maxWidth: number, size: number): string[] {
  const parts: string[] = [];
  let current = "";
  for (const char of Array.from(word)) {
    if (current && measure(`${current}${char}`, size) > maxWidth) {
      parts.push(current);
      current = char;
    } else {
      current += char;
    }
  }
  if (current) parts.push(current);
  return parts;
}

function wrapText(
  text: string,
  maxWidth: number,
  size: number,
  maxLines: number,
): string[] {
  const raw = text.replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  if (raw.length === 0) return [];

  const words = raw.flatMap((word) =>
    measure(word, size) > maxWidth ? hardSplit(word, maxWidth, size) : [word],
  );

  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (!current || measure(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);

  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    const overflow = `${kept[maxLines - 1]} ${lines.slice(maxLines).join(" ")}`;
    kept[maxLines - 1] = ellipsize(overflow, maxWidth, size);
    return kept;
  }

  return lines;
}

interface FittedText {
  lines: string[];
  size: number;
  lineHeight: number;
}

function fitText(
  text: string,
  maxWidth: number,
  maxHeight: number,
  sizes: number[],
  maxLines: number,
): FittedText {
  let last: FittedText = {
    lines: [],
    size: sizes[sizes.length - 1] ?? 12,
    lineHeight: 16,
  };

  for (const size of sizes) {
    const lineHeight = round(size * 1.3);
    const lines = wrapText(text, maxWidth, size, maxLines);
    last = { lines, size, lineHeight };
    if (lines.length * lineHeight <= maxHeight) return last;
  }

  return last;
}

interface TextBlockOptions {
  x: number;
  top: number;
  text: FittedText;
  fill: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
}

function textBlock(options: TextBlockOptions): string {
  const { x, top, text, fill } = options;
  const anchor = options.anchor ?? "start";
  const weight = options.weight ?? 400;
  const tspans = text.lines
    .map(
      (line, index) =>
        `<tspan x="${round(x)}" y="${round(top + index * text.lineHeight)}">${escapeXml(line)}</tspan>`,
    )
    .join("");
  return `<text font-size="${text.size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${tspans}</text>`;
}

/* -------------------------------------------------------------------------- */
/* Small SVG pieces                                                           */
/* -------------------------------------------------------------------------- */

function arrowMarker(
  id: string,
  color: string,
  size: number,
  direction: "start" | "end",
): string {
  const isEnd = direction === "end";
  const path = isEnd ? "M1 1 L9 5 L1 9 Z" : "M9 1 L1 5 L9 9 Z";
  const refX = isEnd ? 9 : 1;
  return `<marker id="${id}" viewBox="0 0 10 10" refX="${refX}" refY="5" markerWidth="${size}" markerHeight="${size}" markerUnits="userSpaceOnUse" orient="auto"><path d="${path}" fill="${color}"/></marker>`;
}

interface FlowOptions {
  d: string;
  color: string;
  width: number;
  flow: "manifest" | "ciphertext" | "license";
  markerEnd: string;
  markerStart?: string;
  dash?: string;
  label: string;
}

function flowPath(options: FlowOptions): string {
  const attrs = [
    'class="sf-diagram__flow"',
    `data-flow="${options.flow}"`,
    `d="${options.d}"`,
    'pathLength="100"',
    'fill="none"',
    `stroke="${options.color}"`,
    `stroke-width="${options.width}"`,
    'stroke-linecap="round"',
    'stroke-linejoin="round"',
    options.dash ? `stroke-dasharray="${options.dash}"` : "",
    options.markerStart ? `marker-start="url(#${options.markerStart})"` : "",
    `marker-end="url(#${options.markerEnd})"`,
  ].filter(Boolean);

  return `<path ${attrs.join(" ")}><title>${escapeXml(options.label)}</title></path>`;
}

interface LegendEntry {
  label: string;
  kind: "manifest" | "ciphertext" | "license";
}

function renderLegend(entries: LegendEntry[]): string {
  const sample = 30;
  const labelGap = 10;
  const configs = [
    { size: 12, itemGap: 44 },
    { size: 11.5, itemGap: 36 },
    { size: 11, itemGap: 26 },
  ];

  let chosen = configs[configs.length - 1];
  let widths: number[] = [];
  let total = 0;

  for (const config of configs) {
    widths = entries.map(
      (entry) => sample + labelGap + measure(entry.label, config.size),
    );
    total =
      widths.reduce((sum, width) => sum + width, 0) +
      config.itemGap * Math.max(entries.length - 1, 0);
    chosen = config;
    if (total <= 944) break;
  }

  const y = 356;
  const lines: string[] = ['  <g class="sf-diagram__legend">'];
  let x = (VIEW_WIDTH - total) / 2;

  entries.forEach((entry, index) => {
    const x1 = round(x);
    const x2 = round(x + sample);
    const textX = round(x + sample + labelGap);
    const width = widths[index] ?? sample + labelGap;

    let sampleLine: string;
    if (entry.kind === "manifest") {
      sampleLine = `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="var(--color-accent)" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="4 4" marker-end="url(#sfd-arrow-accent)"/>`;
    } else if (entry.kind === "ciphertext") {
      sampleLine = `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="var(--color-info)" stroke-width="3" stroke-linecap="round" marker-end="url(#sfd-arrow-info)"/>`;
    } else {
      sampleLine = `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="var(--color-warn)" stroke-width="1.8" stroke-linecap="round" marker-start="url(#sfd-arrow-warn-start)" marker-end="url(#sfd-arrow-warn)"/>`;
    }

    lines.push(
      `    ${sampleLine}`,
      `    <text x="${textX}" y="${y + 4.5}" font-size="${chosen.size}" fill="var(--color-muted)">${escapeXml(entry.label)}</text>`,
    );

    x += width + chosen.itemGap;
  });

  lines.push("  </g>");
  return lines.join("\n");
}

/* -------------------------------------------------------------------------- */
/* Main                                                                       */
/* -------------------------------------------------------------------------- */

export function diagram(labels: DiagramLabels): string {
  const out: string[] = [];

  /* ---- Card text ------------------------------------------------------- */

  const sideTextWidth = 168; // 208px card, 20px padding each side

  const providerTitle = fitText(labels.providerTitle, sideTextWidth, 40, [15, 14, 13], 2);
  const providerBodyTop =
    92 + (providerTitle.lines.length - 1) * providerTitle.lineHeight + 22;
  const providerBody = fitText(
    labels.providerBody,
    sideTextWidth,
    236 - providerBodyTop,
    [12, 11.5, 11],
    7,
  );

  const clientTitle = fitText(labels.clientTitle, sideTextWidth, 40, [15, 14, 13], 2);
  const clientBodyTop =
    92 + (clientTitle.lines.length - 1) * clientTitle.lineHeight + 22;
  const clientBody = fitText(
    labels.clientBody,
    sideTextWidth,
    204 - clientBodyTop,
    [12, 11.5, 11],
    6,
  );
  const clientNote = fitText(labels.clientNote, 140, 42, [11, 10.5], 3);

  const gatewayTitle = fitText(labels.gatewayTitle, 352, 24, [16, 15, 14], 1);
  const gatewayBody = fitText(labels.gatewayBody, 352, 34, [12, 11.5, 11], 2);

  /* ---- Document -------------------------------------------------------- */

  const accessibleTitle = [labels.providerTitle, labels.gatewayTitle, labels.clientTitle]
    .filter((part) => part.trim().length > 0)
    .join(" → ");

  out.push(
    `<svg class="sf-diagram" viewBox="0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}" role="img" aria-labelledby="sf-diagram-title sf-diagram-desc" xmlns="http://www.w3.org/2000/svg">`,
    `  <title id="sf-diagram-title">${escapeXml(accessibleTitle)}</title>`,
    `  <desc id="sf-diagram-desc">${escapeXml(labels.caption)}</desc>`,
    "  <defs>",
    `    ${arrowMarker("sfd-arrow-accent", "var(--color-accent)", 7, "end")}`,
    `    ${arrowMarker("sfd-arrow-info", "var(--color-info)", 8, "end")}`,
    `    ${arrowMarker("sfd-arrow-warn", "var(--color-warn)", 7, "end")}`,
    `    ${arrowMarker("sfd-arrow-warn-start", "var(--color-warn)", 7, "start")}`,
    "  </defs>",
    '  <g font-family="var(--font-sans)">',
  );

  /* ---- Flows (provider <-> gateway <-> client) ------------------------- */

  out.push(
    "    <g>",
    `      ${flowPath({
      d: "M236 112 H292",
      color: "var(--color-accent)",
      width: 1.8,
      flow: "manifest",
      markerEnd: "sfd-arrow-accent",
      dash: "10 7",
      label: labels.legendManifest,
    })}`,
    `      ${flowPath({
      d: "M704 112 H764",
      color: "var(--color-info)",
      width: 3,
      flow: "ciphertext",
      markerEnd: "sfd-arrow-info",
      label: labels.legendCiphertext,
    })}`,
    `      ${flowPath({
      d: "M238 230 H294",
      color: "var(--color-warn)",
      width: 1.8,
      flow: "license",
      markerEnd: "sfd-arrow-warn",
      label: labels.legendLicense,
    })}`,
    `      ${flowPath({
      d: "M294 244 H238",
      color: "var(--color-warn)",
      width: 1.8,
      flow: "license",
      markerEnd: "sfd-arrow-warn",
      label: labels.legendLicense,
    })}`,
    `      ${flowPath({
      d: "M762 230 H706",
      color: "var(--color-warn)",
      width: 1.8,
      flow: "license",
      markerEnd: "sfd-arrow-warn",
      label: labels.legendLicense,
    })}`,
    `      ${flowPath({
      d: "M706 244 H762",
      color: "var(--color-warn)",
      width: 1.8,
      flow: "license",
      markerEnd: "sfd-arrow-warn",
      label: labels.legendLicense,
    })}`,
    "    </g>",
  );

  /* ---- Provider card --------------------------------------------------- */

  out.push(
    '    <g class="sf-diagram__node" data-node="provider">',
    '      <rect x="24" y="60" width="208" height="240" rx="14" fill="var(--color-surface)" stroke="var(--color-border)" stroke-width="1.5"/>',
    `      ${textBlock({ x: 44, top: 92, text: providerTitle, fill: "var(--color-text)", weight: 600 })}`,
    `      ${textBlock({ x: 44, top: providerBodyTop, text: providerBody, fill: "var(--color-muted)" })}`,
    '      <g aria-hidden="true" fill="none" stroke="var(--color-muted)" stroke-width="1.5" opacity="0.6">',
    '        <rect x="108" y="246" width="40" height="11" rx="3"/>',
    '        <rect x="108" y="261" width="40" height="11" rx="3"/>',
    '        <rect x="108" y="276" width="40" height="11" rx="3"/>',
    '        <circle cx="115" cy="251.5" r="1.7" fill="var(--color-muted)" stroke="none"/>',
    '        <circle cx="115" cy="266.5" r="1.7" fill="var(--color-muted)" stroke="none"/>',
    '        <circle cx="115" cy="281.5" r="1.7" fill="var(--color-muted)" stroke="none"/>',
    "      </g>",
    "    </g>",
  );

  /* ---- Gateway card with the three lanes ------------------------------- */

  const laneTops = [132, 183, 234];
  const laneColors = [
    "var(--color-accent)",
    "var(--color-info)",
    "var(--color-warn)",
  ];

  out.push(
    '    <g class="sf-diagram__node" data-node="gateway">',
    '      <rect x="300" y="60" width="400" height="240" rx="14" fill="var(--color-surface)" stroke="var(--color-border)" stroke-width="1.5"/>',
    `      ${textBlock({ x: 324, top: 92, text: gatewayTitle, fill: "var(--color-text)", weight: 600 })}`,
    `      ${textBlock({ x: 324, top: 110, text: gatewayBody, fill: "var(--color-muted)" })}`,
  );

  laneTops.forEach((top, index) => {
    const lane = labels.lanes[index] ?? { title: "", body: "" };
    const color = laneColors[index] ?? "var(--color-muted)";
    const laneTitle = ellipsize(lane.title, 316, 12.5);
    const laneBody = fitText(lane.body, 316, 27, [11.5, 11], 2);

    out.push(
      `      <g class="sf-diagram__lane" data-lane="${index + 1}">`,
      `        <rect x="320" y="${top}" width="360" height="48" rx="10" fill="var(--color-surface-2)" stroke="var(--color-border)"/>`,
      `        <circle cx="336" cy="${top + 12}" r="3.5" fill="${color}"/>`,
      `        <text x="348" y="${top + 15.5}" font-size="12.5" font-weight="600" fill="var(--color-text)">${escapeXml(laneTitle)}</text>`,
    );
    if (laneBody.lines.length > 0) {
      out.push(
        `        ${textBlock({ x: 348, top: top + 29.5, text: laneBody, fill: "var(--color-muted)" })}`,
      );
    }
    out.push("      </g>");
  });

  out.push("    </g>");

  /* ---- Client card ------------------------------------------------------ */

  out.push(
    '    <g class="sf-diagram__node" data-node="client">',
    '      <rect x="768" y="60" width="208" height="240" rx="14" fill="var(--color-surface)" stroke="var(--color-border)" stroke-width="1.5"/>',
    `      ${textBlock({ x: 788, top: 92, text: clientTitle, fill: "var(--color-text)", weight: 600 })}`,
    `      ${textBlock({ x: 788, top: clientBodyTop, text: clientBody, fill: "var(--color-muted)" })}`,
    '      <rect x="784" y="220" width="176" height="60" rx="10" fill="var(--color-surface-2)" stroke="var(--color-border)"/>',
    '      <g aria-hidden="true" fill="none" stroke="var(--color-ok)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">',
    '        <rect x="792" y="234" width="14" height="11" rx="2.5"/>',
    '        <path d="M795 234 V230.5 A4 4 0 0 1 803 230.5 V234"/>',
    "      </g>",
    `      ${textBlock({ x: 814, top: 232, text: clientNote, fill: "var(--color-text)" })}`,
    "    </g>",
  );

  /* ---- Legend + caption ------------------------------------------------ */

  out.push(
    renderLegend([
      { label: labels.legendManifest, kind: "manifest" },
      { label: labels.legendCiphertext, kind: "ciphertext" },
      { label: labels.legendLicense, kind: "license" },
    ]),
  );

  const caption = fitText(labels.caption, 880, 36, [13, 12.5, 12, 11.5, 11], 2);

  out.push(
    '  <line x1="160" y1="396" x2="840" y2="396" stroke="var(--color-border)" stroke-width="1"/>',
    `  ${textBlock({ x: 500, top: 420, text: caption, fill: "var(--color-muted)", anchor: "middle" })}`,
    "  </g>",
    "</svg>",
  );

  return out.join("\n");
}
