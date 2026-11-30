import sharp from 'sharp';
import { readdir, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const imagesDir = path.join(root, 'public', 'images');
const manifestPath = path.join(root, 'src', 'data', 'image-dimensions.json');

const SOURCE_EXT = /\.(jpe?g|png)$/i;
const MAX_WIDTH = 1600;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(full) : full;
    }),
  );
  return files.flat();
}

function toWebp(rel) {
  return rel.replace(SOURCE_EXT, '.webp');
}

async function main() {
  const files = await walk(imagesDir);
  const manifest = {};

  for (const file of files.filter((f) => SOURCE_EXT.test(f))) {
    const rel = path.relative(imagesDir, file);
    const webpRel = toWebp(rel);
    const webpPath = path.join(imagesDir, webpRel);
    const quality = /\.png$/i.test(file) ? 85 : 78;

    const image = sharp(file).rotate();
    const metadata = await image.metadata();
    const pipeline =
      metadata.width && metadata.width > MAX_WIDTH
        ? image.resize({ width: MAX_WIDTH, withoutEnlargement: true })
        : image;

    const info = await pipeline.webp({ quality, effort: 6 }).toFile(webpPath);
    manifest[`/images/${webpRel.split(path.sep).join('/')}`] = {
      width: info.width,
      height: info.height,
    };

    await unlink(file);
    console.log(`${rel} -> ${webpRel} (${Math.round(info.size / 1024)} kB)`);
  }

  for (const file of files.filter((f) => f.endsWith('.webp'))) {
    const rel = path.relative(imagesDir, file);
    const key = `/images/${rel.split(path.sep).join('/')}`;
    if (manifest[key]) continue;
    const { width, height } = await sharp(file).metadata();
    manifest[key] = { width, height };
  }

  const sorted = Object.fromEntries(
    Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)),
  );
  await writeFile(manifestPath, `${JSON.stringify(sorted, null, 2)}\n`);

  await sharp(path.join(imagesDir, 'plaza.webp'))
    .resize(1200, 630, { fit: 'cover' })
    .jpeg({ quality: 82 })
    .toFile(path.join(root, 'public', 'og-image.jpg'));

  console.log(`\n${Object.keys(sorted).length} images in manifest`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
