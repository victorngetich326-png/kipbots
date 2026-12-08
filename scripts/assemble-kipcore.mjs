import { cp, mkdir, access } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const kipcoreHtml = path.join(root, 'kipcore', 'index.html');
const kipcorePublic = path.join(root, 'kipcore', 'public');
const botHtml = path.join(dist, 'kipbots', 'index.html');

await access(botHtml);
await access(kipcoreHtml);
await mkdir(dist, { recursive: true });
await cp(kipcoreHtml, path.join(dist, 'index.html'));
try {
  await cp(kipcorePublic, dist, { recursive: true, force: true });
} catch (error) {
  if (error?.code !== 'ENOENT') throw error;
}
console.log('Combined site assembled: Kipcore at / and Kipbots at /kipbots/.');
