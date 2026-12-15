import { copyFile, cp, mkdir, writeFile } from 'node:fs/promises';
import { build } from 'vite';

// Pass the repository's Pages path, or "/" for a custom domain.
const base = process.argv[2] || '/';
await build({ base, build: { copyPublicDir: false } });

for (const route of [
  'activities', 'workshops', 'cafe', 'shop', 'groups', 'about',
  'contact', 'blind-date', 'mug-drawing', 'booking', 'booking/confirmed',
]) {
  await mkdir(`dist/${route}`, { recursive: true });
  await copyFile('dist/index.html', `dist/${route}/index.html`);
}

// Publish the graphics used by the site. Design references stay in the source repository.
const images = [
  'brand/logo.webp', 'brand/favicon.png', 'activities/originals', 'activities/mint-waves.webp',
  'home/originals', 'home/scalloped-backing.webp', 'shared/gallery-button.svg',
  'workshops/originals', 'workshops/scalloped-frame.svg',
  'shared/patterns', 'shared/paper-edge.webp', 'cafe', 'shop', 'groups', 'about',
  'shared/coaster-heart-half.webp', 'shared/torn-white.webp', 'shared/torn-pink.webp',
  'contact', 'blind-date', 'mug-drawing', 'booking',
];
for (const image of images) {
  await cp(`public/images/${image}`, `dist/images/${image}`, { recursive: true });
}
await writeFile('dist/.nojekyll', '');
