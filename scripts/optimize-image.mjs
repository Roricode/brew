import sharp from 'sharp';
import { mkdirSync } from 'fs';
import { join, basename, extname } from 'path';

const [url, widthArg, heightArg, filenameArg] = process.argv.slice(2);

if (!url) {
  console.error('Usage: node scripts/optimize-image.mjs <url> [width] [height] [filename]');
  process.exit(1);
}

const width = widthArg ? parseInt(widthArg, 10) : 1920;
const height = heightArg ? parseInt(heightArg, 10) : null;

const parsedUrl = new URL(url);
const slug = basename(parsedUrl.pathname, extname(parsedUrl.pathname))
  .replace(/[^a-z0-9-_]/gi, '-')
  .replace(/-+/g, '-')
  .replace(/^-|-$/g, '') || 'image';
const filename = (filenameArg || `${slug}-${width}w`) + '.webp';

const outputDir = join(process.cwd(), 'public', 'images');
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, filename);

console.log(`Downloading ${url}...`);
const response = await fetch(url);
if (!response.ok) {
  console.error(`Download failed: ${response.status} ${response.statusText}`);
  process.exit(1);
}
const buffer = Buffer.from(await response.arrayBuffer());

console.log(`Processing (width: ${width}px, format: WebP q80)...`);
const info = await sharp(buffer)
  .resize(width, height, { fit: 'inside', withoutEnlargement: true })
  .webp({ quality: 80 })
  .toFile(outputPath);

const kb = Math.round(info.size / 1024);
console.log(`Saved: public/images/${filename} (${info.width}x${info.height}, ${kb} KB)`);
console.log(`Ref:   /images/${filename}`);
