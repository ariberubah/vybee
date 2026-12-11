import fs from 'node:fs/promises';
import sharp from 'sharp';

const content = JSON.parse(await fs.readFile('src/data/site-content.json', 'utf8'));
const events = JSON.parse(await fs.readFile('src/data/events.json', 'utf8'));
const images = [
  ...new Set(
    [
      content.homeImage,
      content.aboutImage,
      ...events.map((event) => event.heroImage || event.image),
    ].filter(Boolean),
  ),
];
const manifest = {};
for (const image of images) {
  const source = `public${image}`;
  const { width, height } = await sharp(source).metadata();
  const candidates = [];
  for (const size of [640, 960, 1440].filter((size) => size < width)) {
    const path = image.replace(/\.webp$/, `-hero-${size}.webp`);
    await sharp(source).resize({ width: size }).webp({ quality: 80 }).toFile(`public${path}`);
    candidates.push(`${path} ${size}w`);
  }
  candidates.push(`${image} ${width}w`);
  manifest[image] = { srcSet: candidates.join(', '), ratio: width / height };
}
// Preserve the center crop used by object-fit at phone widths and a minimum 750px backdrop.
const { width, height } = await sharp(`public${content.homeImage}`).metadata();
const cropWidth = Math.min(width, Math.ceil((height * 639) / 750));
const mobile = [];
for (const size of [640, cropWidth]) {
  const path = content.homeImage.replace(/\.webp$/, `-mobile-${size}.webp`);
  await sharp(`public${content.homeImage}`)
    .extract({ left: Math.floor((width - cropWidth) / 2), top: 0, width: cropWidth, height })
    .resize({ width: size })
    .webp({ quality: 80 })
    .toFile(`public${path}`);
  mobile.push(`${path} ${size}w`);
}
manifest[content.homeImage].mobileSrcSet = mobile.join(', ');
await fs.writeFile('src/data/hero-images.json', `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Generated responsive images for ${images.length} heroes.`);
