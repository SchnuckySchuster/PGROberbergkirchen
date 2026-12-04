import { mkdir, readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const scriptFile = fileURLToPath(import.meta.url);
const root = path.resolve(path.dirname(scriptFile), '..');
const imageRoot = path.join(root, 'pfarrheim', 'bilder');
const outputRoot = path.join(imageRoot, 'optimiert');
const folders = ['eingangsbereich', 'saal', 'küche', 'gewölbe1', 'gewölbe2', 'stuhllager', 'wc', 'hof'];
const scriptTime = (await stat(scriptFile)).mtimeMs;
const catalog = [];
let created = 0;
let originalBytes = 0;
let optimizedBytes = 0;

const webName = value => value.normalize('NFC')
  .replaceAll('ä', 'ae').replaceAll('ö', 'oe').replaceAll('ü', 'ue').replaceAll('ß', 'ss');

for (const folder of folders) {
  const sourceFolder = path.join(imageRoot, folder);
  const outputFolder = path.join(outputRoot, webName(folder));
  await mkdir(outputFolder, { recursive: true });
  const files = (await readdir(sourceFolder, { withFileTypes: true }))
    .filter(entry => entry.isFile() && /\.(?:png|jpe?g|webp)$/i.test(entry.name))
    .map(entry => entry.name).sort();
  for (const name of files) {
    const sourceFile = path.join(sourceFolder, name);
    const outputFile = path.join(outputFolder, `${webName(path.parse(name).name)}.webp`);
    const sourceStat = await stat(sourceFile);
    const outputStat = await stat(outputFile).catch(() => null);
    if (!outputStat || outputStat.mtimeMs < Math.max(sourceStat.mtimeMs, scriptTime)) {
      await sharp(sourceFile).rotate()
        .resize({ width: 1800, height: 1400, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 84, effort: 4 }).toFile(outputFile);
      created++;
    }
    const metadata = await sharp(outputFile).metadata();
    originalBytes += sourceStat.size;
    optimizedBytes += (await stat(outputFile)).size;
    catalog.push({
      original: path.relative(root, sourceFile).split(path.sep).join('/').normalize('NFC'),
      image: path.relative(path.join(root, 'pfarrheim'), outputFile).split(path.sep).join('/'),
      width: metadata.width,
      height: metadata.height
    });
  }
}
await writeFile(path.join(outputRoot, 'katalog.json'), `${JSON.stringify(catalog, null, 2)}\n`);
const percent = originalBytes ? Math.round((1 - optimizedBytes / originalBytes) * 100) : 0;
console.log(`Pfarrheim: ${catalog.length} Bilder bereit, ${created} neu optimiert (${percent}% kleiner). Originale unverändert.`);
