import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { gunzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import { createQrMatrix } from "../assets/js/qr.js";
import { SHARE_LOCALES } from "./lib/social-share.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.resolve(process.env.OUT_DIR || path.join(ROOT, "_site"));

// This matrix was decoded back to the exact URL by Apple Vision; re-scan before updating the hash.
const verified = createQrMatrix("https://luffyliu.com/blog/ai-org-agent-platform/");
assert.equal(createHash("sha256").update(verified.modules.map((row) => row.map(Number).join("")).join("\n")).digest("hex"), "b1bf6f89ac8c62fa3a237dd0800beb601758ecee2f9345f2d2d837ebe5f05a7e");

const walk = async (dir) => (await Promise.all((await fs.readdir(dir, { withFileTypes: true })).map((entry) => entry.isDirectory() ? walk(path.join(dir, entry.name)) : path.join(dir, entry.name)))).flat();
let pages = 0;
for (const file of (await walk(OUT)).filter((name) => name.endsWith(".html"))) {
  const html = await fs.readFile(file, "utf8");
  const article = html.match(/<article class="prose"[\s\S]*?<\/article>/)?.[0];
  if (!article) continue;
  pages++;
  const locale = html.match(/<html lang="([^"]+)"/)[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)[1];
  assert.equal(article.split('class="article-share-bar"').length, 2, `${file}: exactly one share bar`);
  const bar = article.slice(article.indexOf('<div class="article-share-bar"'));
  const actions = bar.slice(0, bar.indexOf("</div></div>"));
  assert.match(actions, /^<div[^>]+data-pagefind-ignore>/, `${file}: share bar must be hidden from Pagefind`);
  assert.deepEqual([...actions.matchAll(/data-share="([a-z]+)"/g)].map((match) => match[1]), SHARE_LOCALES[locale].items, `${file}: platforms`);
  for (const [anchor] of actions.matchAll(/<a [^>]+>/g)) {
    assert.ok(anchor.includes(encodeURIComponent(canonical)), `${file}: share link must carry the canonical URL`);
    assert.ok(anchor.includes('target="_blank" rel="noopener noreferrer"'), `${file}: external link attributes`);
  }
  for (const later of ['class="series-pagination"', 'class="post-dossier-wrap"', 'class="author-card"']) {
    if (article.includes(later)) assert.ok(article.indexOf(later) > article.indexOf('class="article-share-bar"'), `${file}: share bar must precede ${later}`);
  }
  if (actions.includes("data-share-wechat")) {
    createQrMatrix(canonical); // throws if the URL outgrows version 10
    const cover = actions.match(/data-share-cover="([^"]+)"/)?.[1];
    const weibo = new URL(actions.match(/href="(https:\/\/service\.weibo\.com[^"]+)"/)[1].replaceAll("&amp;", "&"));
    assert.equal(weibo.searchParams.get("pic"), cover ? `https://luffyliu.com${cover}` : null, `${file}: weibo pic must match the cover`);
    if (cover) await fs.access(path.join(OUT, cover));
    assert.match(actions, /data-share-xhs[^>]+data-share-desc="[^"]+"/, `${file}: xiaohongshu note needs the description`);
  }
}
assert.ok(pages > 0, "no article pages found");

const fragments = (await walk(path.join(OUT, "pagefind"))).filter((name) => name.endsWith(".pf_fragment"));
for (const file of fragments) {
  const text = gunzipSync(await fs.readFile(file)).toString("utf8");
  for (const { article, tutorial } of Object.values(SHARE_LOCALES)) {
    assert.ok(!text.includes(article) && !text.includes(tutorial), `${file}: share bar text leaked into the search index`);
  }
}
console.log(`Social share: ${pages} article pages and ${fragments.length} search fragments passed; offline QR matrix unchanged.`);
