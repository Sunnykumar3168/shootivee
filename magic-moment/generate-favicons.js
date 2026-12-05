const fs = require('fs');
const path = require('path');
const sharp = require('./node_modules/sharp');

async function generate() {
  const publicDir = path.join(__dirname, 'public');
  const appDir = path.join(__dirname, 'app');

  // Step 1: Read and crop mark from logo-dark.png (left: 24, top: 158, width: 589, height: 410)
  const rawData = await sharp(path.join(publicDir, 'logo-dark.png'))
    .extract({ left: 24, top: 158, width: 589, height: 410 })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { data, info } = rawData;
  const { width, height, channels } = info;
  const whiteMarkBuf = Buffer.from(data);

  // Turn black brackets into crisp white for high contrast on dark background
  for (let i = 0; i < whiteMarkBuf.length; i += channels) {
    const r = whiteMarkBuf[i];
    const g = whiteMarkBuf[i + 1];
    const b = whiteMarkBuf[i + 2];
    const a = whiteMarkBuf[i + 3];
    if (a > 30) {
      if (r < 65 && g < 65 && b < 65) {
        whiteMarkBuf[i] = 255;
        whiteMarkBuf[i + 1] = 255;
        whiteMarkBuf[i + 2] = 255;
      }
    }
  }

  const whiteMarkPng = await sharp(whiteMarkBuf, { raw: { width, height, channels } })
    .png()
    .toBuffer();

  // Step 2: Create squircle background for high-res icons (192, 512, apple-icon 180)
  // Clean dark circle / squircle background with subtle border
  const makeSquircle = async (size, emblemWidth, emblemHeight, radius) => {
    const svgBg = Buffer.from(`
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="${size}" height="${size}" rx="${radius}" fill="#0A0A0E" />
        <rect x="2" y="2" width="${size - 4}" height="${size - 4}" rx="${radius - 2}" fill="none" stroke="#FF7A00" stroke-width="${Math.max(2, Math.round(size * 0.015))}" stroke-opacity="0.4" />
      </svg>
    `);

    const resizedEmblem = await sharp(whiteMarkPng)
      .resize(emblemWidth, emblemHeight, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .toBuffer();

    return sharp(svgBg)
      .composite([{ input: resizedEmblem, gravity: 'center' }])
      .png()
      .toBuffer();
  };

  // Generate 512x512
  const icon512 = await makeSquircle(512, 380, 265, 110);
  fs.writeFileSync(path.join(publicDir, 'icon-512.png'), icon512);

  // Generate 192x192
  const icon192 = await makeSquircle(192, 142, 99, 42);
  fs.writeFileSync(path.join(publicDir, 'icon-192.png'), icon192);

  // Generate apple-touch-icon 180x180
  const appleIcon = await makeSquircle(180, 134, 93, 38);
  fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), appleIcon);
  fs.writeFileSync(path.join(publicDir, 'apple-icon.png'), appleIcon);

  // Generate 32x32 and 48x48 icon.png
  const icon48 = await makeSquircle(48, 36, 25, 10);
  fs.writeFileSync(path.join(publicDir, 'icon.png'), icon48);
  fs.writeFileSync(path.join(appDir, 'icon.png'), icon48);

  const icon32 = await makeSquircle(32, 24, 17, 7);
  fs.writeFileSync(path.join(publicDir, 'icon-32.png'), icon32);

  // Generate proper ICO file containing 16x16, 32x32, 48x48
  // An ICO header + entries + PNG frames
  const icon16 = await makeSquircle(16, 12, 8, 3);
  
  // Create multi-resolution ICO buffer
  const frames = [
    { size: 16, buf: icon16 },
    { size: 32, buf: icon32 },
    { size: 48, buf: icon48 },
  ];

  const numImages = frames.length;
  const headerLen = 6;
  const entryLen = 16;
  const entriesLen = numImages * entryLen;
  let offset = headerLen + entriesLen;

  const icoBuf = Buffer.alloc(offset + frames.reduce((acc, f) => acc + f.buf.length, 0));
  // ICONDIR header
  icoBuf.writeUInt16LE(0, 0); // reserved
  icoBuf.writeUInt16LE(1, 2); // type 1 = ICO
  icoBuf.writeUInt16LE(numImages, 4); // number of images

  frames.forEach((frame, idx) => {
    const entryOffset = headerLen + idx * entryLen;
    icoBuf.writeUInt8(frame.size === 256 ? 0 : frame.size, entryOffset); // width
    icoBuf.writeUInt8(frame.size === 256 ? 0 : frame.size, entryOffset + 1); // height
    icoBuf.writeUInt8(0, entryOffset + 2); // color count
    icoBuf.writeUInt8(0, entryOffset + 3); // reserved
    icoBuf.writeUInt16LE(1, entryOffset + 4); // color planes
    icoBuf.writeUInt16LE(32, entryOffset + 6); // bpp
    icoBuf.writeUInt32LE(frame.buf.length, entryOffset + 8); // size of image data
    icoBuf.writeUInt32LE(offset, entryOffset + 12); // offset of image data

    frame.buf.copy(icoBuf, offset);
    offset += frame.buf.length;
  });

  // Write favicon.ico to public and app
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), icoBuf);
  fs.writeFileSync(path.join(appDir, 'favicon.ico'), icoBuf);

  console.log('Successfully generated all Shootive favicon and app icons!');
}

generate().catch(err => {
  console.error(err);
  process.exit(1);
});
