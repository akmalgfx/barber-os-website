// Makes a 1200×630 share image for every page in dist/ (the picture Instagram, iMessage, Facebook,
// LinkedIn and X show when someone shares a link): public/og/<page>.png plus public/og/default.png.
// Each one carries the page's name and its heading. Run with `npm run og` after adding a page;
// it builds the site, draws the images, then builds again so they ship.
// Needs the Inter font installed on this computer (it is, in ~/Library/Fonts).
import sharp from 'sharp';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const DIST = 'dist';
const OUT = 'public/og';
const W = 1200;
const H = 630;

const decode = (t) => t.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, '’').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const text = (t) => decode(t.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Inter Bold at this tracking averages about 0.5em a character, so wrap on that to fit the width.
function wrap(str, size, width) {
  const max = Math.floor(width / (size * 0.5));
  const lines = [];
  let line = '';
  for (const word of str.split(' ')) {
    if ((line + ' ' + word).trim().length > max && line) { lines.push(line); line = word; }
    else line = (line + ' ' + word).trim();
  }
  if (line) lines.push(line);
  return lines;
}

async function card({ eyebrow, heading }, file) {
  let size = 78;
  let lines = wrap(heading, size, 1040);
  while (lines.length > 3 && size > 52) { size -= 6; lines = wrap(heading, size, 1040); }
  const lh = Math.round(size * 1.08);
  // Eyebrow under the logo, then the heading's first line one line-height below it.
  const eyebrowY = 224;
  const top = eyebrowY + 24 + size;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#003242"/><stop offset="1" stop-color="#001820"/></linearGradient>
      <radialGradient id="a" cx="0.85" cy="0.1" r="0.6"><stop offset="0" stop-color="#1ebbec" stop-opacity="0.35"/><stop offset="1" stop-color="#1ebbec" stop-opacity="0"/></radialGradient>
      <radialGradient id="b" cx="0.05" cy="1" r="0.6"><stop offset="0" stop-color="#126dfb" stop-opacity="0.3"/><stop offset="1" stop-color="#126dfb" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#bg)"/>
    <rect width="${W}" height="${H}" fill="url(#a)"/>
    <rect width="${W}" height="${H}" fill="url(#b)"/>
    ${eyebrow ? `<text x="80" y="${eyebrowY}" font-family="Inter" font-weight="600" font-size="26" letter-spacing="3" fill="#7fd8f5">${esc(eyebrow.toUpperCase())}</text>` : ''}
    ${lines.map((l, i) => `<text x="78" y="${top + i * lh}" font-family="Inter" font-weight="700" font-size="${size}" letter-spacing="-1.5" fill="#ffffff">${esc(l)}</text>`).join('')}
    <text x="80" y="566" font-family="Inter" font-weight="500" font-size="26" fill="#ffffff" fill-opacity="0.6">barber-os.com</text>
  </svg>`;
  const logo = await sharp('public/img/bos-logo-white.png').resize({ width: 250 }).toBuffer();
  await sharp(Buffer.from(svg))
    .composite([{ input: logo, left: 80, top: 72 }])
    .png({ compressionLevel: 9 })
    .toFile(file);
}

const pages = [];
async function walk(dir, rel) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.isDirectory()) { if (e.name !== '_astro') await walk(join(dir, e.name), `${rel}/${e.name}`); continue; }
    if (e.name !== 'index.html') continue;
    const html = await readFile(join(dir, e.name), 'utf8');
    if (html.includes('content="noindex, follow"')) continue;
    const title = text(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
    const h1 = text(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '');
    const path = rel || '/';
    const name = path === '/' ? 'Barbershop Management Software' : title.replace(/ \| Barber-OS$/, '').replace(/ for Barbershops$/, '');
    // When the heading already is the page name, the eyebrow would only repeat it.
    pages.push({ path, eyebrow: name.toLowerCase() === h1.toLowerCase() ? '' : name, heading: h1 || name });
  }
}

await walk(DIST, '');
await mkdir(OUT, { recursive: true });
for (const p of pages) {
  const key = p.path === '/' ? 'home' : p.path.slice(1).replace(/\//g, '-');
  await card(p, join(OUT, `${key}.png`));
  if (p.path === '/') await card(p, join(OUT, 'default.png'));
  console.log(`og/${key}.png  ${p.eyebrow ? p.eyebrow + ' · ' : ''}${p.heading}`);
}
