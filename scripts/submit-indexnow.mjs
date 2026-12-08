// Batch-submit luffyliu.com URLs to IndexNow (https://www.indexnow.org/documentation).
//
//   node scripts/submit-indexnow.mjs                      # every URL in _site/sitemap.xml (run `npm run build` first)
//   node scripts/submit-indexnow.mjs --prev-state s.json --save-state s.json
//                                                         # only new, re-dated (lastmod) or removed URLs since s.json
//   node scripts/submit-indexnow.mjs --full ...           # ignore --prev-state and submit everything
//   node scripts/submit-indexnow.mjs --sitemap https://luffyliu.com/sitemap.xml
//   node scripts/submit-indexnow.mjs https://luffyliu.com/blog/   # only the given site URLs
//   node scripts/submit-indexnow.mjs --dry-run            # print what would be sent; send nothing, save nothing
//
// CI runs this after GitHub Pages deploys with the deployed sitemap and a cached state file. Only
// Node built-ins are used so the CI job needs no `npm ci`.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const SITE_URL = (process.env.SITE_URL || 'https://luffyliu.com').replace(/\/$/, '');
export const INDEXNOW_KEY = process.env.INDEXNOW_KEY || 'f12ccf366cb74427b4136826edc61235';
const SITE_ORIGIN = new URL(SITE_URL).origin;
const KEY_LOCATION = process.env.KEY_LOCATION || `${SITE_URL}/${INDEXNOW_KEY}.txt`;
const ENDPOINT = process.env.INDEXNOW_ENDPOINT || 'https://api.indexnow.org/indexnow';
const BATCH_SIZE = 10_000; // protocol maximum per request
const FETCH_TIMEOUT_MS = 15_000;
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const unescapeXml = (value) => value.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&apos;', "'").replaceAll('&amp;', '&');
const locs = (xml) => [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((match) => unescapeXml(match[1]));
const isRemote = (source) => /^https?:\/\//i.test(source);

async function readSource(source) {
  if (!isRemote(source)) return fs.readFile(source, 'utf8');
  if (new URL(source).origin !== SITE_ORIGIN) throw new Error(`Refusing to read a sitemap outside ${SITE_ORIGIN}: ${source}`);
  const response = await fetch(source, { headers: { 'user-agent': 'luffyliu-indexnow/1.0' }, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
  if (!response.ok) throw new Error(`GET ${source} → HTTP ${response.status}`);
  return response.text();
}

// Shards must live on the site's own origin. A local sitemap index resolves shard URLs inside the
// index's directory, so CI reads exactly the sitemap that was just deployed, never a path outside it.
export function shardSource(indexSource, shardUrl) {
  const url = new URL(shardUrl);
  if (url.origin !== SITE_ORIGIN) throw new Error(`Sitemap shard outside ${SITE_ORIGIN}: ${shardUrl}`);
  if (isRemote(indexSource)) {
    if (new URL(indexSource).origin !== SITE_ORIGIN) throw new Error(`Sitemap index outside ${SITE_ORIGIN}: ${indexSource}`);
    return url.href;
  }
  const base = path.resolve(path.dirname(indexSource));
  const target = path.resolve(base, `.${decodeURIComponent(url.pathname)}`);
  if (target !== base && !target.startsWith(`${base}${path.sep}`)) throw new Error(`Sitemap shard escapes ${base}: ${shardUrl}`);
  return target;
}

const urlEntries = (xml) => [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => {
  const loc = match[1].match(/<loc>\s*([^<\s]+)\s*<\/loc>/)?.[1];
  const lastmod = match[1].match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/)?.[1] || '';
  return loc ? [unescapeXml(loc), lastmod] : null;
}).filter(Boolean);

// Returns Map<loc, lastmod> for every URL in a sitemap index (or a single urlset).
export async function collectSitemapEntries(source = path.join(ROOT, '_site', 'sitemap.xml')) {
  const xml = await readSource(source);
  const entries = new Map();
  if (/<sitemapindex[\s>]/.test(xml)) {
    for (const shard of locs(xml)) for (const [loc, lastmod] of urlEntries(await readSource(shardSource(source, shard)))) entries.set(loc, lastmod);
  } else if (/<urlset[\s>]/.test(xml)) {
    for (const [loc, lastmod] of urlEntries(xml)) entries.set(loc, lastmod);
  } else {
    throw new Error(`${source} is neither a sitemap index nor a urlset`);
  }
  return entries;
}

export async function collectSitemapUrls(source) {
  return [...(await collectSitemapEntries(source)).keys()];
}

// New URLs, URLs whose lastmod changed, and URLs that disappeared (so engines recrawl the 404).
export function diffEntries(previous, current) {
  const changed = [];
  for (const [loc, lastmod] of current) if (!previous.has(loc) || previous.get(loc) !== lastmod) changed.push(loc);
  const removed = [...previous.keys()].filter((loc) => !current.has(loc));
  return { changed, removed, urls: [...changed, ...removed] };
}

export async function readState(file) {
  const raw = await fs.readFile(file, 'utf8').catch((error) => error.code === 'ENOENT' ? null : Promise.reject(error));
  if (raw === null) return null;
  const data = JSON.parse(raw);
  if (!data || typeof data.urls !== 'object') throw new Error(`${file} is not an IndexNow state file`);
  return new Map(Object.entries(data.urls));
}

export async function writeState(file, entries) {
  await fs.mkdir(path.dirname(path.resolve(file)), { recursive: true });
  const urls = Object.fromEntries([...entries].sort(([a], [b]) => a.localeCompare(b)));
  await fs.writeFile(file, `${JSON.stringify({ version: 1, site: SITE_URL, urls }, null, 2)}\n`);
}

export function assertSiteUrls(urls) {
  for (const url of urls) {
    if (url !== `${SITE_URL}/` && !url.startsWith(`${SITE_URL}/`)) throw new Error(`Refusing to submit URL outside ${SITE_URL}: ${url}`);
  }
  return urls;
}

export function buildPayloads(urls) {
  const host = new URL(SITE_URL).host;
  const payloads = [];
  for (let index = 0; index < urls.length; index += BATCH_SIZE) {
    payloads.push({ host, key: INDEXNOW_KEY, keyLocation: KEY_LOCATION, urlList: urls.slice(index, index + BATCH_SIZE) });
  }
  return payloads;
}

async function submit(payload, attempts = 3) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(30_000)
      });
      const body = (await response.text()).trim().slice(0, 300);
      // 200 OK and 202 Accepted are success; 4xx other than 429 will not improve on retry.
      if (response.status === 200 || response.status === 202) return { status: response.status, body };
      if (attempt >= attempts || (response.status < 500 && response.status !== 429)) throw new Error(`IndexNow HTTP ${response.status}${body ? `: ${body}` : ''}`);
    } catch (error) {
      if (attempt >= attempts || /^IndexNow HTTP 4(?!29)/.test(error.message)) throw error;
      console.warn(`Attempt ${attempt} failed (${error.message}); retrying…`);
    }
    await new Promise((resolve) => setTimeout(resolve, 2_000 * attempt));
  }
}

function parseArgs(argv) {
  const options = { dryRun: false, full: false, sitemap: undefined, prevState: undefined, saveState: undefined, urls: [] };
  const valueFlags = { '--sitemap': 'sitemap', '--prev-state': 'prevState', '--save-state': 'saveState' };
  for (let index = 0; index < argv.length; index++) {
    const arg = argv[index];
    if (arg === '--dry-run') options.dryRun = true;
    else if (arg === '--full') options.full = true;
    else if (valueFlags[arg]) {
      const value = argv[++index];
      if (!value || value.startsWith('--')) throw new Error(`${arg} needs a value`);
      options[valueFlags[arg]] = value;
    } else if (arg.startsWith('--')) throw new Error(`Unknown option ${arg}`);
    else options.urls.push(arg);
  }
  return options;
}

async function main(argv) {
  const options = parseArgs(argv);
  let urls;
  let current = null;
  if (options.urls.length) {
    urls = [...new Set(options.urls)];
  } else {
    current = await collectSitemapEntries(options.sitemap);
    const previous = options.full || !options.prevState ? null : await readState(options.prevState);
    if (previous) {
      const diff = diffEntries(previous, current);
      urls = diff.urls;
      console.log(`IndexNow: incremental against ${options.prevState}: ${diff.changed.length} new/updated, ${diff.removed.length} removed, ${current.size} in sitemap.`);
    } else {
      urls = [...current.keys()];
      console.log(`IndexNow: full submission (${options.full ? '--full' : options.prevState ? 'no previous state' : 'no --prev-state'}), ${current.size} in sitemap.`);
    }
  }
  assertSiteUrls(urls);
  const payloads = buildPayloads(urls);
  const mode = options.dryRun ? ' (dry run: nothing sent, no state saved)' : '';
  console.log(`IndexNow: ${urls.length} URL(s) in ${payloads.length} batch(es) → ${ENDPOINT}${mode}`);
  if (options.dryRun) {
    for (const url of urls.slice(0, 20)) console.log(`  ${url}`);
    if (urls.length > 20) console.log(`  … ${urls.length - 20} more`);
    return;
  }
  for (const [index, payload] of payloads.entries()) {
    const result = await submit(payload);
    console.log(`Batch ${index + 1}/${payloads.length}: HTTP ${result.status}${result.body ? ` ${result.body}` : ''}`);
  }
  if (!urls.length) console.log('IndexNow: no changed URLs; nothing to send.');
  // State only advances after every batch succeeded, so a failed run is retried next deploy.
  if (options.saveState && current) {
    await writeState(options.saveState, current);
    console.log(`IndexNow: saved ${current.size} URL(s) to ${options.saveState}.`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(`IndexNow submission failed: ${error.message}`);
    process.exitCode = 1;
  });
}
