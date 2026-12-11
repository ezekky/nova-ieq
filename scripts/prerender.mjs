import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const output = new URL('../dist/', import.meta.url);
const template = await readFile(new URL('index.html', output), 'utf8');
const server = await createServer({
  mode: 'production',
  server: { middlewareMode: true, hmr: false, watch: null },
});

try {
  const { renderPages } = await server.ssrLoadModule('/src/prerender.tsx');
  for (const { file, html } of renderPages(template)) {
    await writeFile(new URL(file, output), html);
    console.log(`Prerendered ${file}`);
  }
} finally {
  await server.close();
}
