// Copies the project into dist/, the folder the phone apps are made from.
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
const files = ['index.html', 'privacy.html'];
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
for (const f of files) {
  if (!existsSync(f)) { console.error(`Missing ${f}`); process.exit(1); }
  cpSync(f, `dist/${f}`, { recursive: true });
}
console.log(`Copied ${files.length} items into dist/`);
