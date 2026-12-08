import { createHash } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';

const digest = contents => createHash('sha256').update(contents).digest('hex').slice(0, 16);
// Same-directory specifiers: import("./a.js"), from './a.js', import "./a.js", import(`./a.js?retry=1`)
const LOCAL_IMPORT = /(\bfrom\s*|\bimport\s*\(\s*|\bimport\s*)(['"`])\.\/([^'"`?#/]+\.js)(?=\2|\?)/g;

// Content-hashed copies of CSS and JS, so a CDN can never serve a stale file for new HTML.
// Hashed files sit beside their sources so relative URLs still resolve; the sources stay for old links.
export async function fingerprintStylesheets(out) {
  const files = [];
  async function walk(dir) {
    for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) await walk(file);
      else if (entry.isFile()) files.push(file);
    }
  }
  await walk(out);
  const versions = new Map();
  const scripts = new Map(); // file name -> source path
  for (const file of files) {
    const relative = path.relative(out, file).split(path.sep).join('/');
    if (/^assets\/js\/[^/]+\.js$/.test(relative)) scripts.set(path.basename(file), file);
    if (!/^assets\/css\/[^/]+\.css$/.test(relative)) continue;
    const contents = await fs.readFile(file);
    const versioned = relative.replace(/\.css$/, `.${digest(contents)}.css`);
    await fs.writeFile(path.join(out, versioned), contents);
    versions.set(`/${relative}`, `/${versioned}`);
  }

  // Dependencies first: a module is hashed after its imports point at hashed names, so changing a
  // child also changes every parent's URL.
  const hashed = new Map(); // file name -> hashed file name
  async function fingerprintScript(name, chain) {
    if (hashed.has(name)) return;
    if (chain.includes(name)) throw new Error(`Circular JS import: ${[...chain, name].join(' -> ')}`);
    const file = scripts.get(name);
    const source = await fs.readFile(file, 'utf8');
    for (const [, , , child] of source.matchAll(LOCAL_IMPORT)) {
      if (scripts.has(child)) await fingerprintScript(child, [...chain, name]);
    }
    const contents = source.replace(LOCAL_IMPORT, (match, lead, quote, child) =>
      hashed.has(child) ? `${lead}${quote}./${hashed.get(child)}` : match);
    const versioned = name.replace(/\.js$/, `.${digest(contents)}.js`);
    await fs.writeFile(path.join(path.dirname(file), versioned), contents);
    if (contents !== source) await fs.writeFile(file, contents);
    hashed.set(name, versioned);
    versions.set(`/assets/js/${name}`, `/assets/js/${versioned}`);
  }
  for (const name of [...scripts.keys()].sort()) await fingerprintScript(name, []);

  for (const file of files.filter(file => file.endsWith('.html'))) {
    const html = await fs.readFile(file, 'utf8');
    const updated = html.replace(/\b(href|src)=(['"])(\/assets\/(?:css\/[^'"?#]+\.css|js\/[^'"?#]+\.js))(?:\?[^'"#]*)?(?:#[^'"]*)?\2/g,
      (match, attribute, quote, url) => versions.has(url) ? `${attribute}=${quote}${versions.get(url)}${quote}` : match);
    if (updated !== html) await fs.writeFile(file, updated);
  }
}
