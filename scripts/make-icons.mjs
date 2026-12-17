// Builds the site icons from the Barber-OS B mark on the dark blue app tile:
// favicon.ico (32), favicon-48.png, apple-touch-icon.png (180), icon-192.png and logo-256.png.
// Run with `npm run icons` after changing public/img/bos-mark-light.png.
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const MARK = 'public/img/bos-mark-light.png';

// The app tile gradient (rgb(0 50 66 / .92) → rgb(0 30 40 / .96)) made opaque, as it reads on dark.
const tile = (size, radius) => Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
    <defs><linearGradient id="g" x1="0.33" y1="0" x2="0.67" y2="1">
      <stop offset="0" stop-color="#002e3d"/><stop offset="1" stop-color="#001d26"/>
    </linearGradient></defs>
    <rect width="${size}" height="${size}" rx="${radius}" fill="url(#g)"/>
  </svg>`
);

async function icon(size, { radius = Math.round(size * 0.22), markWidth = 0.6 } = {}) {
  const w = Math.round(size * markWidth);
  const mark = await sharp(MARK).resize({ width: w }).toBuffer();
  const { height: h } = await sharp(mark).metadata();
  return sharp(tile(size, radius))
    .composite([{ input: mark, left: Math.round((size - w) / 2), top: Math.round((size - h) / 2) }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

// An .ico is a 6-byte header, one 16-byte directory entry and the PNG itself.
function ico(png, size) {
  const head = Buffer.alloc(22);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
  head.writeUInt8(size, 6); head.writeUInt8(size, 7); head.writeUInt8(0, 8); head.writeUInt8(0, 9);
  head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12);
  head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
  return Buffer.concat([head, png]);
}

await writeFile('public/favicon.ico', ico(await icon(32, { markWidth: 0.7 }), 32));
await writeFile('public/favicon-48.png', await icon(48, { markWidth: 0.68 }));
await writeFile('public/apple-touch-icon.png', await icon(180, { radius: 0 }));
await writeFile('public/icon-192.png', await icon(192));
await writeFile('public/logo-256.png', await icon(256));
console.log('icons written');
