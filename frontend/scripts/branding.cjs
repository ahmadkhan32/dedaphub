// Export a horizontal lockup directly from the repository JPEG. Keep source spacing within each part.
const sharp = require('sharp');
const source = 'public/images/dedaphub-logo.jpg';
const { mkdirSync, copyFileSync } = require('node:fs');
const wp = '../wordpress/wp-content/themes/dedaphub-education/assets/images/';
async function extract(box, light) {
  const { data, info } = await sharp(source)
    .extract(box)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (let n = 0; n < data.length; n += 4) {
    const [r, g, b] = data.subarray(n, n + 3);
    const gold = r > b + 5;
    const alpha = Math.max(0, Math.min(1, (240 - (gold ? b : r)) / (gold ? 166 : 203)));
    const rgb = gold ? (g < 150 ? [176, 138, 53] : [204, 168, 71]) : light ? [255, 255, 255] : [34, 46, 104];
    data.set([...rgb, Math.round(alpha * 255)], n);
  }
  return sharp(data, { raw: info }).png().toBuffer();
}
(async () => {
  mkdirSync('public/logos', { recursive: true });
  for (const light of [false, true]) {
    const mark = await extract({ left: 330, top: 28, width: 460, height: 444 }, light);
    const word = await extract({ left: 327, top: 514, width: 568, height: 112 }, light);
    const images = [
      { input: await sharp(mark).resize(202).png().toBuffer(), top: 0, left: 0 },
      { input: word, top: 43, left: 226 },
    ];
    const file = 'dedaphub' + (light ? '-light' : '') + '.webp';
    await sharp({ create: { width: 794, height: 196, channels: 4, background: '#0000' } })
      .composite(images)
      .webp({ lossless: true })
      .toFile('public/logos/' + file);
    copyFileSync('public/logos/' + file, wp + file);
    if (!light) await sharp(mark).resize(96).png().toFile('src/app/icon.png');
  }
})();
