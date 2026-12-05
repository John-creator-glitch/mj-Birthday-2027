const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname);
const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".mp3": "audio/mpeg",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".vtt": "text/vtt",
  ".webp": "image/webp",
  ".woff2": "font/woff2"
};

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    res.writeHead(400).end("Bad request");
    return;
  }

  if (pathname === "/") pathname = "/index.html";
  const file = path.resolve(root, `.${pathname.replace(/\//g, path.sep)}`);
  const normalizedFile = file.toLowerCase();
  const normalizedRoot = root.toLowerCase();
  if (
    normalizedFile !== normalizedRoot &&
    !normalizedFile.startsWith(`${normalizedRoot}${path.sep}`)
  ) {
    res.writeHead(403).end("Forbidden");
    return;
  }

  fs.stat(file, (statError, stat) => {
    if (statError || !stat.isFile()) {
      res.writeHead(404).end("Not found");
      return;
    }

    const headers = {
      "Accept-Ranges": "bytes",
      "Cache-Control": "no-store",
      "Content-Type": types[path.extname(file).toLowerCase()] || "application/octet-stream"
    };
    const range = req.headers.range && /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);

    if (range) {
      const start = range[1]
        ? Number(range[1])
        : Math.max(0, stat.size - Number(range[2]));
      const end =
        range[1] && range[2]
          ? Math.min(Number(range[2]), stat.size - 1)
          : stat.size - 1;

      if (
        !Number.isSafeInteger(start) ||
        !Number.isSafeInteger(end) ||
        start < 0 ||
        start > end ||
        start >= stat.size
      ) {
        res.writeHead(416, { "Content-Range": `bytes */${stat.size}` }).end();
        return;
      }

      headers["Content-Length"] = end - start + 1;
      headers["Content-Range"] = `bytes ${start}-${end}/${stat.size}`;
      res.writeHead(206, headers);
      if (req.method === "HEAD") {
        res.end();
        return;
      }

      fs.createReadStream(file, { start, end }).pipe(res);
      return;
    }

    headers["Content-Length"] = stat.size;
    res.writeHead(200, headers);
    if (req.method === "HEAD") {
      res.end();
      return;
    }

    fs.createReadStream(file).pipe(res);
  });
});

server.listen(4177, "127.0.0.1", () => {
  console.log("Preview: http://127.0.0.1:4177/kingdom.html");
});

server.on("error", (error) => {
  console.error("Preview server failed:", error.message);
  process.exitCode = 1;
});
