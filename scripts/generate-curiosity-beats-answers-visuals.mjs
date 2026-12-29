// Localized covers for /blog/curiosity-beats-answers/, in the same editorial series as the other essays.
// PNG rendering uses scripts/render-svg.swift (macOS); pass --svg-only elsewhere.
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ASSET_ROOT = path.join(REPO_ROOT, "content/blog/2027/01/curiosity-beats-answers/assets");

const FONTS = {
  "zh-CN": "PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, sans-serif",
  "zh-TW": "PingFang TC, Noto Sans CJK TC, Microsoft JhengHei, sans-serif",
  en: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif",
  ja: "Hiragino Sans, Yu Gothic, Noto Sans CJK JP, sans-serif",
  ko: "Apple SD Gothic Neo, Noto Sans CJK KR, Malgun Gothic, sans-serif",
  es: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif"
};

const covers = {
  "zh-CN": { brand: "刘路飞 · ESSAY", title: "好奇胜过答案", lines: ["好奇胜过答案"], subtitle: "从浅海探头到旅行者一号 · 写在 AI 时代的年终笔记", titleSize: 72, titleY: 278 },
  "zh-TW": { brand: "劉路飛 · ESSAY", title: "好奇勝過答案", lines: ["好奇勝過答案"], subtitle: "從淺海探頭到航海家一號 · 寫在 AI 時代的年終筆記", titleSize: 72, titleY: 278 },
  en: { brand: "LUFFY LIU · ESSAY", title: "Curiosity Beats Answers", lines: ["Curiosity", "Beats Answers"], subtitle: "From the first shoreline to Voyager 1 · A year-end note on AI", titleSize: 68, titleY: 238 },
  ja: { brand: "LUFFY LIU · ESSAY", title: "好奇心は答えに勝る", lines: ["好奇心は", "答えに勝る"], subtitle: "浅瀬からボイジャー1号まで · AI時代の年末随想", titleSize: 64, titleY: 238 },
  ko: { brand: "LUFFY LIU · ESSAY", title: "호기심은 답을 이긴다", lines: ["호기심은", "답을 이긴다"], subtitle: "얕은 바다에서 보이저 1호까지 · AI 시대의 연말 기록", titleSize: 64, titleY: 238 },
  es: { brand: "LUFFY LIU · ESSAY", title: "La curiosidad puede más que las respuestas", lines: ["La curiosidad", "puede más que", "las respuestas"], subtitle: "De la primera orilla a la Voyager 1 · Balance del año ante la IA", titleSize: 54, titleY: 208 }
};

const esc = (text) => String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

function renderCover(locale, c) {
  const lineHeight = Math.round(c.titleSize * 1.24);
  const titleMarkup = c.lines
    .map((line, idx) => `<text x="84" y="${c.titleY + idx * lineHeight}" fill="#FFFFFF" font-size="${c.titleSize}" font-weight="800" letter-spacing="0.2">${esc(line)}</text>`)
    .join("\n    ");
  const subY = c.titleY + (c.lines.length - 1) * lineHeight + 66;

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1410" height="600" viewBox="0 0 1410 600" role="img" aria-labelledby="cover-title">
  <title id="cover-title">${esc(c.title)}</title>
  <defs>
    <linearGradient id="bgNavy" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0A1529"/>
      <stop offset="0.52" stop-color="#112445"/>
      <stop offset="1" stop-color="#173361"/>
    </linearGradient>
    <radialGradient id="glowCyan" cx="0.82" cy="0.36" r="0.38">
      <stop offset="0" stop-color="#38BDF8" stop-opacity="0.26"/>
      <stop offset="0.55" stop-color="#2563EB" stop-opacity="0.12"/>
      <stop offset="1" stop-color="#0A1529" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowCoral" cx="0.86" cy="0.30" r="0.22">
      <stop offset="0" stop-color="#F97316" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#0A1529" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="vectorGrad" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#38BDF8"/>
      <stop offset="0.52" stop-color="#14B8A6"/>
      <stop offset="1" stop-color="#F97316"/>
    </linearGradient>
    <linearGradient id="lightRay" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#E0F2FE" stop-opacity="0"/>
      <stop offset="0.5" stop-color="#E0F2FE" stop-opacity="0.34"/>
      <stop offset="1" stop-color="#E0F2FE" stop-opacity="0"/>
    </linearGradient>
    <pattern id="coordGrid" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#93C5FD" stroke-width="0.7" opacity="0.09"/>
    </pattern>
  </defs>

  <rect width="1410" height="600" fill="url(#bgNavy)"/>
  <rect x="690" y="0" width="720" height="600" fill="url(#coordGrid)"/>
  <rect width="1410" height="600" fill="url(#glowCyan)"/>
  <rect width="1410" height="600" fill="url(#glowCoral)"/>
  <line x1="742" y1="56" x2="742" y2="544" stroke="#93C5FD" stroke-width="1" opacity="0.16"/>

  <!-- RIGHT SIDE: shoreline ripples, a rising path of questions, and one pale blue dot in a beam -->
  <g fill="none" stroke-linecap="round">
    <path d="M790 488 q26 -12 52 0 t52 0 t52 0 t52 0" stroke="#38BDF8" stroke-opacity="0.55" stroke-width="2.2"/>
    <path d="M806 510 q26 -12 52 0 t52 0 t52 0" stroke="#38BDF8" stroke-opacity="0.3" stroke-width="1.8"/>
    <path d="M832 476 C884 420, 884 372, 938 352 C996 330, 996 262, 1052 246 C1096 234, 1108 214, 1138 218" stroke="url(#vectorGrad)" stroke-width="4"/>
  </g>
  <circle cx="832" cy="476" r="5.5" fill="#38BDF8"/>
  <circle cx="882" cy="402" r="5" fill="#38BDF8"/>
  <circle cx="938" cy="352" r="5" fill="#14B8A6"/>
  <circle cx="996" cy="303" r="5" fill="#14B8A6"/>
  <circle cx="1052" cy="246" r="5.5" fill="#38BDF8" stroke="#FFFFFF" stroke-width="1.5"/>

  <g transform="translate(1192, 232)">
    <circle r="126" fill="none" stroke="#93C5FD" stroke-opacity="0.18" stroke-width="1.2"/>
    <path d="M0 -138 V-118 M0 118 V138 M-138 0 H-118 M118 0 H138" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.5"/>
    <circle r="96" fill="none" stroke="#38BDF8" stroke-opacity="0.44" stroke-width="1.8" stroke-dasharray="7 7"/>
    <circle r="72" fill="#132B54" stroke="#60A5FA" stroke-opacity="0.6" stroke-width="1.8"/>
    <path d="M10 -71 L32 -64 L-12 71 L-34 63 Z" fill="url(#lightRay)"/>
    <circle cx="1" cy="0" r="17" fill="#38BDF8" fill-opacity="0.2"/>
    <circle cx="1" cy="0" r="6" fill="#BAE6FD" stroke="#FFFFFF" stroke-width="1.6"/>
    <circle cx="72" cy="-64" r="4.5" fill="#F97316" opacity="0.9"/>
    <circle cx="-78" cy="54" r="3.5" fill="#14B8A6" opacity="0.85"/>
  </g>

  <!-- LEFT SIDE: editorial typography -->
  <g font-family="${FONTS[locale]}" text-rendering="geometricPrecision">
    <rect x="84" y="102" width="38" height="5" rx="2.5" fill="#F97316"/>
    <text x="136" y="111" fill="#93C5FD" font-size="18" font-weight="700" letter-spacing="2.6">${esc(c.brand)}</text>
    ${titleMarkup}
    <text x="84" y="${subY}" fill="#94B4D8" font-size="20" font-weight="500">${esc(c.subtitle)}</text>

    <line x1="84" y1="496" x2="660" y2="496" stroke="#93C5FD" stroke-opacity="0.22" stroke-width="1.2"/>
    <circle cx="90" cy="528" r="4" fill="#38BDF8"/>
    <circle cx="106" cy="528" r="4" fill="#14B8A6"/>
    <circle cx="122" cy="528" r="4" fill="#F97316"/>
    <text x="142" y="534" fill="#7D9CC2" font-size="15" font-weight="600" letter-spacing="1.8">2027.01 · YEAR IN REVIEW 2026</text>
  </g>
</svg>
`;
}

export function generateCuriosityBeatsAnswersVisuals({ svgOnly = false } = {}) {
  const generated = Object.entries(covers).map(([locale, cover]) => {
    const stem = path.join(ASSET_ROOT, `cover-curiosity-beats-answers-${locale.toLowerCase()}-v1`);
    writeFileSync(`${stem}.svg`, renderCover(locale, cover), "utf8");
    return { svgPath: `${stem}.svg`, pngPath: `${stem}.png` };
  });
  if (svgOnly) return generated;

  if (process.platform !== "darwin") throw new Error("PNG rendering currently requires macOS. Run with --svg-only on other platforms.");
  const tempRoot = mkdtempSync(path.join(tmpdir(), "luffy-curiosity-render-"));
  const renderer = path.join(tempRoot, "render-svg");
  const run = (command, args) => {
    const result = spawnSync(command, args, { encoding: "utf8" });
    if (result.status !== 0) throw new Error(`${command} failed:\n${result.stderr || result.stdout}`);
  };
  try {
    run("swiftc", ["-module-cache-path", path.join(tempRoot, "swift-cache"), path.join(REPO_ROOT, "scripts/render-svg.swift"), "-o", renderer]);
    for (const item of generated) run(renderer, [item.svgPath, item.pngPath, "1410", "600"]);
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
  return generated;
}

if (path.resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) {
  const svgOnly = process.argv.includes("--svg-only");
  const generated = generateCuriosityBeatsAnswersVisuals({ svgOnly });
  console.log(`Generated ${generated.length} localized SVG${svgOnly ? "" : "/PNG"} covers for curiosity-beats-answers.`);
}
