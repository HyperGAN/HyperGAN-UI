import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { packager } from '@electron/packager';

const pkg = JSON.parse(await readFile('package.json', 'utf8'));
const staging = await mkdtemp(join(tmpdir(), 'hypergan-ui-'));
try {
  // Vite bundles the renderer. The main process uses only Electron and
  // window-security, so the archive needs no package manager or build tools.
  const { name, version, main } = pkg;
  await writeFile(join(staging, 'package.json'), JSON.stringify({ name, version, main }));
  for (const entry of ['main.js', 'window-security.js', 'build']) {
    await cp(entry, join(staging, entry), { recursive: true });
  }
  const paths = await packager({
    dir: staging,
    out: resolve('dist'),
    name,
    electronVersion: pkg.devDependencies.electron,
    asar: true,
    prune: false,
    overwrite: true,
  });
  for (const path of paths) console.log(path);
} finally {
  await rm(staging, { recursive: true, force: true });
}
