import fs from 'node:fs/promises';
import { build } from 'esbuild';

await fs.mkdir('dist/assets/models', { recursive: true });
for (const file of ['index.html', 'style.css', 'house-config.json', 'THIRD-PARTY-NOTICES.txt']) {
  await fs.copyFile(file, 'dist/' + file);
}
for (const file of ['floorplan-reference.png', 'models/nanshu-apartment.glb']) {
  await fs.copyFile('assets/' + file, 'dist/assets/' + file);
}
await build({
  entryPoints: ['src/main.js'],
  outfile: 'dist/viewer.js',
  bundle: true,
  format: 'iife',
  minify: true,
  legalComments: 'eof',
  target: 'es2020',
  loader: { '.webp': 'dataurl' }
});
