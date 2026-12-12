import {copyFile, mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const app = path.dirname(fileURLToPath(import.meta.url));
const site = path.resolve(app, '../../site');
const out = path.join(site, 'flag-detective');
await mkdir(out, {recursive: true});
await mkdir(path.join(site, 'portal-assets'), {recursive: true});
for (const file of ['index.html', 'poses.webp', 'harbor.mp4', 'harbor.webm']) {
  await copyFile(path.join(app, file), path.join(out, file));
}
await copyFile(path.join(app, 'cover.webp'), path.join(site, 'portal-assets/game-flag-detective.webp'));
console.log('Built flag-detective and its gallery cover.');
