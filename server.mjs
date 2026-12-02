// The showcase, served locally, with somewhere for comments to live.
// node lab/showcase/server.mjs [port]   (the `showcase` launch config, port 5205)
//
// Noah, Nov 30, in chat: "i want this repo to be a hub i can keep uploading stuff to - and a place where mason can
// leave comments, in a set window." The pages are static; only comments need a server. Here they're saved to
// .data/comments.json (kept out of git). Once the showcase is hosted, the same two calls point at a hosted store:
// set LIB.commentsApi in library.js. Which store is Noah's call; nothing is chosen yet.
//
//   GET  /api/comments?piece=01   the comments on a piece, oldest first (all of them without ?piece)
//   POST /api/comments            { piece, name, text, at, where }  ->  the saved comment, with its id and date
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const port = Number(process.argv[2]) || 5205;
const DATA = join(root, '.data'), FILE = join(DATA, 'comments.json');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.md': 'text/markdown; charset=utf-8', '.txt': 'text/plain',
  '.m4a': 'audio/mp4', '.mp3': 'audio/mpeg', '.webm': 'audio/webm', '.wav': 'audio/wav' };

const load = async () => { try { return JSON.parse(await readFile(FILE, 'utf8')); } catch { return []; } };
let queue = Promise.resolve();
const save = (list) => (queue = queue.then(async () => { await mkdir(DATA, { recursive: true }); await writeFile(FILE, JSON.stringify(list, null, 1)); }));
const send = (res, code, body, type = 'application/json') => res.writeHead(code, { 'content-type': type, 'x-robots-tag': 'noindex', 'cache-control': 'no-store' }).end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, n);

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/api/comments') {
    if (req.method === 'GET') {
      const piece = url.searchParams.get('piece');
      const list = await load();
      return send(res, 200, piece ? list.filter((c) => c.piece === piece) : list);
    }
    if (req.method === 'POST') {
      let raw = '';
      for await (const chunk of req) { raw += chunk; if (raw.length > 20000) return send(res, 413, { error: 'too long' }); }
      let b; try { b = JSON.parse(raw); } catch { return send(res, 400, { error: 'not json' }); }
      const c = { id: 'c-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6), piece: clean(b.piece, 40), name: clean(b.name, 80),
        text: clean(b.text, 4000), at: Math.max(0, Math.round(Number(b.at) || 0)), where: clean(b.where, 120), date: new Date().toISOString() };
      if (!c.piece || !c.text) return send(res, 400, { error: 'a piece and some words are needed' });
      const list = await load(); list.push(c); await save(list);
      return send(res, 201, c);
    }
    return send(res, 405, { error: 'GET or POST' });
  }
  let path = decodeURIComponent(url.pathname);
  if (path.endsWith('/')) path += 'index.html';
  const file = normalize(join(root, path));
  if (!file.startsWith(root) || file.startsWith(DATA) || path.includes('/.')) return send(res, 404, 'not found', 'text/plain');
  try { send(res, 200, await readFile(file), types[extname(file)] || 'application/octet-stream'); }
  catch { send(res, 404, 'not found', 'text/plain'); }
}).listen(port, '127.0.0.1', () => console.log(`showcase on http://127.0.0.1:${port}/`));
