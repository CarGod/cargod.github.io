// SEO & GEO guard rails for the built site (run after `npm run build`).
// Covers: Person entity graph, the noindex English republication, AVIF/WebP <picture> delivery,
// robots.txt crawler groups, IndexNow automation, +08:00 dates and title lengths.
// Entity associations are guarded by a public allowlist (exact Person.sameAs / Person.owns and the
// hosts any JSON-LD may link to). An optional private denylist is read at runtime from
// PRIVACY_DENYLIST or an untracked .privacy-denylist file; its terms never live in this repository.
import assert from 'node:assert/strict';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { PERSON_ID, PERSON_SAME_AS, LAYQ_ID, FANFAN_ID, COUNCIL_ID, VIDEO_ID, GPTPMT_ID, FANFAN_STORE_URL } from './lib/entity.mjs';
import { MIN_SOURCE_BYTES } from './lib/images.mjs';
import { collectSitemapUrls, collectSitemapEntries, diffEntries, shardSource, buildPayloads, INDEXNOW_KEY } from './submit-indexnow.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.resolve(process.env.OUT_DIR || path.join(ROOT, '_site'));
const SITE = 'https://luffyliu.com';
const LOCALE_PREFIXES = ['', '/zh-tw', '/en', '/ja', '/ko', '/es'];
const REPUBLICATION = '/en/blog/hunger-beats-tenure/';
const EXPECTED_SAME_AS = ['https://github.com/CarGod', 'https://x.com/luffyliux'];
const EXPECTED_OWNS = [FANFAN_ID, COUNCIL_ID, VIDEO_ID, 'https://layq.dev/#app', 'https://gptpmt.com/#website'];
// Every absolute URL inside any JSON-LD block must belong to one of these public, authorised targets.
const JSONLD_URL_ALLOWLIST = [
  /^https:\/\/schema\.org\/?$/,
  /^https:\/\/luffyliu\.com\//,
  /^https:\/\/github\.com\/CarGod(?:\/|$)/,
  /^https:\/\/x\.com\/luffyliux$/,
  /^https:\/\/layq\.dev\//,
  /^https:\/\/gptpmt\.com\//,
  /^https:\/\/chromewebstore\.google\.com\/detail\/(?:[^/]+\/)?ejhmidlnfffkpolnaiflfaojgfbngjba$/,
  /^https:\/\/felixrieseberg\.com\// // original author of the credited republication
];
const ZONED_DATE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+08:00$/;

const walk = async (dir) => (await Promise.all((await fs.readdir(dir, { withFileTypes: true })).map((entry) => entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]))).flat();
const files = await walk(OUT);
const routeOf = (file) => `/${path.relative(OUT, file).split(path.sep).join('/')}`.replace(/index\.html$/, '');
const pages = new Map();
for (const file of files.filter((name) => name.endsWith('.html'))) pages.set(routeOf(file), await fs.readFile(file, 'utf8'));
const page = (route) => { const html = pages.get(route); assert.ok(html, `missing page ${route}`); return html; };
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))?.[1];
const ldNodes = (value) => Array.isArray(value) ? value.flatMap(ldNodes) : value && typeof value === 'object' ? [value, ...Object.values(value).flatMap(ldNodes)] : [];
const jsonLd = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
const graphOf = (html) => jsonLd(html).flatMap((block) => block['@graph'] || [block]);
const isPersonRef = (value) => value && value['@id'] === PERSON_ID;
const results = [];

// ── 1. Person entity graph ────────────────────────────────────────────────────────────────────
assert.deepEqual([...PERSON_SAME_AS], EXPECTED_SAME_AS, 'Person.sameAs must list exactly the authorised public profiles');
const articleRoutes = [...pages.keys()].filter((route) => /^(?:\/(?:zh-tw|en|ja|ko|es))?\/(?:blog|tutorials)\/.+\/$/.test(route) && /<article class="prose"/.test(pages.get(route)));
const councilRoutes = [...pages.keys()].filter((route) => /\/product-advisory-council\//.test(route));
const layqRoutes = LOCALE_PREFIXES.map(prefix => `${prefix}/layq/`);
const privacyRoutes = ['/fanfan-cards/privacy/', '/en/fanfan-cards/privacy/'];
const workRoutes = [...layqRoutes, '/luffy-video-download-helper/', '/en/luffy-video-download-helper/', '/fanfan-cards/', '/en/fanfan-cards/'];
const homeRoutes = LOCALE_PREFIXES.map((prefix) => `${prefix}/`);
assert.equal(articleRoutes.length, 84, 'expected 5 blog posts + 9 tutorial chapters in six locales');
assert.equal(councilRoutes.length, 438, 'expected 6 council pages + 432 method cards');
const entityRoutes = [...articleRoutes, ...councilRoutes, ...workRoutes, ...homeRoutes];
for (const route of entityRoutes) {
  const html = page(route);
  const nodes = graphOf(html).flatMap(ldNodes);
  const people = nodes.filter((node) => node['@type'] === 'Person' && node['@id'] === PERSON_ID && node.sameAs);
  assert.ok(people.length >= 1, `${route}: full Person node is missing`);
  for (const person of people) {
    assert.equal(person.name, 'Luffy Liu', `${route}: Person.name`);
    assert.ok(Array.isArray(person.alternateName) && person.alternateName.includes('刘路飞'), `${route}: Person.alternateName must include 刘路飞`);
    assert.deepEqual(person.sameAs, EXPECTED_SAME_AS, `${route}: Person.sameAs must only list personal profiles`);
    assert.deepEqual(person.owns.map((work) => work['@id']), EXPECTED_OWNS, `${route}: Person.owns must list exactly the authorised works`);
    const fanfan = person.owns.find((work) => work['@id'] === FANFAN_ID);
    assert.ok(fanfan.sameAs.includes(FANFAN_STORE_URL) && isPersonRef(fanfan.author), `${route}: FanFan Cards must link its Chrome Web Store page and credit #person`);
    const gptpmt = person.owns.find((work) => work['@id'] === GPTPMT_ID);
    assert.ok(gptpmt.url === 'https://gptpmt.com/' && isPersonRef(gptpmt.author), `${route}: GPTPMT must credit #person`);
  }
  // No anonymous "Luffy Liu" person: every Luffy node carries the shared @id.
  for (const node of nodes) if (node['@type'] === 'Person' && node.name === 'Luffy Liu') assert.equal(node['@id'], PERSON_ID, `${route}: anonymous Luffy Liu Person node`);
  // Main entity → author/creator → #person.
  const main = graphOf(html).find((node) => ['BlogPosting', 'TechArticle', 'SoftwareApplication', 'SoftwareSourceCode', 'CreativeWork'].includes(node['@type']));
  if (route === '/' || homeRoutes.includes(route)) {
    const graph = graphOf(html);
    const layq = graph.find((node) => node['@id'] === LAYQ_ID);
    assert.ok(layq && isPersonRef(layq.author) && isPersonRef(layq.creator), `${route}: LayQ entity must point back to #person`);
    // Mirrors the SoftwareApplication node on https://layq.dev/ so both sites describe one entity.
    assert.equal(LAYQ_ID, 'https://layq.dev/#app');
    assert.equal(layq.url, 'https://layq.dev/en/');
    assert.equal(layq.operatingSystem, 'Web, macOS, Windows, Linux');
    assert.deepEqual(layq.offers.map((offer) => [offer.name, offer.price, offer.priceCurrency]), [['Free', '0', 'USD']]);
    assert.ok(!('aggregateRating' in layq) && !('review' in layq), `${route}: LayQ must not claim ratings`);
    assert.ok(isPersonRef(graph.find((node) => node['@type'] === 'WebPage').about), `${route}: home WebPage.about`);
    continue;
  }
  assert.ok(main, `${route}: main entity missing`);
  if (main['@type'] === 'BlogPosting' && route.endsWith('/blog/hunger-beats-tenure/')) {
    assert.equal(main.author.name, 'Felix Rieseberg', `${route}: republication keeps the original author`);
    assert.ok(isPersonRef(main.publisher), `${route}: republication publisher`);
  } else {
    assert.ok(isPersonRef(main.author) || isPersonRef(main.creator), `${route}: ${main['@type']} must reference #person as author/creator`);
  }
}
for (const route of [...workRoutes, ...privacyRoutes]) {
  const graph = graphOf(page(route));
  for (const type of ['WebPage', 'BreadcrumbList', 'Person']) {
    assert.ok(graph.some(node => node['@type'] === type), `${route}: missing ${type}`);
  }
  if (!layqRoutes.includes(route)) continue;
  const app = graph.find(node => node['@id'] === LAYQ_ID);
  assert.equal(app?.['@type'], 'SoftwareApplication');
  assert.deepEqual(app.offers.map(offer => offer.price), ['0']);
  assert.ok(!('aggregateRating' in app) && !('review' in app), `${route}: unsupported ratings`);
  assert.ok(graph.some(node => node['@type'] === 'SoftwareSourceCode' && node.codeRepository === 'https://github.com/CarGod/layq-skill'));
  assert.equal(graph.find(node => node['@type'] === 'FAQPage')?.mainEntity.length, 5);
  assert.match(page(route), /href="\/assets\/css\/layq\.[a-f0-9]{16}\.css"/);
  assert.ok(page(route.replace('layq/', '')).includes(`href="${route}"`), `${route}: missing home link`);
}
assert.match(page('/support/'), /<meta name="robots" content="noindex, follow">/);
assert.match(page('/support/'), /<header class="site-header"/);
// Listing, archive and tag pages: CollectionPage credits #person and carries the Person node.
const collectionRoutes = [...pages.keys()].filter((route) => graphOf(pages.get(route)).some((node) => node['@type'] === 'CollectionPage'));
assert.ok(collectionRoutes.length >= 84, `expected every listing/archive/tag page to emit CollectionPage (got ${collectionRoutes.length})`);
for (const route of collectionRoutes) {
  const graph = graphOf(page(route));
  const collection = graph.find((node) => node['@type'] === 'CollectionPage');
  assert.ok(isPersonRef(collection.author) && isPersonRef(collection.publisher), `${route}: CollectionPage must credit #person`);
  assert.ok(graph.some((node) => node['@type'] === 'Person' && node['@id'] === PERSON_ID && node.sameAs), `${route}: CollectionPage graph needs the Person node`);
}
// Every page that has JSON-LD at all carries the full Person node, and links only to allowlisted targets.
let ldPages = 0;
for (const [route, html] of pages) {
  const blocks = jsonLd(html);
  if (!blocks.length) continue;
  ldPages++;
  assert.ok(graphOf(html).flatMap(ldNodes).some((node) => node['@type'] === 'Person' && node['@id'] === PERSON_ID && Array.isArray(node.sameAs)), `${route}: JSON-LD without the Person node`);
  const urls = JSON.stringify(blocks).match(/https?:\/\/[^"\\\s]+/g) || [];
  for (const url of urls) assert.ok(JSONLD_URL_ALLOWLIST.some((pattern) => pattern.test(url)), `${route}: JSON-LD links to a non-allowlisted target ${url}`);
}
const council = graphOf(page('/product-advisory-council/')).find((node) => node['@type'] === 'SoftwareSourceCode');
assert.ok(isPersonRef(council.author) && isPersonRef(council.creator), 'council skill author must be #person, not an anonymous Person');
// Visible names and title suffixes are not part of this change.
assert.match(page('/blog/enterprise-ai-four-stages/'), /<title>[^<]*\| 刘路飞<\/title>/, 'zh-CN visible title suffix must stay 刘路飞');
assert.match(page('/en/blog/enterprise-ai-four-stages/'), /<title>[^<]*\| Luffy Liu<\/title>/, 'en visible title suffix must stay Luffy Liu');
results.push(`entity graph on ${entityRoutes.length} content/work pages + ${collectionRoutes.length} collection pages (${ldPages} JSON-LD pages allowlisted)`);

// ── 2. English full-text republication ────────────────────────────────────────────────────────
const sitemapUrls = await collectSitemapUrls(path.join(OUT, 'sitemap.xml'));
const republication = page(REPUBLICATION);
assert.match(republication, /<meta name="robots" content="noindex, follow">/);
assert.match(republication, new RegExp(`<link rel="canonical" href="${SITE}${REPUBLICATION}">`));
assert.doesNotMatch(republication, /<link rel="alternate" hreflang=/, 'noindex republication must leave the hreflang cluster');
assert.ok(!sitemapUrls.includes(`${SITE}${REPUBLICATION}`), 'noindex republication must not be in the sitemap');
assert.match(republication, /href="https:\/\/luffyliu\.com\/blog\/hunger-beats-tenure\/" data-language="zh-CN"/, 'language switch stays usable');
for (const prefix of ['', '/zh-tw', '/ja', '/ko', '/es']) {
  const route = `${prefix}/blog/hunger-beats-tenure/`;
  const html = page(route);
  assert.match(html, /<meta name="robots" content="index, follow, max-image-preview:large">/, `${route}: translation stays indexable`);
  assert.ok(sitemapUrls.includes(`${SITE}${route}`), `${route}: translation stays in the sitemap`);
  assert.doesNotMatch(html, /hreflang="en" href="[^"]*hunger-beats-tenure/, `${route}: must not point hreflang at the noindex republication`);
  assert.match(html, /hreflang="x-default" href="https:\/\/luffyliu\.com\/blog\/hunger-beats-tenure\/"/);
  assert.match(html, /href="https:\/\/luffyliu\.com\/en\/blog\/hunger-beats-tenure\/" data-language="en"/, `${route}: language switch still offers English`);
}
assert.doesNotMatch(await fs.readFile(path.join(OUT, 'llms.txt'), 'utf8'), /hunger-beats-tenure/);
results.push('noindex republication outside sitemap/hreflang');

// ── 3. AVIF/WebP <picture> delivery ───────────────────────────────────────────────────────────
const siteCss = await fs.readFile(path.join(ROOT, 'assets/css/site.css'), 'utf8');
assert.match(siteCss, /picture\s*\{\s*display:\s*contents;\s*\}/, 'site.css must keep <picture> layout-transparent');
assert.match(siteCss, /picture\s*>\s*source\s*\{\s*display:\s*none;\s*\}/, 'site.css must hide <source> so it never becomes a flex/grid item');
for (const name of await fs.readdir(path.join(ROOT, 'assets/css'))) {
  if (!name.endsWith('.css') || name.startsWith('stylesheet.')) continue;
  const css = (await fs.readFile(path.join(ROOT, 'assets/css', name), 'utf8')).replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [, selectorList] of css.matchAll(/([^{}]+)\{/g)) {
    const selectors = selectorList.split(',').map((item) => item.trim().replace(/\s+/g, ' '));
    for (const selector of selectors.filter((item) => />\s*img\b/.test(item) && !/picture\s*>\s*img/.test(item))) {
      const twin = selector.replace(/>\s*img\b/, '> picture > img');
      assert.ok(selectors.includes(twin), `${name}: "${selector}" needs a "${twin}" twin for <picture>-wrapped images`);
    }
  }
}
const sizeOf = async (src) => (await fs.stat(path.join(OUT, decodeURI(src).slice(1)))).size;
let pictures = 0;
let images = 0;
let originalBytes = 0;
let avifBytes = 0;
const seen = new Set();
for (const [route, html] of pages) {
  for (const [img] of html.matchAll(/<img\b[^>]*>/gi)) {
    images++;
    assert.notEqual(attr(img, 'alt'), undefined, `${route}: missing alt on ${img}`);
    for (const axis of ['width', 'height']) {
      assert.match(attr(img, axis) || '', /^[1-9]\d*$/, `${route}: invalid ${axis} on ${img}`);
    }
  }
  const usesSiteCss = /href="\/assets\/css\/site\.[a-f0-9]{16}\.css"/.test(html);
  assert.ok(!/<picture>\s*<picture>/.test(html), `${route}: nested <picture>`);
  for (const [whole, sources, img] of html.matchAll(/<picture>((?:<source [^>]*>)+)(<img\b[^>]*>)<\/picture>/g)) {
    pictures++;
    assert.ok(usesSiteCss, `${route}: <picture> on a page without site.css`);
    const src = attr(img, 'src');
    assert.match(src, /\.(?:png|jpe?g)$/i, `${route}: <img> inside <picture> must keep the raster fallback`);
    assert.ok(attr(img, 'alt') !== undefined, `${route}: <img> lost its alt attribute`);
    const types = [...sources.matchAll(/<source type="image\/(avif|webp)" srcset="([^"]+)">/g)];
    assert.ok(types.length >= 1 && types[0][1] === 'avif', `${route}: AVIF must be offered first (${whole.slice(0, 120)})`);
    for (const [, format, srcset] of types) {
      assert.equal(srcset, src.replace(/\.(?:png|jpe?g)$/i, `.${format}`), `${route}: ${format} sibling name`);
      assert.ok(await sizeOf(srcset) < await sizeOf(src), `${route}: ${srcset} is not smaller than ${src}`);
    }
    if (!seen.has(src)) {
      seen.add(src);
      originalBytes += await sizeOf(src);
      avifBytes += await sizeOf(types[0][2]);
    }
  }
  if (usesSiteCss) {
    for (const [img, src] of html.matchAll(/<img\b[^>]*\ssrc="(\/[^"?#]+\.(?:png|jpe?g))"[^>]*>/g)) {
      const index = html.indexOf(img);
      const wrapped = /<source [^>]*>$/.test(html.slice(Math.max(0, index - 300), index));
      if (!wrapped && await sizeOf(src) >= 64 * 1024) assert.fail(`${route}: large image ${src} is served without AVIF/WebP`);
    }
  }
  assert.ok((html.match(/fetchpriority="high"/g) || []).length <= 1, `${route}: more than one high-priority image`);
}
assert.ok(pictures > 0 && originalBytes > 0);
assert.ok(avifBytes / originalBytes < 0.3, `AVIF must cut referenced image bytes by >70% (got ${(100 * avifBytes / originalBytes).toFixed(1)}%)`);
for (const prefix of LOCALE_PREFIXES) {
  const html = page(`${prefix}/blog/ai-org-agent-platform/`);
  const cover = html.match(/<figure class="article-cover"><picture>(?:<source [^>]*>)+(<img [^>]*>)<\/picture><\/figure>/)?.[1];
  assert.ok(cover, `${prefix}: article cover must be served through <picture>`);
  assert.match(cover, /fetchpriority="high"/, `${prefix}: LCP cover needs fetchpriority="high"`);
  assert.match(cover, /width="1410" height="600"/, `${prefix}: LCP cover needs intrinsic size`);
  assert.ok(await sizeOf(attr(cover, 'src').replace(/\.png$/, '.avif')) <= 200 * 1024, `${prefix}: AVIF cover must stay ≤ 200 KB`);
  for (const [figure] of html.matchAll(/<div class="prose-figure-frame">(?:<picture>(?:<source [^>]*>)+)?<img [^>]*>/g)) assert.match(figure, /loading="lazy" decoding="async"/, `${prefix}: body figures must be lazy`);
}
assert.match(page('/blog/'), /<div class="listing-lead">[\s\S]*?<img [^>]*loading="eager" fetchpriority="high"/, 'blog listing lead cover is high priority');
assert.match(page('/blog/'), /<div class="content-grid">[\s\S]*?<img [^>]*loading="lazy" decoding="async"/, 'blog listing grid covers are lazy');
assert.match(page('/luffy-video-download-helper/'), /videos\.png" width="440" height="634" alt="[^"]*" fetchpriority="high"/);
results.push(`${images} sized images, ${pictures} <picture> tags, ${seen.size} images, ${(originalBytes / 1048576).toFixed(2)} MiB → AVIF ${(avifBytes / 1048576).toFixed(2)} MiB`);

// ── 4. robots.txt ────────────────────────────────────────────────────────────────────────────
const robots = await fs.readFile(path.join(OUT, 'robots.txt'), 'utf8');
const groups = new Map();
let agents = [];
let inRules = false;
for (const line of robots.split('\n').map((item) => item.replace(/#.*/, '').trim()).filter(Boolean)) {
  const [field, ...rest] = line.split(':');
  const value = rest.join(':').trim();
  if (/^user-agent$/i.test(field)) { if (inRules) { agents = []; inRules = false; } agents.push(value.toLowerCase()); for (const agent of agents) groups.set(agent, groups.get(agent) || []); }
  else if (/^(?:allow|disallow)$/i.test(field)) { inRules = true; for (const agent of agents) groups.get(agent).push(`${field.toLowerCase()}:${value}`); }
}
for (const agent of ['*', 'oai-searchbot', 'claude-searchbot', 'perplexitybot', 'gptbot', 'claudebot', 'google-extended', 'applebot-extended', 'ccbot', 'googlebot', 'bingbot', 'baiduspider']) {
  assert.deepEqual(groups.get(agent), ['allow:/'], `robots.txt must explicitly allow ${agent}`);
}
assert.ok([...groups.values()].flat().every((rule) => rule === 'allow:/'), 'robots.txt must not disallow anything');
assert.match(robots, /^Sitemap: https:\/\/luffyliu\.com\/sitemap\.xml$/m);
results.push(`robots.txt with ${groups.size} explicit groups`);

// ── 5. IndexNow automation, zoned dates, title lengths ───────────────────────────────────────
assert.equal((await fs.readFile(path.join(OUT, `${INDEXNOW_KEY}.txt`), 'utf8')).trim(), INDEXNOW_KEY, 'IndexNow key file must be deployed');
assert.ok(sitemapUrls.length > 500 && sitemapUrls.every((url) => url.startsWith(`${SITE}/`)), 'IndexNow reads every sitemap URL');
for (const prefix of LOCALE_PREFIXES) assert.ok(sitemapUrls.includes(`${SITE}${prefix}/blog/ai-org-agent-platform/`));
const [payload, ...extra] = buildPayloads(sitemapUrls);
assert.equal(extra.length, 0);
assert.deepEqual({ host: payload.host, key: payload.key, keyLocation: payload.keyLocation, count: payload.urlList.length }, { host: 'luffyliu.com', key: INDEXNOW_KEY, keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`, count: sitemapUrls.length });
const workflow = await fs.readFile(path.join(ROOT, '.github/workflows/pages.yml'), 'utf8');
const indexnowJob = workflow.slice(workflow.indexOf('\n  indexnow:'));
assert.ok(workflow.indexOf('\n  indexnow:') > workflow.indexOf('\n  deploy:'), 'IndexNow job must be defined after deploy');
for (const needle of ['needs: deploy', 'continue-on-error: true', 'actions/download-artifact', 'actions/cache', '--prev-state', '--save-state', 'node scripts/submit-indexnow.mjs']) assert.ok(indexnowJob.includes(needle), `IndexNow job is missing ${needle}`);
assert.equal((indexnowJob.match(/continue-on-error:/g) || []).length, 1, 'IndexNow: continue-on-error only at job level, so failures stay visible');
assert.match(indexnowJob, /^    continue-on-error: true$/m, 'IndexNow: continue-on-error must be set on the job');
assert.match(workflow, /workflow_dispatch:\s*\n\s*inputs:\s*\n\s*indexnow_full:/, 'manual runs can force a full IndexNow submission');
// Incremental mode: only new, re-dated or removed URLs; nothing when unchanged.
const currentEntries = await collectSitemapEntries(path.join(OUT, 'sitemap.xml'));
assert.equal(currentEntries.size, sitemapUrls.length);
assert.ok(!currentEntries.has(`${SITE}/support/`));
const primaryLinks = html => [...html.matchAll(/<a\b[^>]*\bwork-card-primary-hit\b[^>]*>/g)]
  .map(([tag]) => new URL(attr(tag, 'href'), SITE).href);
for (const prefix of LOCALE_PREFIXES) {
  const route = `${prefix}/works/`;
  const html = page(route);
  const graph = graphOf(html);
  const list = graph.find(node => node['@type'] === 'ItemList');
  const collection = graph.find(node => node['@type'] === 'CollectionPage');
  assert.equal(currentEntries.get(SITE + route), '2026-12-18');
  assert.match(html, /href="\/assets\/css\/works\.[a-f0-9]{16}\.css"/);
  assert.match(html, /<meta name="description" content="[^"]{1,155}">/);
  assert.equal(html.match(/rel="alternate" hreflang=/g)?.length, 7);
  assert.equal(collection.mainEntity['@id'], SITE + route + '#list');
  assert.equal(list['@id'], collection.mainEntity['@id']);
  assert.equal(graph.find(node => node['@type'] === 'BreadcrumbList').itemListElement.at(-1).item, SITE + route);
  const fallback = ['', '/zh-tw'].includes(prefix) ? '' : '/en';
  const targets = [
    `${prefix}/layq/`, `/promo-style-library${fallback}/`, `${fallback}/fanfan-cards/`,
    `${fallback}/luffy-video-download-helper/`, `${prefix}/product-advisory-council/`,
    `${prefix}/tutorials/prompt-engineering/`
  ].map(path => SITE + path);
  assert.deepEqual(primaryLinks(html), targets, `${route}: work card destinations`);
  assert.deepEqual(primaryLinks(page(prefix + '/')).sort(), targets.slice(0, 5).sort(), `${route}: home card destinations`);
  assert.deepEqual(list.itemListElement.map((item, index) => {
    assert.ok(item.name && item['@type'] === 'ListItem' && item.position === index + 1);
    return item.url;
  }), targets, `${route}: ItemList must match the visible cards`);
}
for (const [file, route] of [['llms.txt', '/en/works/'], ['llms-zh.txt', '/works/'], ['llms-full.txt', '/about/'], ['llms-full.txt', '/en/about/']]) {
  assert.ok((await fs.readFile(path.join(OUT, file), 'utf8')).includes(`${SITE}${route}`));
}
const llmsFull = await fs.readFile(path.join(OUT, 'llms-full.txt'), 'utf8');
assert.ok(llmsFull.includes('ai-org-agent-platform') && llmsFull.includes('enterprise-ai-four-stages'), 'llms-full.txt must include core AI articles');
assert.ok(/free/i.test(llmsFull) && !/\$9\b|\$19\b/.test(llmsFull), 'llms-full.txt must reflect free LayQ pricing');
for (const prefix of LOCALE_PREFIXES) {
  const route = `${prefix}/about/`;
  const html = page(route);
  const graph = graphOf(html);
  assert.ok(graph.some((node) => node['@type'] === 'ProfilePage' && isPersonRef(node.mainEntity)), `${route}: ProfilePage must reference #person`);
  assert.equal(currentEntries.get(SITE + route), '2026-12-25', `${route}: missing or stale lastmod`);
  assert.match(html, /rel="alternate" hreflang=/);
  assert.equal(html.match(/rel="alternate" hreflang=/g)?.length, 7, `${route}: expected 7 hreflang alternates`);
  assert.equal(currentEntries.get(`${SITE}${prefix}/layq/`), '2026-12-25', `${prefix}/layq/: expected updated lastmod`);
}
results.push('six works collections, six about pages, llms-full.txt and matching home links');
for (const route of [...workRoutes, ...privacyRoutes, ...LOCALE_PREFIXES.map(prefix => `${prefix}/product-advisory-council/`), ...homeRoutes]) {
  assert.ok(currentEntries.get(SITE + route) >= '2026-12-18', `${route}: missing or stale lastmod`);
}
assert.ok([...currentEntries.values()].every((lastmod) => /^\d{4}-\d{2}-\d{2}$/.test(lastmod)), 'every sitemap URL needs a lastmod');
assert.deepEqual(diffEntries(new Map(currentEntries), currentEntries).urls, [], 'unchanged sitemap submits nothing');
const [firstUrl, secondUrl] = currentEntries.keys();
const previous = new Map(currentEntries);
previous.set(firstUrl, '2000-01-01');
previous.delete(secondUrl);
previous.set(`${SITE}/removed-page/`, '2026-01-01');
assert.deepEqual(diffEntries(previous, currentEntries), { changed: [firstUrl, secondUrl], removed: [`${SITE}/removed-page/`], urls: [firstUrl, secondUrl, `${SITE}/removed-page/`] });
assert.throws(() => shardSource(path.join(OUT, 'sitemap.xml'), 'https://evil.example/sitemaps/x.xml'), /outside/);
assert.throws(() => shardSource(path.join(OUT, 'sitemap.xml'), `${SITE}/sitemaps/..%2f..%2f..%2fetc%2fpasswd`), /escapes/);
assert.throws(() => shardSource('https://evil.example/sitemap.xml', `${SITE}/sitemaps/x.xml`), /outside/);
assert.match(workflow, /name: indexnow-sitemap[\s\S]*?_site\/sitemap\.xml[\s\S]*?_site\/sitemaps\//, 'build job must hand the deployed sitemap to the IndexNow job');
assert.doesNotMatch(await fs.readFile(path.join(ROOT, 'scripts/submit-indexnow.sh'), 'utf8'), /enterprise-ai-four-stages/, 'local IndexNow script must not keep a static URL list');

let dates = 0;
for (const [route, html] of pages) {
  for (const node of graphOf(html).flatMap(ldNodes)) {
    for (const key of ['datePublished', 'dateModified', 'dateCreated', 'uploadDate']) {
      if (node[key] === undefined) continue;
      assert.match(node[key], ZONED_DATE, `${route}: JSON-LD ${key} must carry +08:00`);
      dates++;
    }
  }
  for (const [, value] of html.matchAll(/<meta property="article:(?:published|modified)_time" content="([^"]+)">/g)) assert.match(value, ZONED_DATE, `${route}: article time must carry +08:00`);
  for (const [, value] of html.matchAll(/<time\b[^>]*\sdatetime="([^"]+)"/g)) assert.match(value, ZONED_DATE, `${route}: <time datetime> must carry +08:00`);
  if (/<meta name="robots" content="[^"]*noindex/.test(html) || /http-equiv="?refresh/i.test(html)) continue;
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] || '';
  const limit = /^(?:zh|ja|ko)/i.test(html.match(/<html[^>]+lang="([^"]+)"/)?.[1] || '') ? 60 : 65;
  assert.ok(title.length <= limit, `${route}: title is ${title.length} characters (limit ${limit})`);
}
assert.ok(dates >= 168, `expected zoned dates on every article (got ${dates})`);
results.push(`IndexNow payload of ${sitemapUrls.length} URLs, ${dates} zoned JSON-LD dates`);

// ── 6. Optional private denylist (terms are injected at runtime, never stored in the repo) ─────
// PRIVACY_DENYLIST="term-a,term-b" or one term per line in the untracked .privacy-denylist file.
// Failures name only the matching file, never the pattern or the term.
const denylistSource = process.env.PRIVACY_DENYLIST ?? await fs.readFile(path.join(ROOT, '.privacy-denylist'), 'utf8').catch(() => '');
const denylist = denylistSource.split(/[\n,]/).map((term) => term.trim()).filter((term) => term && !term.startsWith('#'));
if (!denylist.length) {
  console.log('Privacy denylist: not configured (set PRIVACY_DENYLIST or .privacy-denylist); skipping the private term scan.');
  results.push('private denylist scan skipped');
} else {
  const forbiddenRe = new RegExp(denylist.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'iu');
  let scanned = 0;
  for (const file of files) {
    let text;
    if (/\.(?:html|xml|txt|json|js|mjs|css|webmanifest|svg)$/i.test(file)) text = await fs.readFile(file, 'utf8');
    else if (file.endsWith('.pf_fragment') || file.endsWith('.pf_meta') || file.endsWith('.pf_index')) text = gunzipSync(await fs.readFile(file)).toString('utf8');
    else continue;
    scanned++;
    if (forbiddenRe.test(text)) assert.fail(`${path.relative(OUT, file)} matched privacy denylist`);
  }
  results.push(`private denylist scan of ${scanned} files (${denylist.length} term(s))`);
}

console.log(`SEO & GEO guard rails passed: ${results.join('; ')}.`);
