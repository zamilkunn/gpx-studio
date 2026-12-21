import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const page = new URL('./dist/index.html', import.meta.url);
const port = 4173;

createServer(async (request, response) => {
  if (request.url !== '/' && request.url !== '/index.html') {
    response.writeHead(404).end();
    return;
  }

  try {
    const html = await readFile(page);
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(html);
  } catch {
    response.writeHead(500).end('GPX Studio tidak bisa dibuka.');
  }
}).listen(port, '127.0.0.1', () => {
  console.log('GPX Studio tersedia di http://127.0.0.1:' + port);
});
