import assert from 'node:assert/strict';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fingerprintStylesheets } from './lib/stylesheets.mjs';
const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'site-css-'));
const html = '<link rel="stylesheet" href="/assets/css/homepage.css?v=old">';
try {
  await fs.mkdir(path.join(temp, 'assets/css'), {recursive:true});
  await fs.mkdir(path.join(temp, 'en'), {recursive:true});
  async function build(css) {
    // Fresh build artifact, matching build.mjs's clean-first lifecycle.
    for(const file of await fs.readdir(path.join(temp,'assets/css'))) await fs.unlink(path.join(temp,'assets/css',file));
    await fs.writeFile(path.join(temp,'assets/css/homepage.css'),css);
    for(const route of ['index.html','en/index.html']) await fs.writeFile(path.join(temp,route),html);
    await fingerprintStylesheets(temp);
    const result=await fs.readFile(path.join(temp,'index.html'),'utf8');
    assert.equal(await fs.readFile(path.join(temp,'en/index.html'),'utf8'),result);
    const url=result.match(/href="([^"]+)"/)[1];
    assert.match(url,/homepage\.[a-f0-9]{16}\.css$/);
    assert.equal(await fs.readFile(path.join(temp,url.slice(1)),'utf8'),css);
    return url;
  }
  const before=await build('img{display:block}');
  assert.equal(await build('img{display:block}'),before);
  assert.notEqual(await build('.council-home-portraits{display:grid}'),before);
  console.log('CSS cache regression: content changes produce new URLs across locales; unchanged content stays stable.');

  const page='<script type="module" src="/assets/js/motion.js?v=old"></script><script src=\'/assets/js/qr.js#x\'></script>';
  const read=file=>fs.readFile(path.join(temp,file),'utf8');
  async function buildScripts(qr) {
    await fs.rm(path.join(temp,'assets/js'),{recursive:true,force:true});
    await fs.mkdir(path.join(temp,'assets/js'),{recursive:true});
    // motion.js sorts before qr.js, so this also covers dependency-first ordering.
    await fs.writeFile(path.join(temp,'assets/js/motion.js'),'import a from "./qr.js"; import b from \'./qr.js\'; import "./qr.js"; import("./qr.js"); import(`./qr.js?retry=${n}`); import("/pagefind/pagefind.js");');
    await fs.writeFile(path.join(temp,'assets/js/qr.js'),qr);
    for(const route of ['index.html','en/index.html']) await fs.writeFile(path.join(temp,route),page);
    await fingerprintStylesheets(temp);
    const result=await read('index.html');
    assert.equal(await read('en/index.html'),result);
    const [motionUrl,qrUrl]=[...result.matchAll(/src=["']([^"']+)["']/g)].map(match=>match[1]);
    assert.match(motionUrl,/^\/assets\/js\/motion\.[a-f0-9]{16}\.js$/);
    assert.match(qrUrl,/^\/assets\/js\/qr\.[a-f0-9]{16}\.js$/);
    assert.equal(await read(qrUrl.slice(1)),qr);
    const motion=await read(motionUrl.slice(1));
    assert.equal(motion.split(`./${path.basename(qrUrl)}`).length-1,5,'every local import points at the hashed child');
    assert.ok(!motion.includes('./qr.js')&&motion.includes('import("/pagefind/pagefind.js")'));
    assert.equal(await read('assets/js/motion.js'),motion,'unhashed fallback also imports the hashed child');
    assert.equal(await read('assets/js/qr.js'),qr,'unhashed sources are kept');
    return {motionUrl,qrUrl};
  }
  const first=await buildScripts('export default 1');
  assert.deepEqual(await buildScripts('export default 1'),first);
  const next=await buildScripts('export default 2');
  assert.notEqual(next.qrUrl,first.qrUrl);
  assert.notEqual(next.motionUrl,first.motionUrl,'a child change must change the parent URL');
  console.log('JS cache regression: HTML and local imports use hashed URLs; child changes cascade to parents.');
} finally { await fs.rm(temp,{recursive:true,force:true}); }
