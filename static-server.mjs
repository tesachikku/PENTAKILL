import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve(".");
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "0.0.0.0";
const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".wav": "audio/wav",
};

function resolveRequestPath(url) {
  const pathname = decodeURIComponent(new URL(url, `http://${host}:${port}`).pathname);
  const requested = pathname === "/" ? "/index.html" : pathname;
  const filePath = normalize(join(root, requested));
  return filePath.startsWith(root) ? filePath : null;
}

createServer((request, response) => {
  const filePath = resolveRequestPath(request.url || "/");
  const fileStat = filePath && existsSync(filePath) ? statSync(filePath) : null;
  if (!filePath || !fileStat?.isFile()) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  const contentType = mimeTypes[extname(filePath).toLowerCase()] || "application/octet-stream";
  const range = request.headers.range;
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (match) {
      const start = match[1] ? Number(match[1]) : 0;
      const end = match[2] ? Number(match[2]) : fileStat.size - 1;
      const safeEnd = Math.min(end, fileStat.size - 1);
      if (start <= safeEnd) {
        response.writeHead(206, {
          "Accept-Ranges": "bytes",
          "Cache-Control": "no-store",
          "Content-Length": safeEnd - start + 1,
          "Content-Range": `bytes ${start}-${safeEnd}/${fileStat.size}`,
          "Content-Type": contentType,
        });
        createReadStream(filePath, { start, end: safeEnd }).pipe(response);
        return;
      }
    }
    response.writeHead(416, {
      "Content-Range": `bytes */${fileStat.size}`,
    });
    response.end();
    return;
  }

  response.writeHead(200, {
    "Accept-Ranges": "bytes",
    "Cache-Control": "no-store",
    "Content-Length": fileStat.size,
    "Content-Type": contentType,
  });
  createReadStream(filePath).pipe(response);
}).listen(port, host, () => {
  console.log(`PENTAKILL test server: http://localhost:${port}`);
});
