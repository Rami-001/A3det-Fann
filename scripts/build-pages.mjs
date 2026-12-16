import { copyFile, cp, mkdir, writeFile } from 'node:fs/promises';
import { build } from 'vite';

// Pass the repository's Pages path, or "/" for a custom domain.
const base = process.argv[2] || '/';
await build({ base, build: { copyPublicDir: false } });

for (const route of [
  'checkout', 'activities', 'workshops', 'cafe', 'shop', 'groups', 'about',
  'contact', 'blind-date', 'mug-drawing', 'booking', 'booking/confirmed',
]) {
  await mkdir(`dist/${route}`, { recursive: true });
  await copyFile('dist/index.html', `dist/${route}/index.html`);
}

// Publish the graphics used by the site. Design references stay in the source repository.
const images = [
  'brand/logo.svg', 'brand/favicon.png', 'activities/originals', 'home/originals',
  'workshops/originals', 'shared/coaster-heart-half.webp', 'shop/products',
  'cafe', 'groups', 'about', 'contact', 'blind-date', 'mug-drawing', 'booking',
];
for (const image of images) {
  await cp(`public/images/${image}`, `dist/images/${image}`, {
    recursive: true,
    filter: source => !/(?:^|[\\/])(?:scallop-.*|circle-cream|strip-pink|tape-.*|blob-hero)\.webp$/.test(source),
  });
}
await writeFile('dist/.nojekyll', '');
