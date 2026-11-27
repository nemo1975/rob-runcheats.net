import fs from 'node:fs';

const covers = [
  'rob-run-cheats-heist-lobby-esp.jpg',
  'rob-run-cheats-vehicle-esp-street.jpg',
  'rob-run-cheats-ceiling-esp-interior.jpg',
  'rob-run-cheats-police-arrest.jpg',
  'rob-run-cheats-skeleton-esp-firefight.jpg',
  'rob-run-cheats-alley-aim.jpg',
  'rob-run-cheats-heist-entry-markers.jpg',
  'rob-run-cheats-police-street-esp.jpg',
  'rob-run-cheats-vehicle-markers-chase.jpg',
];

for (const file of ['src/data/blog/posts.ts', 'src/i18n/en.ts']) {
  let i = 0;
  let c = fs.readFileSync(file, 'utf8');
  c = c.replace(/image: '\/images\/gameplay\/[^']+\.jpg'/g, () => {
    const name = covers[i % covers.length];
    i += 1;
    return `image: '/images/gameplay/${name}'`;
  });
  fs.writeFileSync(file, c);
  console.log(file, 'updated', i, 'images');
}
