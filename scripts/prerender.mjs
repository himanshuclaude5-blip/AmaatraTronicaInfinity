// Writes one prerendered HTML file per page into dist/. All pages share one stylesheet and one
// script, so the browser downloads them once. The pages read without JavaScript.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const { render, PAGES } = await import(pathToFileURL(join(process.cwd(), 'dist-ssr/entry-server.js')));
const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// A classic deferred script and no `crossorigin`, so that file:// is allowed to load both.
const template = readFileSync('dist/index.html', 'utf8')
  .replace(/<script type="module" crossorigin/g, '<script defer')
  .replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"');

for (const page of PAGES) {
  const html = template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escape(page.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, (_, a, b) => a + escape(page.description) + b)
    .replace('data-page="home"', () => `data-page="${page.id}"`)
    .replace('<!--app-->', () => render(page.id));
  writeFileSync(join('dist', page.file), html);
  console.log(`dist/${page.file} ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB`);
}
rmSync('dist-ssr', { recursive: true, force: true });
