// Serve only the exercise. Never expose a directory of readers' local files.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const page = readFileSync(new URL('index.html', import.meta.url));

export function server() {
  return createServer((request, response) => {
    const end = (status, text, html = false) => {
      response.writeHead(status, {
        'Content-Type': (html ? 'text/html' : 'text/plain') + '; charset=utf-8',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'no-referrer',
        'Cache-Control': 'no-store',
        'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; frame-ancestors 'none'; form-action 'none'; base-uri 'none'",
        ...(status === 405 ? {Allow:'GET, HEAD'} : {})
      });
      response.end(request.method === 'HEAD' ? undefined : text);
    };
    if (!['GET','HEAD'].includes(request.method)) return end(405,'Read only');
    const path = request.url.split('?')[0];
    if (path === '/healthz') return end(200,'ok');
    if (path === '/' || path === '/index.html') return end(200,page,true);
    end(404,'Unknown path');
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT || 3000);
  const app = server().listen(port, '0.0.0.0', () => console.log('Listening on port',port));
  process.once('SIGTERM', () => app.close());
}
