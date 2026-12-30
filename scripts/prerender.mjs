// Writes one prerendered HTML file per page into dist/. All pages share one stylesheet and one
// script, so the browser downloads them once. The pages read without JavaScript.
import { mkdirSync, readdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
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
// The whole site in one self-contained file, for site builders that take a single HTML page.
// The menu swaps pages inside it. It is drawn by the script, and the pictures sit in hidden tags
// that a builder may move to its own servers.
const read = (ext) => readFileSync(join('dist/assets', readdirSync('dist/assets').find((f) => f.endsWith(ext))), 'utf8');
const script = read('.js').replace(/<\/script/gi, '<\\/script');
const pictures = readdirSync('dist/amenities')
  .map((name) => `<img data-asset="${name}" alt="" src="data:image/webp;base64,${readFileSync(join('dist/amenities', name)).toString('base64')}">`)
  .join('\n');
const single = template
  .replace(/<script defer src="[^"]*"><\/script>/, '')
  .replace(/<link rel="stylesheet" href="\.\/assets[^"]*">/, () => `<style>${read('.css')}</style>`)
  .replace('data-page="home"', 'data-page="single"')
  .replace('<!--app-->', '')
  .replace('</body>', () => `<div hidden>\n${pictures}\n</div>\n<script>${script}</script>\n</body>`);
mkdirSync('dist-single', { recursive: true });
writeFileSync('dist-single/index.html', single);
console.log(`dist-single/index.html ${(Buffer.byteLength(single) / 1024).toFixed(0)} KB`);
rmSync('dist-ssr', { recursive: true, force: true });
