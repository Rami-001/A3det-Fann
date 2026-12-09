import { copyFile, cp, mkdir, writeFile } from 'node:fs/promises';
import { build } from 'vite';

// Pass the repository's Pages path, or "/" for a custom domain.
const base = process.argv[2] || '/';
await build({ base, build: { copyPublicDir: false } });

for (const route of ['activities', 'workshops']) {
  await mkdir(`dist/${route}`, { recursive: true });
  await copyFile('dist/index.html', `dist/${route}/index.html`);
}

// Publish the graphics used by the site. Design references stay in the source repository.
const images = [
  'brand/logo.webp', 'activities/originals', 'activities/mint-waves.webp',
  'home/originals', 'home/scalloped-backing.webp', 'shared/gallery-button.svg',
  'workshops/originals', 'workshops/scalloped-frame.svg',
];
for (const image of images) {
  await cp(`public/images/${image}`, `dist/images/${image}`, { recursive: true });
}
await writeFile('dist/.nojekyll', '');
