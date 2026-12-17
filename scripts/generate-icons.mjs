import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
await mkdir('assets', { recursive: true });
const source = 'assets/icon-original.webp';
await sharp(source).resize(1024, 1024, { fit: 'fill' }).png().toFile('assets/icon-only.png');
await sharp(source).resize(1024, 1024, { fit: 'fill' }).png().toFile('assets/icon-foreground.png');
await sharp({ create: { width: 1024, height: 1024, channels: 4, background: '#0757b8' } }).png().toFile('assets/icon-background.png');
console.log('Original Ayadati artwork converted to Android launcher PNG assets.');
