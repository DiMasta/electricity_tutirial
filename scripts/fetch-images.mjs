// Downloads card images from trusted open-licence libraries and records their credits.
//
//   node scripts/fetch-images.mjs                download everything listed in scripts/images.json
//   node scripts/fetch-images.mjs --find "query"  list Wikimedia Commons candidates for a search
//   node scripts/fetch-images.mjs --find scripts/queries.json   the same for every card
//
// scripts/images.json maps a card id to an image, in one of these forms:
//   "File:Amber.jpg"         Wikimedia Commons file title
//   "wellcome:V0002444"      Wellcome Collection image (the id in its iiif.wellcomecollection.org URL)
//   "nasa:PIA01118"          NASA Image and Video Library id
//   "search:electric catfish" the first suitable Wikimedia Commons result for a search
// or a list of these, tried in order until one works (e.g. a Commons file, then a Wellcome fallback).
// Images are resized to 1080 px wide JPEGs in public/images/<module>/<id>.jpg, and credits
// (title, author, licence, source page) go to src/data/<module>-images.json.
// In cloud sessions run with NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const UA = 'EducationalCourseImageFetcher/1.0 (static educational site build script)';
const MODULE = 'prologue';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Polite fetch: one request at a time, a pause between requests, back off on 429/5xx.
async function get(url) {
  for (let attempt = 0; attempt < 5; attempt++) {
    await sleep(800);
    const res = await fetch(url, { headers: { 'User-Agent': UA, 'Api-User-Agent': UA } });
    if (res.ok) return res;
    if (res.status !== 429 && res.status < 500) throw new Error(`${res.status} for ${url}`);
    const wait = Math.max(Number(res.headers.get('retry-after')) || 0, 10 * 2 ** attempt);
    console.error(`  …${res.status}, waiting ${wait}s`);
    globalThis.__retries = (globalThis.__retries ?? 0) + 1;
    await sleep(wait * 1000);
  }
  throw new Error(`gave up on ${url}`);
}
const getJson = async (url) => (await get(url)).json();

const strip = (html = '') => {
  const t = html.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, ' ').trim();
  const half = t.length / 2; // Commons sometimes repeats the author: "Unknown authorUnknown author"
  return Number.isInteger(half) && t.slice(0, half) === t.slice(half) ? t.slice(0, half).trim() : t;
};

// ---------- Sources: each returns { url, credit } ----------

async function commons(title, prefetched) {
  const params = new URLSearchParams({
    action: 'query', format: 'json', formatversion: '2', titles: title,
    prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: '1080',
  });
  const page = prefetched ?? (await getJson(`https://commons.wikimedia.org/w/api.php?${params}`)).query.pages[0];
  if (!page?.imageinfo) throw new Error('not found');
  const ii = page.imageinfo[0];
  const m = ii.extmetadata ?? {};
  return {
    url: ii.thumburl || ii.url,
    credit: {
      title: strip(m.ObjectName?.value) || title.replace(/^File:/, '').replace(/\.\w+$/, ''),
      author: strip(m.Artist?.value) || 'Unknown',
      license: strip(m.LicenseShortName?.value) || 'See source',
      licenseUrl: m.LicenseUrl?.value,
      page: ii.descriptionurl,
      source: 'Wikimedia Commons',
    },
  };
}

const WELLCOME_LICENSES = { pdm: 'Public domain', 'cc-by': 'CC BY 4.0', 'cc-0': 'CC0' };

async function wellcome(iiifId) {
  const d = await getJson(`https://api.wellcomecollection.org/catalogue/v2/images?query=${encodeURIComponent(iiifId)}&include=source.contributors`);
  const r = d.results.find((x) => x.locations[0].url.includes(`/image/${iiifId}/`));
  if (!r) throw new Error('not found');
  const lic = r.locations[0].license ?? {};
  if (!WELLCOME_LICENSES[lic.id]) throw new Error(`licence ${lic.id} is not open`);
  const who = r.source.contributors?.find((c) => c.primary)?.agent?.label?.replace(/[,.]?\s*\d{4}-\d{4}\.?$/, '').replace(/\.$/, '');
  return {
    url: `https://iiif.wellcomecollection.org/image/${iiifId}/full/!1080,1600/0/default.jpg`,
    credit: {
      title: r.source.title,
      author: who ? `${who} · Wellcome Collection` : 'Wellcome Collection',
      license: WELLCOME_LICENSES[lic.id],
      licenseUrl: lic.url,
      page: `https://wellcomecollection.org/works/${r.source.id}`,
      source: 'Wellcome Collection',
    },
  };
}

async function nasa(id) {
  const d = (await getJson(`https://images-api.nasa.gov/search?nasa_id=${encodeURIComponent(id)}`)).collection.items[0]?.data[0];
  if (!d) throw new Error('not found');
  const files = (await getJson(`https://images-api.nasa.gov/asset/${encodeURIComponent(id)}`)).collection.items.map((i) => i.href);
  const pick = files.find((f) => /~large\.jpg$/.test(f)) || files.find((f) => /~orig\.(jpe?g|png)$/i.test(f)) || files.find((f) => /~medium\.jpg$/.test(f));
  if (!pick) throw new Error('no image file');
  return {
    url: pick.replace(/^http:/, 'https:').replace(/ /g, '%20'),
    credit: {
      title: d.title,
      author: d.photographer || d.secondary_creator || `NASA${d.center ? ' / ' + d.center : ''}`,
      license: 'Public domain (NASA)',
      licenseUrl: 'https://www.nasa.gov/nasa-brand-center/images-and-media/',
      page: `https://images.nasa.gov/details/${encodeURIComponent(id)}`,
      source: 'NASA',
    },
  };
}

async function commonsSearch(q) {
  // One request: search results come back with their image URLs and credits.
  const params = new URLSearchParams({
    action: 'query', format: 'json', formatversion: '2', generator: 'search', gsrnamespace: '6',
    gsrsearch: q, gsrlimit: '10', prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '1080',
  });
  // Wikimedia sometimes answers a busy search with an error inside a normal reply: wait and ask again.
  let pages = [];
  for (let attempt = 0; attempt < 4; attempt++) {
    await sleep(4000);
    const data = await getJson(`https://commons.wikimedia.org/w/api.php?${params}`);
    if (data.query) {
      pages = data.query.pages.sort((a, b) => a.index - b.index);
      break;
    }
    const why = data.error ? `${data.error.code}: ${data.error.info}` : `empty reply ${JSON.stringify(data).slice(0, 120)}`;
    if (!data.error && !data.warnings) {
      globalThis.__lastRefusal = why; // genuinely no results, but keep the reply for the log
      break;
    }
    console.error(`  …search refused (${why}), waiting ${20 * (attempt + 1)}s`);
    globalThis.__refusals = (globalThis.__refusals ?? 0) + 1;
    globalThis.__lastRefusal = why;
    await sleep(20000 * (attempt + 1));
  }
  const hit = pages.find((p) => {
    const ii = p.imageinfo?.[0];
    if (!ii || !/image\/(jpeg|png|webp|tiff|svg\+xml)/.test(ii.mime)) return false;
    return ii.mime === 'image/svg+xml' || Math.max(ii.width, ii.height) >= 400;
  });
  if (!hit) throw new Error(`no usable result among ${pages.length}`);
  return commons(hit.title, hit);
}

function resolve(ref) {
  if (ref.startsWith('File:')) return commons(ref);
  if (ref.startsWith('search:')) return commonsSearch(ref.slice(7));
  if (ref.startsWith('wellcome:')) return wellcome(ref.slice(9));
  if (ref.startsWith('nasa:')) return nasa(ref.slice(5));
  throw new Error(`unknown image reference "${ref}"`);
}

// ---------- --find: Commons search ----------

if (process.argv[2] === '--find') {
  const arg = process.argv.slice(3).join(' ');
  const queries = arg.endsWith('.json') ? JSON.parse(await fs.readFile(arg, 'utf8')) : { search: arg };
  for (const [id, q] of Object.entries(queries)) {
    console.log(`=== ${id}: ${q}`);
    const params = new URLSearchParams({
      action: 'query', format: 'json', formatversion: '2', generator: 'search', gsrnamespace: '6',
      gsrsearch: q, gsrlimit: '12', prop: 'imageinfo', iiprop: 'size|extmetadata|mime',
    });
    // Wikimedia sometimes answers a busy search with an error inside a normal reply: wait and ask again.
  let pages = [];
  for (let attempt = 0; attempt < 4; attempt++) {
    await sleep(4000);
    const data = await getJson(`https://commons.wikimedia.org/w/api.php?${params}`);
    if (data.query) {
      pages = data.query.pages.sort((a, b) => a.index - b.index);
      break;
    }
    const why = data.error ? `${data.error.code}: ${data.error.info}` : `empty reply ${JSON.stringify(data).slice(0, 120)}`;
    if (!data.error && !data.warnings) {
      globalThis.__lastRefusal = why; // genuinely no results, but keep the reply for the log
      break;
    }
    console.error(`  …search refused (${why}), waiting ${20 * (attempt + 1)}s`);
    globalThis.__refusals = (globalThis.__refusals ?? 0) + 1;
    globalThis.__lastRefusal = why;
    await sleep(20000 * (attempt + 1));
  }
    for (const p of pages) {
      const ii = p.imageinfo?.[0];
      if (!ii || !/image\/(jpeg|png|webp|tiff)/.test(ii.mime)) continue;
      const m = ii.extmetadata ?? {};
      console.log(`File:${p.title.replace(/^File:/, '')}\n   ${ii.width}x${ii.height} · ${strip(m.LicenseShortName?.value)} · ${strip(m.Artist?.value).slice(0, 60)}\n   ${strip(m.ImageDescription?.value).slice(0, 160)}`);
    }
  }
  process.exit(0);
}

// ---------- Download ----------

const manifest = JSON.parse(await fs.readFile(path.join(root, 'scripts/images.json'), 'utf8').catch(() => '{}'));
const outDir = path.join(root, 'public/images', MODULE);
const creditsFile = path.join(root, `src/data/${MODULE}-images.json`);
await fs.mkdir(outDir, { recursive: true });
const old = JSON.parse(await fs.readFile(creditsFile, 'utf8').catch(() => '{}'));
const credits = {};
const log = [`Run at ${new Date().toISOString()}`];
const say = (line) => { log.push(line); console.log(line); };
for (const [id, wanted] of Object.entries(manifest)) {
  const file = `${id}.jpg`;
  const key = JSON.stringify(wanted);
  const exists = await fs.access(path.join(outDir, file)).then(() => true, () => false);
  if (exists && (old[id]?.wanted ?? JSON.stringify(old[id]?.ref)) === key) {
    credits[id] = old[id];
    continue;
  }
  let done = false;
  say(`… ${id}`);
  for (const ref of [wanted].flat()) {
    try {
      const { url, credit } = await resolve(ref);
      const buf = Buffer.from(await (await get(url)).arrayBuffer());
      await sharp(buf)
        .flatten({ background: '#ffffff' })
        .resize({ width: 1080, height: 1600, fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 78, mozjpeg: true })
        .toFile(path.join(outDir, file));
      credits[id] = { src: `images/${MODULE}/${file}`, ref, wanted: key, ...credit };
      say(`✓ ${id}: ${ref}${credit.page.includes('commons') ? `  (${credit.page.split('/').pop()})` : ''}`);
      done = true;
      break;
    } catch (e) {
      say(`  ${id}: ${ref}: ${e.message} (rate-limit retries: ${globalThis.__retries ?? 0}, search refusals: ${globalThis.__refusals ?? 0}${globalThis.__lastRefusal ? `, last: ${globalThis.__lastRefusal}` : ''}), trying the next option`);
    }
  }
  if (!done) {
    say(`✗ ${id}: no option worked`);
    if (old[id]) credits[id] = old[id];
  }
}
// Remove images no longer listed.
for (const f of await fs.readdir(outDir)) {
  if (!credits[f.replace(/\.jpg$/, '')]) await fs.unlink(path.join(outDir, f));
}
await fs.writeFile(creditsFile, JSON.stringify(credits, null, 2) + '\n');
say(`Saved ${Object.keys(credits).length} images.`);
await fs.writeFile(path.join(root, 'scripts/images-log.txt'), log.join('\n') + '\n');
