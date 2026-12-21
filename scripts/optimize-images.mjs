import fs from 'node:fs/promises';
import sharp from 'sharp';

const files = ['salon.jpg', 'team.jpg', 'fade.jpg', 'beard.jpg', 'rebonding.jpg', 'shopfront.jpg'];
let totalBefore = 0;
let totalAfter = 0;

for (const file of files) {
  const stat = await fs.stat(file);
  totalBefore += stat.size;
  const output = file.replace(/\.jpg$/i, '.webp');
  await sharp(file).rotate().webp({ quality: 78, effort: 5 }).toFile(output);
  const optimized = await fs.stat(output);
  totalAfter += optimized.size;
  console.log(`${file} -> ${output}: ${stat.size} -> ${optimized.size} bytes`);
}

console.log(`Converted ${files.length} used photos; ${totalBefore} -> ${totalAfter} bytes (${((1 - totalAfter / totalBefore) * 100).toFixed(1)}% smaller)`);
