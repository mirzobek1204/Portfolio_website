import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.mjs': 'text/javascript',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.pdf': 'application/pdf',
  '.docx':
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.txt': 'text/plain',
};
const root = path.resolve('dist');
const port = Number(process.env.PORT || 4173);
http
  .createServer((req, res) => {
    try {
      let file = decodeURIComponent(
        new URL(req.url, 'http://localhost').pathname,
      );
      if (file.endsWith('/')) file += 'index.html';
      const full = path.resolve(root, '.' + file);
      if (!full.startsWith(root + path.sep) || !fs.statSync(full).isFile())
        throw Error();
      const ext = path.extname(full);
      res.writeHead(200, {
        'Content-Type': mime[ext] || 'application/octet-stream',
        'Cache-Control': ['.webp', '.woff2', '.jpg'].includes(ext)
          ? 'public, max-age=86400'
          : 'no-cache',
        'Content-Length': fs.statSync(full).size,
      });
      fs.createReadStream(full)
        .on('error', () => res.destroy())
        .pipe(res);
    } catch {
      res.writeHead(404).end('Page not found');
    }
  })
  .listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port));
