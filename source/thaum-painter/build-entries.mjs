import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = __dirname;
const years = await readdir(rootDir, { withFileTypes: true });
const numericName = /^\d+$/;
const mediaName = /^(image|video)-(\d+)\.(png|jpe?g|webp|gif|svg|mp4|webm|mov)$/i;

const orderFiles = (files) => files.sort((a, b) => {
  const aMatch = a.match(mediaName);
  const bMatch = b.match(mediaName);
  const aIndex = Number(aMatch?.[2] || 0);
  const bIndex = Number(bMatch?.[2] || 0);
  return aIndex - bIndex || a.localeCompare(b);
});

const entries = [];
for (const yearDir of years) {
  if (!yearDir.isDirectory() || !numericName.test(yearDir.name)) continue;
  const yearPath = path.join(rootDir, yearDir.name);
  const sliceDirs = await readdir(yearPath, { withFileTypes: true });
  for (const sliceDir of sliceDirs) {
    if (!sliceDir.isDirectory() || !numericName.test(sliceDir.name)) continue;
    const order = Number(sliceDir.name);
    // Match the other portfolio entry sources: media stays relative to the
    // site root. The nested page supplies its document base separately.
    const mediaDir = `source/thaum-painter/${yearDir.name}/${sliceDir.name}/`;
    const folderPath = path.join(yearPath, sliceDir.name);
    const entryPath = path.join(folderPath, 'entry.md');
    let sourceText;
    try {
      sourceText = await readFile(entryPath, 'utf8');
    } catch {
      continue;
    }
    const folderFiles = await readdir(folderPath);
    const mediaFiles = orderFiles(folderFiles.filter((name) => mediaName.test(name)));
    entries.push({
      order,
      year: Number(yearDir.name),
      mediaDir,
      mediaFiles: {
        images: mediaFiles.filter((name) => /^image-/i.test(name)).map((name) => `${mediaDir}${name}`),
        videos: mediaFiles.filter((name) => /^video-/i.test(name)).map((name) => `${mediaDir}${name}`),
      },
      sourceText,
    });
  }
}

entries.sort((a, b) => a.order - b.order || b.year - a.year || a.mediaDir.localeCompare(b.mediaDir));
const dedupedEntries = [];
const usedOrders = new Set();
for (const entry of entries) {
  if (usedOrders.has(entry.order)) continue;
  usedOrders.add(entry.order);
  dedupedEntries.push(entry);
}

const escapeTemplate = (text) => text.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
const sourceEntries = dedupedEntries.map((entry) => `    {\n      mediaDir: ${JSON.stringify(entry.mediaDir)},\n      mediaFiles: ${JSON.stringify(entry.mediaFiles)},\n      sourceText: \`${escapeTemplate(entry.sourceText)}\`\n    }`).join(',\n');
const content = `window.PORTFOLIO_SLICE_SOURCE = Object.assign(window.PORTFOLIO_SLICE_SOURCE || {}, {\n  "thaum-painter": [\n${sourceEntries}\n  ]\n});\nwindow.PORTFOLIO_PAGE_SOURCE = {\n  "thaum-painter": window.PORTFOLIO_SLICE_SOURCE["thaum-painter"]\n};\n`;

await writeFile(path.join(rootDir, 'entries.js'), content);
