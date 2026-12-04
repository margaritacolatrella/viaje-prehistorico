import { cp, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

// This script lives in the repository root, so the project root is its
// containing directory (not the parent directory).
const root = dirname(fileURLToPath(import.meta.url));
const output = join(root, 'www');

const files = [
  'index.html',
  'manifest.webmanifest',
  'sw.js',
  'icon-192.png',
  'icon-512.png'
];

// Fail with a clear message before changing the output if a source asset
// has not yet been uploaded to the repository.
for (const file of files) {
  try {
    await (await import('node:fs/promises')).access(join(root, file));
  } catch {
    throw new Error(`Missing required project file: ${file}. Upload the complete Viaje Prehistórico project to the repository root.`);
  }
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of files) {
  await cp(join(root, file), join(output, file));
}
console.log(`Carpeta www preparada con ${files.length} archivos.`);
