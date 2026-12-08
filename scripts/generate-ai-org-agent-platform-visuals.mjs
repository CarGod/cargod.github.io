import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

import { localeData } from "./lib/ai-org-agent-platform-locales.mjs";

export { localeData };

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ASSET_ROOT = path.join(
  REPO_ROOT,
  "content/blog/2026/12/ai-org-agent-platform/assets"
);

const FONTS = {
  "zh-CN": "PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, sans-serif",
  "zh-TW": "PingFang TC, Noto Sans CJK TC, Microsoft JhengHei, sans-serif",
  en: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif",
  ja: "Hiragino Sans, Yu Gothic, Noto Sans CJK JP, sans-serif",
  ko: "Apple SD Gothic Neo, Noto Sans CJK KR, Malgun Gothic, sans-serif",
  es: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif"
};

export const assets = {
  cover: { output: "cover-ai-org-agent-platform", version: "v1", width: 1410, height: 600 },
  diagram01: { output: "diagram-01-platform-layered-architecture", version: "v1", width: 2160, height: 1728 },
  diagram02: { output: "diagram-02-gateway-security-flow", version: "v1", width: 2160, height: 1230 },
  diagram03: { output: "diagram-03-execution-hub-dual-loop", version: "v1", width: 2160, height: 1425 },
  diagram04: { output: "diagram-04-atomic-skills-org-expansion", version: "v1", width: 2160, height: 1440 }
};

function esc(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderCover(locale, data) {
  const font = FONTS[locale];
  const c = data.cover;
  const titleMarkup = c.lines
    .map(
      (line, idx) =>
        `<text x="84" y="${c.titleY + idx * c.lineHeight}" fill="#FFFFFF" font-size="${c.titleSize}" font-weight="800" letter-spacing="0.2">${esc(line)}</text>`
    )
    .join("\n    ");

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1410" height="600" viewBox="0 0 1410 600" role="img" aria-labelledby="cover-title cover-desc">
  <title id="cover-title">${esc(c.title)}</title>
  <desc id="cover-desc">${esc(c.description)}</desc>
  <defs>
    <linearGradient id="bgNavy" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0A1529"/>
      <stop offset="0.52" stop-color="#112445"/>
      <stop offset="1" stop-color="#173361"/>
    </linearGradient>
    <radialGradient id="glowBlue" cx="0.79" cy="0.50" r="0.44">
      <stop offset="0" stop-color="#38BDF8" stop-opacity="0.26"/>
      <stop offset="0.55" stop-color="#2563EB" stop-opacity="0.12"/>
      <stop offset="1" stop-color="#0A1529" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowCoral" cx="0.87" cy="0.24" r="0.24">
      <stop offset="0" stop-color="#F97316" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#0A1529" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="layerSlab1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#F97316" stop-opacity="0.34"/>
      <stop offset="1" stop-color="#FB923C" stop-opacity="0.12"/>
    </linearGradient>
    <linearGradient id="layerSlab2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#14B8A6" stop-opacity="0.34"/>
      <stop offset="1" stop-color="#2DD4BF" stop-opacity="0.12"/>
    </linearGradient>
    <linearGradient id="layerSlab3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#38BDF8" stop-opacity="0.38"/>
      <stop offset="1" stop-color="#2563EB" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="layerSlab4" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#94A3B8" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#60A5FA" stop-opacity="0.10"/>
    </linearGradient>
    <pattern id="coordGrid" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#93C5FD" stroke-width="0.7" opacity="0.09"/>
    </pattern>
  </defs>

  <rect width="1410" height="600" fill="url(#bgNavy)"/>
  <rect x="690" y="0" width="720" height="600" fill="url(#coordGrid)"/>
  <rect width="1410" height="600" fill="url(#glowBlue)"/>
  <rect width="1410" height="600" fill="url(#glowCoral)"/>

  <!-- Subtle vertical architectural separator -->
  <line x1="742" y1="56" x2="742" y2="544" stroke="#93C5FD" stroke-width="1" opacity="0.16"/>

  <!-- RIGHT SIDE: Four-Layer Decoupled Stack + Dual Evolution Loop Emblem -->
  <g>
    <!-- 1. Left Four-Layer Decoupled Architectural Stack -->
    <g transform="translate(792, 148)">
      <!-- Central vertical bus spine -->
      <line x1="94" y1="16" x2="94" y2="294" stroke="#38BDF8" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="5 5"/>
      <!-- Layer 1: Gateway -->
      <rect x="0" y="10" width="188" height="46" rx="12" fill="url(#layerSlab1)" stroke="#F97316" stroke-opacity="0.72" stroke-width="1.6"/>
      <circle cx="24" cy="33" r="5" fill="#F97316"/>
      <line x1="42" y1="33" x2="112" y2="33" stroke="#FED7AA" stroke-opacity="0.7" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="164" cy="33" r="4" fill="#FED7AA" opacity="0.7"/>
      <!-- Layer 2: Application -->
      <rect x="0" y="84" width="188" height="46" rx="12" fill="url(#layerSlab2)" stroke="#14B8A6" stroke-opacity="0.72" stroke-width="1.6"/>
      <circle cx="24" cy="107" r="5" fill="#14B8A6"/>
      <line x1="42" y1="107" x2="128" y2="107" stroke="#99F6E4" stroke-opacity="0.7" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="164" cy="107" r="4" fill="#99F6E4" opacity="0.7"/>
      <!-- Layer 3: Execution Hub -->
      <rect x="0" y="158" width="188" height="58" rx="12" fill="url(#layerSlab3)" stroke="#38BDF8" stroke-opacity="0.88" stroke-width="2"/>
      <circle cx="24" cy="187" r="5.5" fill="#38BDF8" stroke="#FFFFFF" stroke-width="1.5"/>
      <rect x="44" y="175" width="32" height="24" rx="6" fill="#0F2344" stroke="#38BDF8" stroke-width="1.3"/>
      <rect x="86" y="175" width="32" height="24" rx="6" fill="#2563EB" fill-opacity="0.65" stroke="#E0F2FE" stroke-width="1.3"/>
      <rect x="128" y="175" width="32" height="24" rx="6" fill="#0F2344" stroke="#14B8A6" stroke-width="1.3"/>
      <!-- Layer 4: Foundation Services -->
      <rect x="0" y="244" width="188" height="46" rx="12" fill="url(#layerSlab4)" stroke="#93C5FD" stroke-opacity="0.52" stroke-width="1.5"/>
      <circle cx="24" cy="267" r="4.5" fill="#93C5FD"/>
      <rect x="44" y="257" width="36" height="20" rx="5" fill="#0F2344" stroke="#60A5FA" stroke-opacity="0.5"/>
      <rect x="88" y="257" width="36" height="20" rx="5" fill="#0F2344" stroke="#60A5FA" stroke-opacity="0.5"/>
      <rect x="132" y="257" width="36" height="20" rx="5" fill="#0F2344" stroke="#60A5FA" stroke-opacity="0.5"/>
    </g>

    <!-- 2. Connecting Data Bus from Hub to Dual-Loop Core -->
    <g fill="none" stroke-linecap="round">
      <path d="M980 255 C1026 255, 1028 240, 1072 248" stroke="#14B8A6" stroke-width="2" opacity="0.72"/>
      <path d="M980 335 C1028 335, 1028 300, 1068 300" stroke="#38BDF8" stroke-width="2.8" opacity="0.95"/>
      <path d="M980 415 C1026 415, 1028 360, 1072 352" stroke="#F97316" stroke-width="2" opacity="0.75" stroke-dasharray="6 5"/>
    </g>

    <!-- 3. Focal Dual-Loop Evolution Core (Brain + Skills + Feedback Ring) -->
    <g transform="translate(1204, 300)">
      <!-- Outer precision coordinate ring -->
      <circle cx="0" cy="0" r="144" fill="none" stroke="#93C5FD" stroke-opacity="0.18" stroke-width="1.2"/>
      <line x1="0" y1="-156" x2="0" y2="-136" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.5"/>
      <line x1="0" y1="136" x2="0" y2="156" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.5"/>
      <line x1="-156" y1="0" x2="-136" y2="0" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.5"/>
      <line x1="136" y1="0" x2="156" y2="0" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.5"/>

      <!-- Forward Execution Arc (top-right cyan/teal) -->
      <path d="M -98 -44 A 108 108 0 0 1 98 -44" fill="none" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
      <path d="M 88 -54 L 101 -42 L 85 -36" fill="none" stroke="#38BDF8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Reverse Evolution Arc (bottom coral/amber dashed) -->
      <path d="M 98 44 A 108 108 0 0 1 -98 44" fill="none" stroke="#F97316" stroke-width="2.8" stroke-dasharray="8 6" stroke-linecap="round"/>
      <path d="M -88 54 L -101 42 L -85 36" fill="none" stroke="#F97316" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- Inner hub disc -->
      <circle cx="0" cy="0" r="76" fill="#132B54" stroke="#60A5FA" stroke-opacity="0.62" stroke-width="1.8"/>

      <!-- Modular Atomic Skill Nodes around Central Brain Core -->
      <line x1="0" y1="-40" x2="0" y2="40" stroke="#38BDF8" stroke-opacity="0.5" stroke-width="1.8"/>
      <line x1="-40" y1="0" x2="40" y2="0" stroke="#14B8A6" stroke-opacity="0.5" stroke-width="1.8"/>
      <rect x="-20" y="-20" width="40" height="40" rx="10" fill="#2563EB" fill-opacity="0.45" stroke="#E0F2FE" stroke-width="2.4"/>
      <circle cx="0" cy="0" r="6" fill="#F97316" stroke="#FFFFFF" stroke-width="1.8"/>
      <circle cx="0" cy="-46" r="7" fill="#38BDF8" stroke="#FFFFFF" stroke-width="1.8"/>
      <circle cx="46" cy="0" r="7" fill="#14B8A6" stroke="#FFFFFF" stroke-width="1.8"/>
      <circle cx="0" cy="46" r="7" fill="#F97316" stroke="#FFFFFF" stroke-width="1.8"/>
      <circle cx="-46" cy="0" r="7" fill="#60A5FA" stroke="#FFFFFF" stroke-width="1.8"/>

      <!-- Satellite dots -->
      <circle cx="78" cy="-84" r="4.5" fill="#F97316" opacity="0.9"/>
      <circle cx="-84" cy="78" r="4" fill="#14B8A6" opacity="0.88"/>
    </g>
  </g>

  <!-- LEFT SIDE: Crisp Editorial Typography -->
  <g font-family="${font}" text-rendering="geometricPrecision">
    <rect x="84" y="102" width="38" height="5" rx="2.5" fill="#F97316"/>
    <text x="136" y="111" fill="#93C5FD" font-size="18" font-weight="700" letter-spacing="2.6">${esc(c.brand)}</text>
    ${titleMarkup}
    <text x="84" y="${c.subY}" fill="#94B4D8" font-size="${c.subSize}" font-weight="500">${esc(c.subtitle)}</text>

    <line x1="84" y1="496" x2="660" y2="496" stroke="#93C5FD" stroke-opacity="0.22" stroke-width="1.2"/>
    <circle cx="90" cy="528" r="4" fill="#38BDF8"/>
    <circle cx="106" cy="528" r="4" fill="#14B8A6"/>
    <circle cx="122" cy="528" r="4" fill="#F97316"/>
    <text x="142" y="534" fill="#7D9CC2" font-size="15" font-weight="600" letter-spacing="1.8">${esc(c.meta)}</text>
  </g>
</svg>
`;
}

function renderDiagram01(locale, data) {
  const font = FONTS[locale];
  const d = data.diagram01;
  const isLatin = locale === "en" || locale === "es";

  const pillBox = (x, y, w, h, text, { fill = "#FFFFFF", stroke = "#CBD5E1", textFill = "#1E293B", fontSize = 13.5, dashed = false, badge = null } = {}) => {
    const dashAttr = dashed ? ' stroke-dasharray="4 3"' : "";
    const badgeW = isLatin ? 24 : 28;
    const badgeMarkup = badge
      ? `<rect x="${x + w - badgeW - 5}" y="${y + 5}" width="${badgeW}" height="${h - 10}" rx="${(h - 10) / 2}" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1"/>
         <text x="${x + w - badgeW / 2 - 5}" y="${y + h / 2 + 3.8}" text-anchor="middle" fill="#B45309" font-size="${isLatin ? 9.8 : 10.5}" font-weight="700">${esc(badge)}</text>`
      : "";
    const textX = badge ? x + (w - badgeW - 5) / 2 + 1 : x + w / 2;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="1.3"${dashAttr}/>
    <text x="${textX}" y="${y + h / 2 + 4.5}" text-anchor="middle" fill="${textFill}" font-size="${fontSize}" font-weight="600">${esc(text)}</text>${badgeMarkup}`;
  };

  // Layer 1 cards
  const l1Cards = [
    { x: 194, w: 380, c: d.layer1.cards[0] },
    { x: 590, w: 380, c: d.layer1.cards[1] },
    { x: 986, w: 382, c: d.layer1.cards[2] }
  ]
    .map(({ x, w, c }) => {
      const n = c.pills.length;
      const gap = 8;
      const pw = (w - 32 - gap * (n - 1)) / n;
      const pillsMarkup = c.pills
        .map((p, idx) =>
          pillBox(x + 16 + idx * (pw + gap), 212, pw, 34, p, {
            fill: "#FFF8F5",
            stroke: "#FDBA74",
            textFill: "#7C2D12",
            fontSize: isLatin ? (n === 4 ? 12 : 12.5) : 13.5
          })
        )
        .join("\n    ");
      return `<rect x="${x}" y="176" width="${w}" height="86" rx="14" fill="#FFFFFF" stroke="#FED7AA" stroke-width="1.4"/>
    <text x="${x + 18}" y="200" fill="#9A3412" font-size="${isLatin ? 14.5 : 15.5}" font-weight="800">${esc(c.title)}</text>
    ${pillsMarkup}`;
    })
    .join("\n    ");

  // Layer 2 top 3 cards
  const l2c0 = d.layer2.topCards[0];
  const l2c0Pills = l2c0.pills
    .map((p, idx) =>
      pillBox(210 + idx * 88, 354, 82, 42, p, {
        fill: "#F0FDFA",
        stroke: "#99F6E4",
        textFill: "#0F766E",
        fontSize: isLatin ? 12 : 13.5
      })
    )
    .join("\n    ");

  const l2c1 = d.layer2.topCards[1];
  const l2c1Row1 = l2c1.row1
    .map((item, idx) =>
      pillBox(606 + idx * 118, 342, 110, 28, item.text, {
        fill: item.p2 ? "#FFFBEB" : "#F0FDFA",
        stroke: item.p2 ? "#F59E0B" : "#99F6E4",
        textFill: item.p2 ? "#92400E" : "#0F766E",
        fontSize: isLatin ? (item.p2 ? 10.5 : 11.5) : 12.5,
        dashed: item.p2,
        badge: item.p2 ? d.p2Badge : null
      })
    )
    .join("\n    ");
  const l2c1Row2 = pillBox(606, 378, 346, 28, l2c1.row2.text, {
    fill: "#FFFBEB",
    stroke: "#F59E0B",
    textFill: "#92400E",
    fontSize: isLatin ? 11.5 : 12.5,
    dashed: true,
    badge: d.p2Badge
  });

  const l2c2 = d.layer2.topCards[2];
  const l2c2Pills = l2c2.pills
    .map((item, idx) =>
      pillBox(1002 + idx * 118, 354, 110, 42, item.text, {
        fill: item.p2 ? "#FFFBEB" : "#F0FDFA",
        stroke: item.p2 ? "#F59E0B" : "#99F6E4",
        textFill: item.p2 ? "#92400E" : "#0F766E",
        fontSize: isLatin ? (item.p2 ? 10.5 : 11.5) : 13,
        dashed: item.p2,
        badge: item.p2 ? d.p2Badge : null
      })
    )
    .join("\n    ");

  // Layer 2 bottom prompt bar
  const promptGroupsMarkup = d.layer2.promptGroups
    .map((g, gIdx) => {
      const gx = 312 + gIdx * 350;
      const p1 = pillBox(gx, 456, 152, 30, g.pills[0], {
        fill: "#F0FDFA",
        stroke: "#99F6E4",
        textFill: "#0F766E",
        fontSize: isLatin ? 12 : 13
      });
      const p2 = pillBox(gx + 162, 456, 152, 30, g.pills[1], {
        fill: "#F0FDFA",
        stroke: "#99F6E4",
        textFill: "#0F766E",
        fontSize: isLatin ? 12 : 13
      });
      const div = gIdx > 0 ? `<line x1="${gx - 18}" y1="436" x2="${gx - 18}" y2="488" stroke="#E2E8F0" stroke-width="1.2"/>` : "";
      return `${div}
    <text x="${gx}" y="447" fill="#64748B" font-size="12" font-weight="600">${esc(g.heading)}</text>
    ${p1}
    ${p2}`;
    })
    .join("\n    ");

  // Layer 3 forward cards
  const l3Forward = d.layer3.forward
    .map((fc, idx) => {
      const fx = 194 + idx * 396;
      const fw = 374;
      const n = fc.pills.length;
      const gap = 8;
      const pw = (fw - 32 - gap * (n - 1)) / n;
      const pillsMarkup = fc.pills
        .map((p, pIdx) =>
          pillBox(fx + 16 + pIdx * (pw + gap), 592, pw, 36, p, {
            fill: "#F8FBFF",
            stroke: "#BFDBFE",
            textFill: "#1E3A8A",
            fontSize: isLatin ? (n === 4 ? 12 : 12.5) : 13.5
          })
        )
        .join("\n    ");
      const arrow =
        idx < 2
          ? `<line x1="${fx + fw + 3}" y1="628" x2="${fx + fw + 19}" y2="628" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round"/>
             <path d="M${fx + fw + 13} 622 L${fx + fw + 20} 628 L${fx + fw + 13} 634" fill="none" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
          : "";
      return `<rect x="${fx}" y="550" width="${fw}" height="150" rx="14" fill="#FFFFFF" stroke="#93C5FD" stroke-width="1.6"/>
    <text x="${fx + 18}" y="576" fill="#1D4ED8" font-size="${isLatin ? 14 : 15}" font-weight="800">${esc(fc.title)}</text>
    ${pillsMarkup}
    <rect x="${fx + 16}" y="644" width="${fw - 32}" height="40" rx="10" fill="#1D4ED8"/>
    <text x="${fx + fw / 2}" y="669" text-anchor="middle" fill="#FFFFFF" font-size="${isLatin ? 13 : 14}" font-weight="700">${esc(fc.bar)}</text>
    ${arrow}`;
    })
    .join("\n    ");

  // Layer 3 reverse cards
  const l3Reverse = d.layer3.reverse
    .map((rc, idx) => {
      const rx = 194 + idx * 594;
      const rw = 576;
      const pw = (rw - 32 - 24) / 4;
      const pillsMarkup = rc.pills
        .map((p, pIdx) =>
          pillBox(rx + 16 + pIdx * (pw + 8), 754, pw, 32, p, {
            fill: "#FFFFFF",
            stroke: "#FCD34D",
            textFill: "#92400E",
            fontSize: isLatin ? 12 : 13
          })
        )
        .join("\n    ");
      return `<rect x="${rx}" y="716" width="${rw}" height="84" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="6 4"/>
    <text x="${rx + 18}" y="741" fill="#B45309" font-size="${isLatin ? 14 : 15}" font-weight="800">${esc(rc.title)}</text>
    <rect x="${rx + rw - 54}" y="724" width="38" height="22" rx="11" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1"/>
    <text x="${rx + rw - 35}" y="739" text-anchor="middle" fill="#B45309" font-size="11" font-weight="700">${esc(d.p2Badge)}</text>
    ${pillsMarkup}`;
    })
    .join("\n    ");

  // Layer 4 top strip
  const l4Top = d.layer4.topStrip
    .map((item, idx) =>
      pillBox(194 + idx * 238, 846, 222, 38, item.text, {
        fill: item.p2 ? "#FFFBEB" : "#FFFFFF",
        stroke: item.p2 ? "#F59E0B" : "#CBD5E1",
        textFill: item.p2 ? "#92400E" : "#1E293B",
        fontSize: isLatin ? 13 : 14,
        dashed: item.p2,
        badge: item.p2 ? d.p2Badge : null
      })
    )
    .join("\n    ");

  // Layer 4 3 libs
  const l4Libs = d.layer4.libs
    .map((lib, idx) => {
      const lx = 194 + idx * 396;
      return `<rect x="${lx}" y="896" width="380" height="84" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.4"/>
    <text x="${lx + 18}" y="922" fill="#0F1E36" font-size="${isLatin ? 14.5 : 15.5}" font-weight="800">${esc(lib.title)}</text>
    <text x="${lx + 18}" y="947" fill="#475569" font-size="${isLatin ? 12.5 : 13.5}">${esc(lib.line1)}</text>
    <text x="${lx + 18}" y="968" fill="#64748B" font-size="${isLatin ? 12.5 : 13.5}">${esc(lib.line2)}</text>`;
    })
    .join("\n    ");

  const storagePills = d.layer4.storagePills
    .map((p, idx) =>
      pillBox(304 + idx * 150, 997, 140, 30, p, {
        fill: "#F8FAFC",
        stroke: "#CBD5E1",
        textFill: "#334155",
        fontSize: isLatin ? 12 : 13
      })
    )
    .join("\n    ");

  const secPills = d.layer4.secPills
    .map((p, idx) =>
      pillBox(896 + idx * 116, 997, 108, 30, p, {
        fill: "#F8FAFC",
        stroke: "#CBD5E1",
        textFill: "#334155",
        fontSize: isLatin ? 11.5 : 13
      })
    )
    .join("\n    ");

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1440" height="1152" viewBox="0 0 1440 1152">
  <title>${esc(d.titleMeta)}</title>
  <defs>
    <linearGradient id="canvasBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F9FBFF"/>
      <stop offset="1" stop-color="#EEF4FC"/>
    </linearGradient>
    <pattern id="dotMatrix" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="1.1" fill="#0F1E36" opacity="0.055"/>
    </pattern>
  </defs>

  <rect width="1440" height="1152" fill="url(#canvasBg)"/>
  <rect width="1440" height="1152" fill="url(#dotMatrix)"/>

  <g font-family="${font}" text-rendering="geometricPrecision">
    <!-- Editorial Header -->
    <rect x="56" y="42" width="44" height="5" rx="2.5" fill="#2563EB"/>
    <rect x="108" y="42" width="16" height="5" rx="2.5" fill="#F97316"/>
    <text x="1384" y="51" text-anchor="end" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="1.8">${esc(d.indexTag)}</text>
    <text x="56" y="96" fill="#0F1E36" font-size="${isLatin ? 33 : 36}" font-weight="800">${esc(d.title)}</text>
    <text x="56" y="130" fill="#475569" font-size="${isLatin ? 16 : 17.5}">${esc(d.subtitle)}</text>

    <!-- Phase 1 / Phase 2 Legend Pills -->
    <rect x="976" y="102" width="176" height="32" rx="16" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.3"/>
    <circle cx="998" cy="118" r="5" fill="#2563EB"/>
    <text x="1012" y="123" fill="#1E3A8A" font-size="13" font-weight="700">${esc(d.phase1Legend)}</text>

    <rect x="1166" y="102" width="218" height="32" rx="16" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="4 3"/>
    <circle cx="1188" cy="118" r="5" fill="#D97706"/>
    <text x="1202" y="123" fill="#92400E" font-size="13" font-weight="700">${esc(d.phase2Legend)}</text>

    <!-- LAYER 01: GATEWAY -->
    <rect x="56" y="160" width="1328" height="118" rx="18" fill="#FFF7F2" stroke="#FDBA74" stroke-width="1.6"/>
    <path d="M57 178 Q57 161 74 161 H176 V277 H74 Q57 277 57 260 Z" fill="#FFEDD5"/>
    <line x1="176" y1="161" x2="176" y2="277" stroke="#FDBA74" stroke-width="1.2"/>
    <text x="116" y="196" text-anchor="middle" fill="#C2410C" font-family="Inter, Arial, sans-serif" font-size="12" font-weight="700" letter-spacing="1">${esc(d.layer1.num)}</text>
    <text x="116" y="226" text-anchor="middle" fill="#0F1E36" font-size="${locale === "ja" ? 18 : isLatin ? 20 : 22}" font-weight="800">${esc(d.layer1.name)}</text>
    <text x="116" y="250" text-anchor="middle" fill="#7C2D12" font-size="${isLatin ? 10.8 : 12.5}">${esc(d.layer1.sub)}</text>
    ${l1Cards}

    <!-- Connector 1->2 -->
    <line x1="778" y1="279" x2="778" y2="297" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M772 291 L778 298 L784 291" fill="none" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- LAYER 02: APPLICATION LAYER -->
    <rect x="56" y="302" width="1328" height="210" rx="18" fill="#F0FDFA" stroke="#5EEAD4" stroke-width="1.6"/>
    <path d="M57 320 Q57 303 74 303 H176 V511 H74 Q57 511 57 494 Z" fill="#CCFBF1"/>
    <line x1="176" y1="303" x2="176" y2="511" stroke="#5EEAD4" stroke-width="1.2"/>
    <text x="116" y="376" text-anchor="middle" fill="#0F766E" font-family="Inter, Arial, sans-serif" font-size="12" font-weight="700" letter-spacing="1">${esc(d.layer2.num)}</text>
    <text x="116" y="406" text-anchor="middle" fill="#0F1E36" font-size="${isLatin ? 20 : 22}" font-weight="800">${esc(d.layer2.name)}</text>
    <text x="116" y="430" text-anchor="middle" fill="#115E59" font-size="${isLatin ? 11 : 12.5}">${esc(d.layer2.sub)}</text>

    <rect x="194" y="316" width="380" height="100" rx="14" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.4"/>
    <text x="212" y="340" fill="#0F766E" font-size="${isLatin ? 14.5 : 15.5}" font-weight="800">${esc(l2c0.title)}</text>
    ${l2c0Pills}

    <rect x="590" y="316" width="380" height="100" rx="14" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.4"/>
    <text x="608" y="336" fill="#0F766E" font-size="${isLatin ? 14.5 : 15.5}" font-weight="800">${esc(l2c1.title)}</text>
    ${l2c1Row1}
    ${l2c1Row2}

    <rect x="986" y="316" width="382" height="100" rx="14" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.4"/>
    <text x="1004" y="340" fill="#0F766E" font-size="${isLatin ? 14.5 : 15.5}" font-weight="800">${esc(l2c2.title)}</text>
    ${l2c2Pills}

    <rect x="194" y="426" width="1174" height="72" rx="14" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.4"/>
    <text x="214" y="468" fill="#0F766E" font-size="${isLatin ? 15 : 16}" font-weight="800">${esc(d.layer2.promptLabel)}</text>
    ${promptGroupsMarkup}

    <!-- Connector 2->3 -->
    <line x1="778" y1="513" x2="778" y2="531" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M772 525 L778 532 L784 525" fill="none" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- LAYER 03: EXECUTION HUB -->
    <rect x="56" y="536" width="1328" height="278" rx="18" fill="#EFF6FF" stroke="#60A5FA" stroke-width="1.8"/>
    <path d="M57 554 Q57 537 74 537 H176 V813 H74 Q57 813 57 796 Z" fill="#DBEAFE"/>
    <line x1="176" y1="537" x2="176" y2="813" stroke="#60A5FA" stroke-width="1.2"/>
    <text x="116" y="644" text-anchor="middle" fill="#1D4ED8" font-family="Inter, Arial, sans-serif" font-size="12" font-weight="700" letter-spacing="1">${esc(d.layer3.num)}</text>
    <text x="116" y="674" text-anchor="middle" fill="#0F1E36" font-size="${isLatin ? 20 : 22}" font-weight="800">${esc(d.layer3.name)}</text>
    <text x="116" y="698" text-anchor="middle" fill="#1E40AF" font-size="${isLatin ? 10.5 : 12.5}">${esc(d.layer3.sub)}</text>
    ${l3Forward}
    ${l3Reverse}

    <!-- Connector 3->4 -->
    <line x1="778" y1="815" x2="778" y2="831" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M772 825 L778 832 L784 825" fill="none" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- LAYER 04: FOUNDATION SERVICES -->
    <rect x="56" y="834" width="1328" height="214" rx="18" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.6"/>
    <path d="M57 852 Q57 835 74 835 H176 V1047 H74 Q57 1047 57 1030 Z" fill="#E2E8F0"/>
    <line x1="176" y1="835" x2="176" y2="1047" stroke="#CBD5E1" stroke-width="1.2"/>
    <text x="116" y="912" text-anchor="middle" fill="#475569" font-family="Inter, Arial, sans-serif" font-size="12" font-weight="700" letter-spacing="1">${esc(d.layer4.num)}</text>
    <text x="116" y="942" text-anchor="middle" fill="#0F1E36" font-size="${isLatin ? 16.5 : locale === "ja" ? 18.5 : 22}" font-weight="800">${esc(d.layer4.name)}</text>
    <text x="116" y="966" text-anchor="middle" fill="#475569" font-size="${isLatin ? 10.8 : 12.5}">${esc(d.layer4.sub)}</text>
    ${l4Top}
    ${l4Libs}

    <rect x="194" y="990" width="568" height="44" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.3"/>
    <text x="212" y="1017" fill="#0F1E36" font-size="${isLatin ? 13.5 : 14.5}" font-weight="800">${esc(d.layer4.storageLabel)}</text>
    ${storagePills}

    <rect x="778" y="990" width="590" height="44" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.3"/>
    <text x="796" y="1017" fill="#0F1E36" font-size="${isLatin ? 13.5 : 14.5}" font-weight="800">${esc(d.layer4.secLabel)}</text>
    ${secPills}

    <!-- Editorial Takeaway Bar -->
    <rect x="56" y="1068" width="1328" height="58" rx="16" fill="#0F1E36"/>
    <rect x="74" y="1084" width="5" height="26" rx="2.5" fill="#F97316"/>
    <text x="96" y="1103" fill="#FFFFFF" font-size="${isLatin ? 16 : 17.5}" font-weight="600">${esc(d.footer)}</text>
  </g>
</svg>
`;
}

function renderDiagram02(locale, data) {
  const font = FONTS[locale];
  const d = data.diagram02;
  const isLatin = locale === "en" || locale === "es";

  const accents = ["#C2410C", "#EA580C", "#D97706", "#2563EB", "#D97706", "#0D9488"];
  const topHeaderFills = ["#FFF4ED", "#FFF4ED", "#FFFBEB", "#EFF6FF", "#FFFBEB", "#ECFDF5"];
  const topStrokes = ["#FDBA74", "#FDBA74", "#FCD34D", "#60A5FA", "#FCD34D", "#6EE7B7"];
  const fbStrokes = ["#FCA5A5", "#FCD34D", "#FCA5A5", "#93C5FD", "#FCA5A5", "#6EE7B7"];
  const fbTitleFills = ["#B91C1C", "#B45309", "#B91C1C", "#1D4ED8", "#B91C1C", "#0F766E"];
  const edgeColors = ["#DC2626", "#D97706", "#DC2626", "#2563EB", "#DC2626", "#0D9488"];
  const edgeBgs = ["#FEE2E2", "#FEF3C7", "#FEE2E2", "#DBEAFE", "#FEE2E2", "#D1FAE5"];

  const cardW = 194;
  const gap = 24;
  const startX = 78;

  const cardsMarkup = d.steps
    .map((s, idx) => {
      const x = startX + idx * (cardW + gap);
      const cx = x + cardW / 2;
      const bulletsMarkup = s.bullets
        .map(
          (b, bIdx) =>
            `<circle cx="${x + 18}" cy="${306 + bIdx * 36}" r="3.5" fill="${accents[idx]}"/>
             <text x="${x + 29}" y="${311 + bIdx * 36}" fill="#334155" font-size="${isLatin ? 12.5 : 14}">${esc(b)}</text>`
        )
        .join("\n    ");
      const hArrow =
        idx < 5
          ? `<line x1="${x + cardW + 4}" y1="326" x2="${x + cardW + gap - 5}" y2="326" stroke="#475569" stroke-width="2.2" stroke-linecap="round"/>
             <path d="M${x + cardW + gap - 10} 320 L${x + cardW + gap - 3} 326 L${x + cardW + gap - 10} 332" fill="none" stroke="#475569" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
          : "";
      return `
    <!-- Top Step ${idx + 1} -->
    <rect x="${x}" y="220" width="${cardW}" height="214" rx="16" fill="#FFFFFF" stroke="${topStrokes[idx]}" stroke-width="${idx === 3 ? 2 : 1.5}"/>
    <path d="M${x + 1} 236 Q${x + 1} 221 ${x + 16} 221 H${x + cardW - 16} Q${x + cardW - 1} 221 ${x + cardW - 1} 236 V276 H${x + 1} Z" fill="${topHeaderFills[idx]}"/>
    <line x1="${x + 1}" y1="276" x2="${x + cardW - 1}" y2="276" stroke="${topStrokes[idx]}" stroke-opacity="0.55" stroke-width="1"/>
    <rect x="${x + 14}" y="236" width="32" height="24" rx="8" fill="${accents[idx]}"/>
    <text x="${x + 30}" y="253" text-anchor="middle" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="12.5" font-weight="800">${esc(s.num)}</text>
    <text x="${x + 54}" y="254" fill="#0F1E36" font-size="${isLatin ? 14 : 15.5}" font-weight="800">${esc(s.title)}</text>
    ${bulletsMarkup}
    ${hArrow}

    <!-- Vertical Drop Arrow & Pill -->
    <line x1="${cx}" y1="436" x2="${cx}" y2="514" stroke="${edgeColors[idx]}" stroke-width="2" stroke-dasharray="5 4"/>
    <path d="M${cx - 6} 507 L${cx} 516 L${cx + 6} 507" fill="none" stroke="${edgeColors[idx]}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="${cx - 42}" y="460" width="84" height="24" rx="12" fill="${edgeBgs[idx]}"/>
    <text x="${cx}" y="476" text-anchor="middle" fill="${edgeColors[idx]}" font-size="12" font-weight="700">${esc(s.edge)}</text>

    <!-- Bottom Guardrail Card ${idx + 1} -->
    <rect x="${x}" y="520" width="${cardW}" height="150" rx="16" fill="#FFFFFF" stroke="${fbStrokes[idx]}" stroke-width="1.5"/>
    <text x="${cx}" y="556" text-anchor="middle" fill="${fbTitleFills[idx]}" font-size="${isLatin ? 14 : 15.5}" font-weight="800">${esc(s.fbTitle)}</text>
    <line x1="${x + 22}" y1="574" x2="${x + cardW - 22}" y2="574" stroke="${fbStrokes[idx]}" stroke-opacity="0.65" stroke-width="1.2"/>
    <text x="${cx}" y="606" text-anchor="middle" fill="#334155" font-size="${isLatin ? 12.5 : 13.5}">${esc(s.fb1)}</text>
    <text x="${cx}" y="636" text-anchor="middle" fill="#475569" font-size="${isLatin ? 12.5 : 13.5}">${esc(s.fb2)}</text>`;
    })
    .join("\n");

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1440" height="820" viewBox="0 0 1440 820">
  <title>${esc(d.titleMeta)}</title>
  <defs>
    <linearGradient id="canvasBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F9FBFF"/>
      <stop offset="1" stop-color="#EEF4FC"/>
    </linearGradient>
    <pattern id="dotMatrix" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="1.1" fill="#0F1E36" opacity="0.055"/>
    </pattern>
  </defs>

  <rect width="1440" height="820" fill="url(#canvasBg)"/>
  <rect width="1440" height="820" fill="url(#dotMatrix)"/>

  <g font-family="${font}" text-rendering="geometricPrecision">
    <rect x="56" y="42" width="44" height="5" rx="2.5" fill="#2563EB"/>
    <rect x="108" y="42" width="16" height="5" rx="2.5" fill="#F97316"/>
    <text x="1384" y="51" text-anchor="end" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="1.8">${esc(d.indexTag)}</text>
    <text x="56" y="96" fill="#0F1E36" font-size="${isLatin ? 33 : 36}" font-weight="800">${esc(d.title)}</text>
    <text x="56" y="130" fill="#475569" font-size="${isLatin ? 16 : 17.5}">${esc(d.subtitle)}</text>

    <!-- Upper Main Lane Box -->
    <rect x="56" y="168" width="1328" height="292" rx="20" fill="#FFFFFF" fill-opacity="0.88" stroke="#CBD5E1" stroke-width="1.5"/>
    <text x="80" y="198" fill="#1D4ED8" font-size="13" font-weight="700" letter-spacing="1">${esc(d.happyPathLabel)}</text>

    <!-- Lower Guardrail Lane Box -->
    <rect x="56" y="492" width="1328" height="224" rx="20" fill="#FFF7F5" fill-opacity="0.72" stroke="#FDBA74" stroke-width="1.5" stroke-dasharray="6 5"/>
    <text x="80" y="700" fill="#C2410C" font-size="13" font-weight="700" letter-spacing="1">${esc(d.fallbackLabel)}</text>

    ${cardsMarkup}

    <!-- Editorial Takeaway Bar -->
    <rect x="56" y="736" width="1328" height="58" rx="16" fill="#0F1E36"/>
    <rect x="74" y="752" width="5" height="26" rx="2.5" fill="#F97316"/>
    <text x="96" y="771" fill="#FFFFFF" font-size="${isLatin ? 16 : 17.5}" font-weight="600">${esc(d.footer)}</text>
  </g>
</svg>
`;
}

function renderDiagram03(locale, data) {
  const font = FONTS[locale];
  const d = data.diagram03;
  const isLatin = locale === "en" || locale === "es";

  const fwSpecs = [
    { x: 78, w: 292, highlight: false, teal: false },
    { x: 400, w: 334, highlight: true, teal: false },
    { x: 764, w: 306, highlight: false, teal: false },
    { x: 1100, w: 262, highlight: false, teal: true }
  ];

  const forwardMarkup = d.forwardCards
    .map((fc, idx) => {
      const { x, w, highlight, teal } = fwSpecs[idx];
      const border = teal ? "#14B8A6" : highlight ? "#2563EB" : "#93C5FD";
      const badgeBg = teal ? "#0F766E" : "#1D4ED8";
      const barBg = teal ? "#0F766E" : "#1D4ED8";
      let body = "";
      if (fc.grid) {
        const bw = (w - 44) / 2;
        body = fc.grid
          .map((item, gIdx) => {
            const col = gIdx % 2;
            const row = Math.floor(gIdx / 2);
            const bx = x + 16 + col * (bw + 12);
            const by = 304 + row * 44;
            const isMcp = highlight && gIdx === 3;
            return `<rect x="${bx}" y="${by}" width="${bw}" height="34" rx="9" fill="${isMcp ? "#FFFBEB" : "#F8FBFF"}" stroke="${isMcp ? "#F59E0B" : "#BFDBFE"}" stroke-width="1.3"/>
            <text x="${bx + bw / 2}" y="${by + 22}" text-anchor="middle" fill="${isMcp ? "#B45309" : "#1E3A8A"}" font-size="${isLatin ? 12 : 13.5}" font-weight="${isMcp ? 700 : 600}">${esc(item)}</text>`;
          })
          .join("\n    ");
      } else {
        body = fc.list
          .map(
            (item, lIdx) => `<rect x="${x + 16}" y="${304 + lIdx * 44}" width="${w - 32}" height="34" rx="9" fill="#F0FDFA" stroke="#99F6E4" stroke-width="1.3"/>
            <text x="${x + w / 2}" y="${326 + lIdx * 44}" text-anchor="middle" fill="#0F766E" font-size="${isLatin ? 12 : 13.5}" font-weight="600">${esc(item)}</text>`
          )
          .join("\n    ");
      }
      const arrow =
        idx < 3
          ? `<line x1="${x + w + 5}" y1="336" x2="${x + w + 24}" y2="336" stroke="${idx === 2 ? "#0D9488" : "#2563EB"}" stroke-width="2.4" stroke-linecap="round"/>
             <path d="M${x + w + 17} 329 L${x + w + 25} 336 L${x + w + 17} 343" fill="none" stroke="${idx === 2 ? "#0D9488" : "#2563EB"}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`
          : "";
      return `
    <rect x="${x}" y="226" width="${w}" height="222" rx="16" fill="#FFFFFF" stroke="${border}" stroke-width="${highlight ? 2.4 : 1.6}"/>
    <rect x="${x + 16}" y="242" width="34" height="24" rx="8" fill="${badgeBg}"/>
    <text x="${x + 33}" y="259" text-anchor="middle" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="12.5" font-weight="800">${esc(fc.num)}</text>
    <text x="${x + 58}" y="260" fill="#0F1E36" font-size="${isLatin ? 15.5 : 17}" font-weight="800">${esc(fc.title)}</text>
    <text x="${x + 16}" y="287" fill="#64748B" font-size="${isLatin ? 12 : 13}">${esc(fc.sub)}</text>
    ${body}
    <rect x="${x + 16}" y="394" width="${w - 32}" height="38" rx="10" fill="${barBg}"/>
    <text x="${x + w / 2}" y="418" text-anchor="middle" fill="#FFFFFF" font-size="${isLatin ? 12.5 : 13.5}" font-weight="700">${esc(fc.bar)}</text>
    ${arrow}`;
    })
    .join("\n");

  const revCardW = 294;
  const revGap = 36;
  const revStartX = 80;

  const reverseMarkup = d.reverseCards
    .map((rc, idx) => {
      const x = revStartX + idx * (revCardW + revGap);
      const bulletsMarkup = rc.bullets
        .map(
          (b, bIdx) =>
            `<circle cx="${x + 20}" cy="${680 + bIdx * 28}" r="3.2" fill="#D97706"/>
             <text x="${x + 31}" y="${685 + bIdx * 28}" fill="#334155" font-size="${isLatin ? 12 : 13.5}">${esc(b)}</text>`
        )
        .join("\n    ");
      const leftArrow =
        idx < 3
          ? `<line x1="${x + revCardW + revGap - 6}" y1="670" x2="${x + revCardW + 7}" y2="670" stroke="#D97706" stroke-width="2.4" stroke-linecap="round"/>
             <path d="M${x + revCardW + 14} 663 L${x + revCardW + 6} 670 L${x + revCardW + 14} 677" fill="none" stroke="#D97706" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`
          : "";
      return `
    <rect x="${x}" y="582" width="${revCardW}" height="174" rx="16" fill="#FFFFFF" stroke="#FCD34D" stroke-width="1.6"/>
    <rect x="${x + 16}" y="598" width="32" height="24" rx="7" fill="#D97706"/>
    <text x="${x + 32}" y="615" text-anchor="middle" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="12.5" font-weight="800">${esc(rc.num)}</text>
    <text x="${x + 56}" y="616" fill="#0F1E36" font-size="${isLatin ? 14.5 : 16}" font-weight="800">${esc(rc.title)}</text>
    <rect x="${x + 16}" y="632" width="${isLatin ? 104 : 88}" height="24" rx="12" fill="#FEF3C7"/>
    <text x="${x + 16 + (isLatin ? 52 : 44)}" y="648" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">${esc(rc.badge)}</text>
    ${bulletsMarkup}
    ${leftArrow}`;
    })
    .join("\n");

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1440" height="950" viewBox="0 0 1440 950">
  <title>${esc(d.titleMeta)}</title>
  <defs>
    <linearGradient id="canvasBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F9FBFF"/>
      <stop offset="1" stop-color="#EEF4FC"/>
    </linearGradient>
    <pattern id="dotMatrix" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="1.1" fill="#0F1E36" opacity="0.055"/>
    </pattern>
  </defs>

  <rect width="1440" height="950" fill="url(#canvasBg)"/>
  <rect width="1440" height="950" fill="url(#dotMatrix)"/>

  <g font-family="${font}" text-rendering="geometricPrecision">
    <rect x="56" y="42" width="44" height="5" rx="2.5" fill="#2563EB"/>
    <rect x="108" y="42" width="16" height="5" rx="2.5" fill="#F97316"/>
    <text x="1384" y="51" text-anchor="end" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="1.8">${esc(d.indexTag)}</text>
    <text x="56" y="96" fill="#0F1E36" font-size="${isLatin ? 33 : 36}" font-weight="800">${esc(d.title)}</text>
    <text x="56" y="130" fill="#475569" font-size="${isLatin ? 16 : 17.5}">${esc(d.subtitle)}</text>

    <!-- Upper Forward Container -->
    <rect x="56" y="168" width="1328" height="302" rx="20" fill="#F8FBFF" stroke="#BFDBFE" stroke-width="1.6"/>
    <rect x="78" y="184" width="${isLatin ? 344 : 260}" height="28" rx="14" fill="#DBEAFE"/>
    <text x="${78 + (isLatin ? 172 : 130)}" y="203" text-anchor="middle" fill="#1D4ED8" font-size="12.5" font-weight="700">${esc(d.forwardLabel)}</text>
    <text x="1360" y="203" text-anchor="end" fill="#64748B" font-size="13" font-weight="600">${esc(d.forwardNote)}</text>

    ${forwardMarkup}

    <!-- Lower Reverse Container (drawn beneath loop connectors for crisp z-order) -->
    <rect x="56" y="518" width="1328" height="328" rx="20" fill="#FFFBEB" fill-opacity="0.72" stroke="#F59E0B" stroke-width="1.6" stroke-dasharray="6 5"/>
    <rect x="264" y="534" width="${isLatin ? 426 : 300}" height="30" rx="15" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.2"/>
    <text x="${264 + (isLatin ? 213 : 150)}" y="554" text-anchor="middle" fill="#B45309" font-size="12.5" font-weight="700">${esc(d.reverseLabel)}</text>
    <text x="1196" y="554" text-anchor="end" fill="#92400E" font-size="${isLatin ? 12.5 : 13}" font-weight="600">${esc(d.reverseNote)}</text>

    <!-- Clockwise Return Connector (E4 -> Decision) -->
    <path d="M 227 582 V 502 Q 227 492 237 492 H 557 Q 567 492 567 482 V 454" fill="none" stroke="#D97706" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 559 462 L 567 451 L 575 462" fill="none" stroke="#D97706" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="${isLatin ? 276 : 292}" y="478" width="${isLatin ? 266 : 234}" height="28" rx="14" fill="#D97706"/>
    <text x="${isLatin ? 409 : 409}" y="497" text-anchor="middle" fill="#FFFFFF" font-size="${isLatin ? 11.5 : 13}" font-weight="700">${esc(d.returnPill)}</text>

    <!-- Clockwise Drop Connector (04 -> E1) -->
    <line x1="1231" y1="450" x2="1231" y2="576" stroke="#D97706" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 1223 568 L 1231 579 L 1239 568" fill="none" stroke="#D97706" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="${isLatin ? 1114 : 1132}" y="478" width="${isLatin ? 234 : 198}" height="28" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.3"/>
    <text x="1231" y="497" text-anchor="middle" fill="#B45309" font-size="${isLatin ? 11.5 : 13}" font-weight="700">${esc(d.dropPill)}</text>

    ${reverseMarkup}

    <!-- Human-in-the-Loop Gate Bar -->
    <rect x="80" y="778" width="1280" height="48" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5"/>
    <rect x="96" y="788" width="166" height="28" rx="14" fill="#B45309"/>
    <text x="179" y="807" text-anchor="middle" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="13" font-weight="700">${esc(d.hitlBadge)}</text>
    <text x="278" y="808" fill="#78350F" font-size="${isLatin ? 12.5 : 14.5}" font-weight="700">${esc(d.hitlText)}</text>

    <!-- Editorial Takeaway Bar -->
    <rect x="56" y="866" width="1328" height="58" rx="16" fill="#0F1E36"/>
    <rect x="74" y="882" width="5" height="26" rx="2.5" fill="#38BDF8"/>
    <text x="96" y="901" fill="#FFFFFF" font-size="${isLatin ? 16 : 17.5}" font-weight="600">${esc(d.footer)}</text>
  </g>
</svg>
`;
}

function renderDiagram04(locale, data) {
  const font = FONTS[locale];
  const d = data.diagram04;
  const isLatin = locale === "en" || locale === "es";

  const atomicMarkup = d.atomicSkills
    .map((s, idx) => {
      const sx = 96 + idx * 116;
      return `<rect x="${sx}" y="400" width="106" height="36" rx="10" fill="#FFFFFF" stroke="#5EEAD4" stroke-width="1.4"/>
      <text x="${sx + 53}" y="423" text-anchor="middle" fill="#0F766E" font-size="${isLatin ? 11.5 : 13}" font-weight="700">${esc(s)}</text>`;
    })
    .join("\n    ");

  const lawsMarkup = d.laws
    .map((law, idx) => {
      const lx = 80 + idx * 204;
      return `<rect x="${lx}" y="468" width="194" height="34" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.3"/>
      <text x="${lx + 97}" y="490" text-anchor="middle" fill="#1E293B" font-size="${isLatin ? 11.5 : 12.5}" font-weight="700">${esc(law)}</text>`;
    })
    .join("\n    ");

  const flowCoords = [
    { x: 750, y: 244, bg: "#F0F7FF", stroke: "#93C5FD", badge: "#1D4ED8" },
    { x: 960, y: 244, bg: "#F0F7FF", stroke: "#93C5FD", badge: "#1D4ED8" },
    { x: 1170, y: 244, bg: "#F0F7FF", stroke: "#93C5FD", badge: "#1D4ED8" },
    { x: 750, y: 386, bg: "#FFF7F5", stroke: "#FCA5A5", badge: "#DC2626" },
    { x: 960, y: 386, bg: "#F0FDFA", stroke: "#5EEAD4", badge: "#0F766E" },
    { x: 1170, y: 386, bg: "#F0FDFA", stroke: "#5EEAD4", badge: "#0F766E" }
  ];

  const flowMarkup = d.flowSteps
    .map((fs, idx) => {
      const { x, y, bg, stroke, badge } = flowCoords[idx];
      return `
    <rect x="${x}" y="${y}" width="188" height="106" rx="14" fill="${bg}" stroke="${stroke}" stroke-width="1.4"/>
    <rect x="${x + 12}" y="${y + 14}" width="26" height="20" rx="6" fill="${badge}"/>
    <text x="${x + 25}" y="${y + 28}" text-anchor="middle" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="800">${esc(fs.num)}</text>
    <text x="${x + 44}" y="${y + 29}" fill="#0F1E36" font-size="${isLatin ? 12.5 : 14}" font-weight="800">${esc(fs.title)}</text>
    <text x="${x + 14}" y="${y + 62}" fill="#334155" font-size="${isLatin ? 11.5 : 13}">${esc(fs.l1)}</text>
    <text x="${x + 14}" y="${y + 86}" fill="#475569" font-size="${isLatin ? 11.5 : 13}">${esc(fs.l2)}</text>`;
    })
    .join("\n");

  const deptStyles = [
    { bg: "#F0F7FF", stroke: "#60A5FA", badgeBg: "#1D4ED8", arrow: "#1D4ED8" },
    { bg: "#F0FDFA", stroke: "#5EEAD4", badgeBg: "#0F766E", arrow: "#0F766E" },
    { bg: "#FFF7F2", stroke: "#FDBA74", badgeBg: "#C2410C", arrow: "#C2410C" },
    { bg: "#FFFBEB", stroke: "#FCD34D", badgeBg: "#B45309", arrow: "#B45309" }
  ];

  const deptsMarkup = d.depts
    .map((dept, idx) => {
      const x = 80 + idx * 324;
      const w = 304;
      const st = deptStyles[idx];
      const pillsMarkup = dept.pills
        .map((p, pIdx) => {
          const col = pIdx % 2;
          const row = Math.floor(pIdx / 2);
          const px = x + 16 + col * 140;
          const py = 648 + row * 38;
          return `<rect x="${px}" y="${py}" width="132" height="30" rx="8" fill="#FFFFFF" stroke="${st.stroke}" stroke-opacity="0.7" stroke-width="1.2"/>
          <text x="${px + 66}" y="${py + 20}" text-anchor="middle" fill="#1E293B" font-size="${isLatin ? 11.5 : 13}" font-weight="600">${esc(p)}</text>`;
        })
        .join("\n    ");
      const cx = x + w / 2;
      return `
    <rect x="${x}" y="596" width="${w}" height="134" rx="16" fill="${st.bg}" stroke="${st.stroke}" stroke-width="1.5"/>
    <text x="${x + 16}" y="627" fill="#0F1E36" font-size="${isLatin ? 14.5 : 16}" font-weight="800">${esc(dept.title)}</text>
    <rect x="${x + w - (idx === 0 ? 124 : 92)}" y="610" width="${idx === 0 ? 110 : 78}" height="24" rx="12" fill="${st.badgeBg}"/>
    <text x="${x + w - (idx === 0 ? 69 : 53)}" y="626" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">${esc(dept.badge)}</text>
    ${pillsMarkup}
    <line x1="${cx}" y1="774" x2="${cx}" y2="736" stroke="${st.arrow}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M${cx - 6} 743 L${cx} 734 L${cx + 6} 743" fill="none" stroke="${st.arrow}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    })
    .join("\n");

  const basePillsMarkup = d.basePills
    .map((bp, idx) => {
      const bx = 342 + idx * 338;
      return `<rect x="${bx}" y="786" width="322" height="38" rx="10" fill="#1E3A5F" stroke="#38BDF8" stroke-opacity="0.4" stroke-width="1.2"/>
      <text x="${bx + 161}" y="810" text-anchor="middle" fill="#E0F2FE" font-size="${isLatin ? 12.5 : 13.5}" font-weight="600">${esc(bp)}</text>`;
    })
    .join("\n    ");

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1440" height="960" viewBox="0 0 1440 960">
  <title>${esc(d.titleMeta)}</title>
  <defs>
    <linearGradient id="canvasBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F9FBFF"/>
      <stop offset="1" stop-color="#EEF4FC"/>
    </linearGradient>
    <pattern id="dotMatrix" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="1.1" fill="#0F1E36" opacity="0.055"/>
    </pattern>
  </defs>

  <rect width="1440" height="960" fill="url(#canvasBg)"/>
  <rect width="1440" height="960" fill="url(#dotMatrix)"/>

  <g font-family="${font}" text-rendering="geometricPrecision">
    <rect x="56" y="42" width="44" height="5" rx="2.5" fill="#2563EB"/>
    <rect x="108" y="42" width="16" height="5" rx="2.5" fill="#F97316"/>
    <text x="1384" y="51" text-anchor="end" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="1.8">${esc(d.indexTag)}</text>
    <text x="56" y="96" fill="#0F1E36" font-size="${isLatin ? 33 : 36}" font-weight="800">${esc(d.title)}</text>
    <text x="56" y="130" fill="#475569" font-size="${isLatin ? 16 : 17.5}">${esc(d.subtitle)}</text>

    <!-- TOP LEFT CARD: ATOMIC SKILLS PRINCIPLE -->
    <rect x="56" y="166" width="648" height="354" rx="20" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
    <text x="80" y="202" fill="#0F1E36" font-size="${isLatin ? 18 : 20}" font-weight="800">${esc(d.leftTitle)}</text>
    <text x="80" y="226" fill="#64748B" font-size="${isLatin ? 13 : 14}">${esc(d.leftSub)}</text>

    <!-- Anti-pattern box -->
    <rect x="80" y="242" width="600" height="98" rx="14" fill="#FFF5F5" stroke="#FCA5A5" stroke-width="1.4"/>
    <rect x="96" y="254" width="${isLatin ? 168 : 96}" height="24" rx="12" fill="#DC2626"/>
    <text x="${96 + (isLatin ? 84 : 48)}" y="270" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">${esc(d.antiBadge)}</text>
    <text x="${96 + (isLatin ? 178 : 108)}" y="271" fill="#991B1B" font-size="${isLatin ? 12.5 : 14.5}" font-weight="800">${esc(d.antiTitle)}</text>
    <text x="96" y="302" fill="#7F1D1D" font-size="${isLatin ? 11.5 : 13}">${esc(d.antiLines[0])}</text>
    <text x="96" y="324" fill="#7F1D1D" font-size="${isLatin ? 11.5 : 13}">${esc(d.antiLines[1])}</text>

    <!-- Correct atomic box -->
    <rect x="80" y="352" width="600" height="102" rx="14" fill="#F0FDFA" stroke="#5EEAD4" stroke-width="1.4"/>
    <rect x="96" y="364" width="${isLatin ? 132 : 96}" height="24" rx="12" fill="#0F766E"/>
    <text x="${96 + (isLatin ? 66 : 48)}" y="380" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">${esc(d.goodBadge)}</text>
    <text x="${96 + (isLatin ? 142 : 108)}" y="381" fill="#0F766E" font-size="${isLatin ? 12.5 : 14.5}" font-weight="800">${esc(d.goodTitle)}</text>
    ${atomicMarkup}

    ${lawsMarkup}

    <!-- TOP RIGHT CARD: REAL DISPUTE FLOW -->
    <rect x="726" y="166" width="658" height="354" rx="20" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
    <text x="750" y="202" fill="#0F1E36" font-size="${isLatin ? 18 : 20}" font-weight="800">${esc(d.rightTitle)}</text>
    <text x="750" y="226" fill="#64748B" font-size="${isLatin ? 13 : 14}">${esc(d.rightSub)}</text>

    ${flowMarkup}

    <!-- Snaking Flow Arrows: 01->02->03->04->05->06 -->
    <line x1="940" y1="297" x2="956" y2="297" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M950 291 L957 297 L950 303" fill="none" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="1150" y1="297" x2="1166" y2="297" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M1160 291 L1167 297 L1160 303" fill="none" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="1264" y1="352" x2="1264" y2="381" stroke="#0F766E" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M1258 375 L1264 383 L1270 375" fill="none" stroke="#0F766E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="1168" y1="439" x2="1152" y2="439" stroke="#0F766E" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M1158 433 L1151 439 L1158 445" fill="none" stroke="#0F766E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="958" y1="439" x2="942" y2="439" stroke="#DC2626" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M948 433 L941 439 L948 445" fill="none" stroke="#DC2626" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- BOTTOM CARD: HORIZONTAL ORG EXPANSION -->
    <rect x="56" y="544" width="1328" height="314" rx="20" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
    <text x="80" y="578" fill="#0F1E36" font-size="${isLatin ? 17.5 : 19}" font-weight="800">${esc(d.bottomTitle)}</text>

    ${deptsMarkup}

    <!-- Unified Dark Navy Org Base Bar -->
    <rect x="80" y="772" width="1280" height="66" rx="14" fill="#122646"/>
    <text x="108" y="811" fill="#FFFFFF" font-size="${isLatin ? 16 : 18}" font-weight="800">${esc(d.baseTitle)}</text>
    ${basePillsMarkup}

    <!-- Editorial Takeaway Bar -->
    <rect x="56" y="876" width="1328" height="58" rx="16" fill="#0F1E36"/>
    <rect x="74" y="892" width="5" height="26" rx="2.5" fill="#14B8A6"/>
    <text x="96" y="911" fill="#FFFFFF" font-size="${isLatin ? 16 : 17.5}" font-weight="600">${esc(d.footer)}</text>
  </g>
</svg>
`;
}

const renderers = {
  cover: renderCover,
  diagram01: renderDiagram01,
  diagram02: renderDiagram02,
  diagram03: renderDiagram03,
  diagram04: renderDiagram04
};

export function generateAiOrgAgentPlatformVisuals({ svgOnly = false } = {}) {
  mkdirSync(ASSET_ROOT, { recursive: true });
  const generated = [];
  for (const [locale, data] of Object.entries(localeData)) {
    for (const [assetKey, spec] of Object.entries(assets)) {
      const stem = `${spec.output}-${data.fileLocale}-${spec.version}`;
      const svgPath = path.join(ASSET_ROOT, `${stem}.svg`);
      const pngPath = path.join(ASSET_ROOT, `${stem}.png`);
      const svg = renderers[assetKey](locale, data);
      writeFileSync(svgPath, svg, "utf8");
      generated.push({ svgPath, pngPath, width: spec.width, height: spec.height });
    }
  }

  if (!svgOnly) {
    if (process.platform !== "darwin") {
      throw new Error("PNG rendering currently requires macOS. Run with --svg-only on other platforms.");
    }
    const tempRoot = mkdtempSync(path.join(tmpdir(), "luffy-agent-platform-render-"));
    const renderer = path.join(tempRoot, "render-svg");
    try {
      const compile = spawnSync(
        "swiftc",
        ["-module-cache-path", path.join(tempRoot, "swift-cache"), path.join(REPO_ROOT, "scripts/render-svg.swift"), "-o", renderer],
        { encoding: "utf8" }
      );
      if (compile.status !== 0) {
        throw new Error(`Swift renderer compilation failed:\n${compile.stderr || compile.stdout}`);
      }
      for (const item of generated) {
        const render = spawnSync(renderer, [item.svgPath, item.pngPath, String(item.width), String(item.height)], {
          encoding: "utf8"
        });
        if (render.status !== 0) {
          throw new Error(`PNG rendering failed for ${item.svgPath}:\n${render.stderr || render.stdout}`);
        }
      }
    } finally {
      rmSync(tempRoot, { recursive: true, force: true });
    }
  }

  return generated;
}

if (path.resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) {
  const svgOnly = process.argv.includes("--svg-only");
  const generated = generateAiOrgAgentPlatformVisuals({ svgOnly });
  console.log(`Generated ${generated.length} localized SVG${svgOnly ? "" : "/PNG"} pairs for ai-org-agent-platform.`);
}
