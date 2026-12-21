import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const files = (await fs.readdir('.')).filter((name) => /\\.(jpe?g|png)$/i.test(name) && !['icon-512.png','apple-touch-icon.png'].includes(name));
let totalBefore = 0;
let totalAfter = 0;
for (const file of files) {
  const stat = await fs.stat(file);
  totalBefore += stat.size;
  const output = file.replace(/\\.(jpe?g|png)$/i, '.webp');
  await sharp(file).rotate().webp({ quality: 78, effort: 5 }).toFile(output);
  totalAfter += (await fs.stat(output)).size;
  console.log(`${file} -> ${output}: ${stat.size} -> ${(await fs.stat(output)).size} bytes`);
}
console.log(`Converted ${files.length} images; ${totalBefore} -> ${totalAfter} bytes (${((1-totalAfter/totalBefore)*100).toFixed(1)}% smaller)`);
