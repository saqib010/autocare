// Writes the page's HTML into dist/index.html so content shows (and is indexed) before JavaScript runs.
import { readFile, rm, writeFile } from 'node:fs/promises';

const { render } = await import('../dist-ssr/entry-server.js');
const file = 'dist/index.html';
const html = await readFile(file, 'utf8');
// Inline the stylesheet so the first paint needs no extra round trip.
const link = html.match(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/);
const css = link && (await readFile(`dist/${link[1]}`, 'utf8'));
const page = css ? html.replace(link[0], () => `<style>${css}</style>`) : html;
await writeFile(file, page.replace('<!--app-->', () => render()));
await rm('dist-ssr', { recursive: true, force: true });
