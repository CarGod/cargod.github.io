import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import sharp from "sharp";

import { assets as enterpriseAiAssets, localeData as enterpriseAiLocaleData } from "./generate-enterprise-ai-localized-visuals.mjs";
import { assets as aiReadingAssets, localeData as aiReadingLocaleData } from "./generate-ai-reading-localized-visuals.mjs";
import { assets as anxietyAssets, localeData as anxietyLocaleData } from "./generate-escaping-ai-anxiety-visuals.mjs";
import { assets as hungerAssets, localeData as hungerLocaleData } from "./generate-hunger-beats-tenure-visuals.mjs";
import { assets as agentPlatformAssets, localeData as agentPlatformLocaleData } from "./generate-ai-org-agent-platform-visuals.mjs";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_ROOT = path.join(REPO_ROOT, "content/blog");
const GENERATED_ROOT = path.join(REPO_ROOT, "_site");

const LOCALE_PREFIX = {
  "zh-CN": "",
  "zh-TW": "zh-tw",
  en: "en",
  ja: "ja",
  ko: "ko",
  es: "es"
};

function readPngDimensions(filePath) {
  const bytes = readFileSync(filePath);
  assert.equal(bytes.subarray(1, 4).toString("ascii"), "PNG", `${filePath} must be a PNG`);
  assert.ok(bytes.length > 20_000, `${filePath} is unexpectedly small`);
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
}

function decodeXml(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"');
}

function visibleSvgText(svg) {
  return decodeXml(svg.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

function normalizeWhitespace(value) {
  return String(value).replace(/\s+/g, " ").trim();
}

function sourcePathFor(locale, relativePostPath) {
  return locale === "zh-CN"
    ? path.join(SOURCE_ROOT, relativePostPath, "index.md")
    : path.join(SOURCE_ROOT, locale, relativePostPath, "index.md");
}

function generatedPathFor(locale, slug) {
  const prefix = LOCALE_PREFIX[locale];
  return prefix
    ? path.join(GENERATED_ROOT, prefix, "blog", slug, "index.html")
    : path.join(GENERATED_ROOT, "blog", slug, "index.html");
}

const blogSuites = [
  {
    slug: "enterprise-ai-four-stages",
    relativePostPath: "2026/08/enterprise-ai-four-stages",
    assets: enterpriseAiAssets,
    localeData: enterpriseAiLocaleData
  },
  {
    slug: "ai-era-reading-thinking-delta",
    relativePostPath: "2026/12/ai-era-reading-thinking-delta",
    assets: aiReadingAssets,
    localeData: aiReadingLocaleData
  },
  {
    slug: "escaping-ai-anxiety",
    relativePostPath: "2026/02/escaping-ai-anxiety",
    assets: anxietyAssets,
    localeData: anxietyLocaleData
  },
  {
    slug: "hunger-beats-tenure",
    relativePostPath: "2026/10/hunger-beats-tenure",
    assets: hungerAssets,
    localeData: hungerLocaleData
  },
  {
    slug: "ai-org-agent-platform",
    relativePostPath: "2026/12/ai-org-agent-platform",
    assets: agentPlatformAssets,
    localeData: agentPlatformLocaleData
  }
];

for (const suite of blogSuites) {
  const assetRoot = path.join(SOURCE_ROOT, suite.relativePostPath, "assets");
  const allAssetFiles = readdirSync(assetRoot);
  for (const file of allAssetFiles) {
    assert.doesNotMatch(file, /yunzhou|mascot/i, `${suite.slug}: legacy mascot file must not exist (${file})`);
  }

  const diagramSpecs = Object.entries(suite.assets).filter(([key]) => key !== "cover");
  const expectedCoverName = `cover-${suite.slug}-v1.jpg`;
  const coverJpgPath = path.join(assetRoot, expectedCoverName);
  assert.ok(existsSync(coverJpgPath), `${suite.slug}: bespoke text-free cover is missing (${expectedCoverName})`);
  const coverMeta = await sharp(coverJpgPath).metadata();
  assert.equal(coverMeta.format, "jpeg", `${suite.slug}: cover must be JPEG`);
  assert.deepEqual([coverMeta.width, coverMeta.height], [1410, 600], `${suite.slug}: cover dimensions must be 1410x600`);
  for (const file of allAssetFiles) {
    assert.doesNotMatch(
      file,
      /^cover-.*-(zh-cn|zh-tw|en|ja|ko|es)-v\d+\.(png|svg)$/i,
      `${suite.slug}: legacy locale-templated cover must be removed (${file})`
    );
  }

  for (const [locale, data] of Object.entries(suite.localeData)) {
    const parsed = matter(readFileSync(sourcePathFor(locale, suite.relativePostPath), "utf8"));
    assert.equal(
      parsed.data.cover,
      `assets/${expectedCoverName}`,
      `${suite.slug} (${locale}) cover must use ${expectedCoverName}`
    );

    const markdownImageUrls = [...parsed.content.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)].map((match) => match[1]);
    assert.ok(
      markdownImageUrls.every((url) => !/yunzhou|mascot/i.test(url)),
      `${suite.slug} (${locale}) markdown still references mascot image`
    );

    const expectedDiagrams = diagramSpecs.map(([, spec]) => `${spec.output}-${data.fileLocale}-${spec.version ?? "v1"}.png`);
    for (const filename of expectedDiagrams) {
      assert.ok(
        markdownImageUrls.some((url) => url.endsWith(`/${filename}`) || url === `assets/${filename}`),
        `${suite.slug} (${locale}) markdown is missing ${filename}`
      );
    }
    assert.equal(
      markdownImageUrls.length,
      expectedDiagrams.length,
      `${suite.slug} (${locale}) must reference exactly ${expectedDiagrams.length} localized diagrams`
    );

    for (const [assetKey, spec] of diagramSpecs) {
      const version = spec.version ?? "v1";
      const stem = `${spec.output}-${data.fileLocale}-${version}`;
      const svgPath = path.join(assetRoot, `${stem}.svg`);
      const pngPath = path.join(assetRoot, `${stem}.png`);
      assert.ok(existsSync(svgPath), `${suite.slug} (${locale}) SVG is missing: ${stem}`);
      assert.ok(existsSync(pngPath), `${suite.slug} (${locale}) PNG is missing: ${stem}`);
      assert.deepEqual(readPngDimensions(pngPath), [spec.width, spec.height], `${stem} dimensions changed`);

      const svg = readFileSync(svgPath, "utf8");
      assert.match(svg, new RegExp(`<svg lang="${locale}" data-locale="${locale}"`), `${stem} has wrong locale metadata`);
      assert.doesNotMatch(svg, /yunzhou|mascot/i, `${stem} must not reference Yunzhou or mascot`);
      const text = visibleSvgText(svg);
      assert.ok(text.includes(normalizeWhitespace(data[assetKey].title)), `${stem} is missing localized title`);
    }

    const generatedPath = generatedPathFor(locale, suite.slug);
    assert.ok(existsSync(generatedPath), `${suite.slug} (${locale}) generated HTML is missing; run npm run build first`);
    const generatedHtml = readFileSync(generatedPath, "utf8");
    assert.doesNotMatch(generatedHtml, /yunzhou|mascot/i, `${suite.slug} (${locale}) generated HTML still mentions mascot`);
    assert.ok(
      generatedHtml.includes(`/assets/blog/${suite.slug}/${expectedCoverName}`),
      `${suite.slug} (${locale}) generated HTML cover is wrong`
    );
    for (const filename of expectedDiagrams) {
      assert.ok(
        generatedHtml.includes(`/assets/blog/${suite.slug}/${filename}`),
        `${suite.slug} (${locale}) generated HTML is missing ${filename}`
      );
    }
  }

  console.log(
    `Localized visual validation passed: 1 shared text-free cover + ${Object.keys(suite.localeData).length} locales × ${diagramSpecs.length} diagrams (${suite.slug}).`
  );
}
