import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'www');
await mkdir(resolve(out, 'vendor'), { recursive: true });
const html = await readFile(resolve(root, 'index.html'), 'utf8');
await writeFile(resolve(out, 'index.html'), html, 'utf8');
await copyFile(resolve(root, 'node_modules/three/build/three.min.js'), resolve(out, 'vendor/three.min.js'));
console.log('Prepared Android web assets in www/ (Three.js bundled locally).');
