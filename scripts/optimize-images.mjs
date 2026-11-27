import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
/** Cap at 1280 — masters are ~1024px; larger variants only duplicated bytes. */
const widths = [320, 400, 512, 640, 960, 1280];
const dirs = [
  'public/images/gameplay',
  'public/images/blog',
  'public/images/products',
];

/**
 * Quality 100 WebP without nearLossless.
 * nearLossless at q100 often produces files larger than the JPEG source
 * while looking identical on screen — that tanks Lighthouse image delivery.
 */
async function optimizeDir(relativeDir) {
  const dir = path.join(root, relativeDir);
  if (!fs.existsSync(dir)) return;

  const files = fs
    .readdirSync(dir)
    .filter((file) => /\.(png|jpe?g)$/i.test(file) && !/-\d+\.webp$/i.test(file));

  for (const file of files) {
    const input = path.join(dir, file);
    const base = file.replace(/\.(png|jpe?g)$/i, '');
    const meta = await sharp(input).metadata();
    const sourceWidth = meta.width || 0;

    const usable = widths.filter((width) => width < sourceWidth);
    const ceiling = widths.find((width) => width >= sourceWidth);
    if (ceiling) usable.push(ceiling);

    for (const width of usable) {
      const output = path.join(dir, `${base}-${width}.webp`);
      await sharp(input)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 100, effort: 6, smartSubsample: true })
        .toFile(output);
      console.log(`Wrote ${path.relative(root, output)}`);
    }

    // Drop obsolete oversized variants from older pipeline runs.
    for (const stale of [1920, 2560, 3840]) {
      const stalePath = path.join(dir, `${base}-${stale}.webp`);
      if (fs.existsSync(stalePath)) {
        fs.unlinkSync(stalePath);
        console.log(`Removed stale ${path.relative(root, stalePath)}`);
      }
    }
  }
}

for (const dir of dirs) {
  await optimizeDir(dir);
}

console.log('Image optimization complete.');
