import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

await mkdir('assets', { recursive: true });

const source = 'assets/icon-original.png';

// Use the exact PNG uploaded by the user. Do not read the obsolete corrupt WebP.
await sharp(source).resize(1024, 1024, { fit: 'contain', background: '#0757b8' }).png().toFile('assets/icon-only.png');
await sharp(source).resize(1024, 1024, { fit: 'contain', background: { r: 7, g: 87, b: 184, alpha: 0 } }).png().toFile('assets/icon-foreground.png');
await sharp({ create: { width: 1024, height: 1024, channels: 4, background: '#0757b8' } }).png().toFile('assets/icon-background.png');

console.log('Ayadati launcher assets generated from assets/icon-original.png.');
