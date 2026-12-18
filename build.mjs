import { mkdirSync, copyFileSync, cpSync, rmSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
for (const name of ['index.html', 'custom.css', 'tailwind.css', 'script.js']) copyFileSync(name, 'dist/' + name);
cpSync('assets', 'dist/assets', { recursive: true });
console.log('Portfolio ready in dist/');
