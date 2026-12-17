import { readFile, writeFile } from 'node:fs/promises';
import { Resvg } from '@resvg/resvg-js';
const svg = await readFile('assets/icon.svg', 'utf8');
const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1024 } }).render().asPng();
await writeFile('assets/icon-only.png', png);
await writeFile('assets/icon-foreground.png', png);
const bg = '<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><rect width="1024" height="1024" fill="#0757b8"/></svg>';
await writeFile('assets/icon-background.png', new Resvg(bg).render().asPng());
console.log('Ayadati icon assets generated (1024x1024).');
