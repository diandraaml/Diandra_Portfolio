import { mkdirSync, copyFileSync, cpSync, rmSync, readdirSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
for (const name of readdirSync('.', { withFileTypes: true })) {
  if (name.isFile() && /\.(html|css|js)$/i.test(name.name) && name.name !== 'input.css') {
    copyFileSync(name.name, 'dist/' + name.name);
  }
}
cpSync('assets', 'dist/assets', { recursive: true });
console.log('Portfolio ready in dist/');
