import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import process from 'node:process';

// Serve the actual build in the test runner, without shell process cleanup on Windows.
export default async function setup() {
  const directory = resolve('dist');
  const base = (process.env.DEPLOY_BASE_PATH || '').replace(/\/$/, '');
  const types: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'application/javascript', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
  const server = createServer(async (request, response) => {
    try {
      const pathname = decodeURIComponent(new URL(request.url || '/', 'http://localhost').pathname);
      if (base && !pathname.startsWith(`${base}/`)) { response.writeHead(404).end(); return; }
      const relative = pathname.slice(base.length).replace(/^\/+/, '');
      let file = resolve(directory, relative);
      if (file !== directory && !file.startsWith(directory + sep)) { response.writeHead(403).end(); return; }
      if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html');
      const content = await readFile(file);
      response.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' }).end(content);
    } catch { response.writeHead(404).end(); }
  });
  await new Promise<void>((done, reject) => { server.once('error', reject); server.listen(4321, '127.0.0.1', done); });
  return async () => { server.closeAllConnections(); await new Promise<void>(done => server.close(() => done())); };
}
