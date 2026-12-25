// Downloads card images from Wikimedia Commons and records their credits.
//
//   node scripts/fetch-images.mjs                 download everything listed in scripts/images.json
//   node scripts/fetch-images.mjs --find "query"  list candidate files for a search (to choose from)
//   node scripts/fetch-images.mjs --find scripts/queries.json   the same for every card
//
// scripts/images.json maps a card id to a Commons file title, e.g. { "amber": "File:Amber.jpg" }.
// Images are resized to 1080 px wide JPEGs in public/images/<module>/<id>.jpg, and credits
// (author, license, source page) go to src/data/<module>-images.json.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'EducationalCourseImageFetcher/1.0 (static educational site build script)';
const MODULE = 'prologue';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Polite fetch: one request at a time, pause between requests, back off on 429/5xx.
async function get(url) {
  for (let attempt = 0; attempt < 7; attempt++) {
    await sleep(3000);
    const res = await fetch(url, { headers: { 'User-Agent': UA, 'Api-User-Agent': UA } });
    if (res.ok) return res;
    if (res.status !== 429 && res.status < 500) throw new Error(`${res.status} for ${url}`);
    const wait = Math.max(Number(res.headers.get('retry-after')) || 0, 10 * 2 ** attempt);
    console.error(`  …${res.status}, waiting ${wait}s`);
    await sleep(wait * 1000);
  }
  throw new Error(`gave up on ${url}`);
}

async function api(params) {
  const url = `${API}?${new URLSearchParams({ format: 'json', formatversion: '2', ...params })}`;
  return (await get(url)).json();
}

const strip = (html = '') =>
  html.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/\s+/g, ' ').trim();

function credit(page) {
  const ii = page.imageinfo[0];
  const m = ii.extmetadata ?? {};
  return {
    title: strip(m.ObjectName?.value) || page.title.replace(/^File:/, '').replace(/\.\w+$/, ''),
    author: strip(m.Artist?.value) || 'Unknown',
    license: strip(m.LicenseShortName?.value) || 'See source',
    licenseUrl: m.LicenseUrl?.value,
    page: ii.descriptionurl,
  };
}

const infoParams = { prop: 'imageinfo', iiprop: 'url|size|extmetadata|mime', iiurlwidth: '1080' };

async function find(q) {
  const data = await api({ action: 'query', generator: 'search', gsrnamespace: '6', gsrsearch: q, gsrlimit: '12', ...infoParams });
  const pages = (data.query?.pages ?? []).sort((a, b) => a.index - b.index);
  for (const p of pages) {
    const ii = p.imageinfo?.[0];
    if (!ii || !/image\/(jpeg|png|webp|tiff|gif)/.test(ii.mime)) continue;
    const c = credit(p);
    const desc = strip(ii.extmetadata?.ImageDescription?.value).slice(0, 160);
    console.log(`${p.title}\n   ${ii.width}x${ii.height} · ${c.license} · ${c.author.slice(0, 60)}\n   ${desc}`);
  }
}

if (process.argv[2] === '--find') {
  // --find "query" or --find queries.json ({ "id": "query", ... })
  const arg = process.argv.slice(3).join(' ');
  const queries = arg.endsWith('.json') ? JSON.parse(await fs.readFile(arg, 'utf8')) : { search: arg };
  for (const [id, q] of Object.entries(queries)) {
    console.log(`=== ${id}: ${q}`);
    await find(q);
  }
  process.exit(0);
}

const manifest = JSON.parse(await fs.readFile(path.join(root, 'scripts/images.json'), 'utf8').catch(() => '{}'));
if (!Object.keys(manifest).length) {
  console.log('scripts/images.json is empty: nothing to download.');
  process.exit(0);
}
const outDir = path.join(root, 'public/images', MODULE);
await fs.mkdir(outDir, { recursive: true });
const creditsFile = path.join(root, `src/data/${MODULE}-images.json`);
const credits = JSON.parse(await fs.readFile(creditsFile, 'utf8').catch(() => '{}'));
for (const [id, title] of Object.entries(manifest)) {
  if (credits[id]?.file === title) continue; // already downloaded
  const data = await api({ action: 'query', titles: title, ...infoParams });
  const page = data.query.pages[0];
  if (!page?.imageinfo) {
    console.error(`✗ ${id}: ${title} not found`);
    continue;
  }
  const ii = page.imageinfo[0];
  const res = await get(ii.thumburl || ii.url);
  const buf = Buffer.from(await res.arrayBuffer());
  const file = `${id}.jpg`;
  await sharp(buf).flatten({ background: '#ffffff' }).resize({ width: 1080, withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(outDir, file));
  credits[id] = { src: `images/${MODULE}/${file}`, file: title, ...credit(page) };
  console.log(`✓ ${id}: ${title}`);
}
await fs.writeFile(creditsFile, JSON.stringify(credits, null, 2) + '\n');
console.log(`Saved ${Object.keys(credits).length} credits.`);
