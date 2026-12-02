import { execFile } from 'node:child_process';
import { createReadStream, watch } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const output = join(root, 'dist');
const base = process.env.SITE_BASE || '/';
const port = Number(process.env.PORT || 4173);
const mime = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.xml': 'application/xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.webm': 'video/webm', '.pdf': 'application/pdf',
};

const exec = promisify(execFile);
async function build() {
  const result = await exec(process.execPath, [join(root, 'scripts', 'build.mjs')]);
  process.stdout.write(result.stdout);
}
await build();

if (process.argv.includes('--watch')) {
  let rebuild = Promise.resolve();
  let timer;
  for (const directory of ['content', 'src', 'scripts']) {
    watch(join(root, directory), { recursive: true }, () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        rebuild = rebuild.then(build).catch((error) => console.error(error.stderr || error.message));
      }, 150);
    });
  }
}

createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (!pathname.startsWith(base)) throw new Error('Wrong path prefix');
    let file = resolve(output, pathname.slice(base.length));
    if (!(file === output || file.startsWith(output + sep))) throw new Error('Outside preview');
    if ((await stat(file)).isDirectory()) {
      if (!pathname.endsWith('/')) {
        res.writeHead(308, { Location: pathname + '/' }).end();
        return;
      }
      file = join(file, 'index.html');
    }
    const { size } = await stat(file);
    const headers = { 'Accept-Ranges': 'bytes', 'Content-Type': mime[extname(file)] || 'application/octet-stream' };
    const range = req.headers.range?.match(/^bytes=(\d*)-(\d*)$/);
    if (range && (range[1] || range[2])) {
      const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
      const end = range[1] && range[2] ? Math.min(size - 1, Number(range[2])) : size - 1;
      if (start > end || start >= size) {
        res.writeHead(416, { 'Content-Range': 'bytes */' + size }).end();
        return;
      }
      res.writeHead(206, { ...headers, 'Content-Range': 'bytes ' + start + '-' + end + '/' + size, 'Content-Length': end - start + 1 });
      if (req.method === 'HEAD') res.end();
      else createReadStream(file, { start, end }).pipe(res);
      return;
    }
    res.writeHead(200, { ...headers, 'Content-Length': size });
    if (req.method === 'HEAD') res.end();
    else createReadStream(file).pipe(res);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Page not found');
  }
}).listen(port, '127.0.0.1', () => console.log('Local: http://127.0.0.1:' + port + base));
