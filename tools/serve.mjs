// node tools/serve.mjs [папка] [порт] [--shots]; приём кадров включается только флагом --shots
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'
const arg = process.argv.slice(2).filter((a) => !a.startsWith('--')), shots = process.argv.includes('--shots'), root = path.resolve(arg[0] || 'web'), port = +(arg[1] || 8790), MAX = 15e6
const T = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css', json: 'application/json', jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', glb: 'model/gltf-binary', svg: 'image/svg+xml' }
http.createServer((q, r) => {
  const end = (c, m = '') => { r.writeHead(c); r.end(m) }; let p; try { p = decodeURIComponent(new URL(q.url, 'http://x').pathname) } catch { return end(400) }
  if (q.method === 'POST') {
    const n = p.slice(6), from = q.headers.origin; if (!shots || !p.startsWith('/shot/') || !/^[a-z0-9_-]+(\.(jpg|png))?$/i.test(n) || (from && from !== 'http://' + q.headers.host) || q.headers['sec-fetch-site'] === 'cross-site') return end(403)
    const b = []; let size = 0; q.on('data', (d) => { if ((size += d.length) > MAX) { end(413); q.destroy() } else b.push(d) }); return q.on('end', () => { fs.mkdirSync('shots', { recursive: true }); if (n === 'log') fs.appendFileSync('shots/log.txt', Buffer.concat(b) + '\n'); else fs.writeFileSync('shots/' + n, Buffer.concat(b)); end(200, 'ok') })
  }
  let f = path.join(root, p); if (f.endsWith(path.sep)) f += 'index.html'
  if (!f.startsWith(root + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return end(404)
  r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-store' }); fs.createReadStream(f).pipe(r) }).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port))
