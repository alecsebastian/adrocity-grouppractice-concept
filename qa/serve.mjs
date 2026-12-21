// Minimal static server for the out/ export, mirroring Netlify's trailing-slash handling.
// Usage: node qa/serve.mjs [port]
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
const root = path.resolve("out");
const port = Number(process.argv[2] ?? 3200);
const brCache = new Map();
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".avif": "image/avif", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".xml": "application/xml", ".txt": "text/plain", ".json": "application/json", ".ico": "image/x-icon", ".mp4": "video/mp4" };
http
  .createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let f = path.join(root, p);
    if (!f.startsWith(root)) return res.writeHead(403).end();
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
    if (!fs.existsSync(f)) {
      const nf = path.join(root, "404.html");
      res.writeHead(404, { "content-type": types[".html"] });
      return fs.createReadStream(nf).pipe(res);
    }
    const ext = path.extname(f);
    const immutable = p.startsWith("/_next/static/") || p.startsWith("/img/");
    const type = types[ext] ?? (p.endsWith("opengraph-image") ? "image/png" : "application/octet-stream");
    const headers = { "content-type": type, "cache-control": immutable ? "public, max-age=31536000, immutable" : "no-cache" };
    // Compress text like Netlify's CDN does, so Lighthouse sees realistic transfer sizes.
    const text = /text|javascript|json|xml|svg/.test(type);
    // Compressed once per file and cached, so the server never competes with the browser under test.
    if (text && /\bbr\b/.test(req.headers["accept-encoding"] ?? "")) {
      const key = `${f}:${fs.statSync(f).mtimeMs}`; // mtime in the key, so a rebuild is never served stale
      let body = brCache.get(key);
      if (!body) brCache.set(key, (body = zlib.brotliCompressSync(fs.readFileSync(f))));
      res.writeHead(200, { ...headers, "content-encoding": "br", vary: "accept-encoding" });
      return res.end(body);
    }
    res.writeHead(200, headers);
    fs.createReadStream(f).pipe(res);
  })
  .listen(port, () => console.log(`serving out/ on http://localhost:${port}`));
