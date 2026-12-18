// Post-build passes over the generated HTML in _site/.
// 1. ensurePersonGraph: any page whose JSON-LD points at #person also carries the full Person node.
// 2. optimizeImages: encode AVIF + WebP siblings for referenced raster images and wrap the original
//    <img> in <picture>. The <img> keeps every attribute and remains the PNG/JPEG fallback;
//    `picture { display: contents }` in site.css keeps the layout box identical.
import { createHash } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { PERSON_ID, PERSON_LD } from './entity.mjs';

export const MIN_SOURCE_BYTES = 8 * 1024;
const MIN_SAVING = 0.9; // keep a variant only if it is at least 10% smaller than the original
const ENCODERS = {
  avif: { quality: 72, effort: 4 },
  webp: { quality: 90, effort: 4, smartSubsample: true }
};
// Encoded variants are cached by source hash + encoder settings (node_modules is never committed).
const CACHE_DIR = process.env.IMAGE_CACHE_DIR || fileURLToPath(new URL('../../node_modules/.cache/luffyliu-images/', import.meta.url));

async function encodeCached(input, format) {
  const key = createHash('sha256').update(input).update(`${format}:${sharp.versions.sharp}:${JSON.stringify(ENCODERS[format])}`).digest('hex');
  const cached = path.join(CACHE_DIR, `${key}.${format}`);
  const hit = await fs.readFile(cached).catch(() => null);
  if (hit) return hit;
  const buffer = await sharp(input)[format](ENCODERS[format]).toBuffer();
  await fs.mkdir(CACHE_DIR, { recursive: true });
  await fs.writeFile(cached, buffer);
  return buffer;
}
const SITE_CSS = /<link[^>]+href=["']\/assets\/css\/site(?:\.[a-f0-9]{16})?\.css(?:\?[^"']*)?["']/i;
async function htmlFiles(dir) {
  const files = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const target = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await htmlFiles(target));
    else if (entry.isFile() && entry.name.endsWith('.html')) files.push(target);
  }
  return files;
}

const ldBlocks = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => match[1]);
const ldNodes = (value) => {
  if (Array.isArray(value)) return value.flatMap(ldNodes);
  if (!value || typeof value !== 'object') return [];
  return [value, ...Object.values(value).flatMap(ldNodes)];
};
export const hasFullPerson = (html) => ldBlocks(html).some((block) => ldNodes(JSON.parse(block)).some((node) => node['@type'] === 'Person' && node['@id'] === PERSON_ID && Array.isArray(node.sameAs) && Array.isArray(node.alternateName)));

export async function ensurePersonGraph(out) {
  let patched = 0;
  for (const file of await htmlFiles(out)) {
    const html = await fs.readFile(file, 'utf8');
    const blocks = ldBlocks(html);
    if (!blocks.length || !blocks.some((block) => block.includes(PERSON_ID)) || hasFullPerson(html)) continue;
    const existing = blocks.find(block => Array.isArray(JSON.parse(block)["@graph"]));
    if (existing) {
      const graph = JSON.parse(existing);
      graph["@graph"].push(PERSON_LD);
      await fs.writeFile(file, html.replace(existing, () => JSON.stringify(graph).replaceAll("<", "\\u003c")));
      patched++;
      continue;
    }
    const script = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [PERSON_LD] }).replaceAll('<', '\\u003c')}</script>`;
    if (!html.includes('</head>')) throw new Error(`${path.relative(out, file)}: cannot inject Person node without </head>`);
    await fs.writeFile(file, html.replace('</head>', `${script}\n</head>`));
    patched++;
  }
  if (patched) console.log(`Person entity: added the full Person node to ${patched} static page(s).`);
}

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))?.[1];

export async function optimizeImages(out, { log = console.log } = {}) {
  const pages = [];
  const sources = new Map();
  for (const file of await htmlFiles(out)) {
    const html = await fs.readFile(file, 'utf8');
    if (!SITE_CSS.test(html)) continue;
    pages.push({ file, html });
    for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
      const src = attr(match[0], 'src');
      if (src && /^\/[^?#]+\.(?:png|jpe?g)$/i.test(src)) sources.set(src, null);
    }
  }

  const stats = { images: 0, originalBytes: 0, avifBytes: 0, webpBytes: 0 };
  const queue = [...sources.keys()];
  const worker = async () => {
    while (queue.length) {
      const src = queue.shift();
      const file = path.join(out, decodeURI(src).slice(1));
      const stat = await fs.stat(file).catch(() => null);
      if (!stat?.isFile() || stat.size < MIN_SOURCE_BYTES) continue;
      const input = await fs.readFile(file);
      const meta = await sharp(input).metadata();
      const variants = {};
      for (const format of Object.keys(ENCODERS)) {
        const target = file.replace(/\.(?:png|jpe?g)$/i, `.${format}`);
        if (await fs.stat(target).then(() => true).catch(() => false)) continue; // never overwrite a source asset
        const buffer = await encodeCached(input, format);
        if (buffer.length > stat.size * MIN_SAVING) continue;
        await fs.writeFile(target, buffer);
        variants[format] = { src: src.replace(/\.(?:png|jpe?g)$/i, `.${format}`), bytes: buffer.length };
      }
      if (!variants.avif && !variants.webp) continue;
      sources.set(src, { variants, width: meta.width, height: meta.height });
      stats.images++;
      stats.originalBytes += stat.size;
      stats.avifBytes += variants.avif?.bytes ?? stat.size;
      stats.webpBytes += variants.webp?.bytes ?? stat.size;
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));

  let wrapped = 0;
  for (const page of pages) {
    const html = page.html.replace(/(<picture>(?:<source\b[^>]*>)*)?<img\b[^>]*>/gi, (tag, pictureOpen) => {
      if (pictureOpen) return tag;
      const entry = sources.get(attr(tag, 'src'));
      if (!entry) return tag;
      let img = tag;
      if (!attr(img, 'width') && !attr(img, 'height')) {
        img = img.replace(/^<img\b/i, `<img width="${entry.width}" height="${entry.height}"`);
      }
      const sourcesHtml = ['avif', 'webp']
        .filter((format) => entry.variants[format])
        .map((format) => `<source type="image/${format}" srcset="${entry.variants[format].src}">`)
        .join('');
      wrapped++;
      return `<picture>${sourcesHtml}${img}</picture>`;
    });
    if (html !== page.html) await fs.writeFile(page.file, html);
  }
  const mib = (bytes) => `${(bytes / 1024 / 1024).toFixed(2)} MiB`;
  log(`Images: ${stats.images} raster image(s) optimized, ${wrapped} <img> tag(s) wrapped in <picture>; originals ${mib(stats.originalBytes)} → AVIF ${mib(stats.avifBytes)} / WebP ${mib(stats.webpBytes)}.`);
  return stats;
}
