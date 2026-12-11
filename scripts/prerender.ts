import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { render } from '../src/entry-server';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distHtmlPath = path.resolve(__dirname, '../dist/index.html');

if (!fs.existsSync(distHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const template = fs.readFileSync(distHtmlPath, 'utf-8');
const appHtml = render();
const renderedHtml = template.replace(
  '<div id="root"></div>',
  `<div id="root">${appHtml}</div>`
);

if (renderedHtml === template) {
  console.error('Failed to inject prerendered HTML into dist/index.html (<div id="root"></div> not found).');
  process.exit(1);
}

fs.writeFileSync(distHtmlPath, renderedHtml, 'utf-8');
console.log('Prerendered initial HTML into dist/index.html');
