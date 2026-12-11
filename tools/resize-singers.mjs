import fs from 'node:fs/promises';
import sharp from 'sharp';

const { singers } = JSON.parse(await fs.readFile('src/data/site-content.json', 'utf8'));
for (const { image } of singers) {
  await sharp(`public${image}`)
    .resize({ width: 160, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(`public${image.replace(/\.webp$/, '-160.webp')}`);
}
console.log(`Generated ${singers.length} singer thumbnails.`);
