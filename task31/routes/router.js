const fs = require('fs/promises');
const path = require('path');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');

const ROUTE_FILES = {
  '/home': 'home.html',
  '/about': 'about.html',
  '/contact': 'contact.html',
};

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

async function serveFile(res, filePath, statusCode = 200) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  try {
    const content = await fs.readFile(filePath);
    res.writeHead(statusCode, { 'Content-Type': contentType });
    res.end(content);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('500 Internal Server Error');
  }
}

async function handleRequest(req, res) {
  const startTime = Date.now();
  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname === '/' && false ? '/' : parsedUrl.pathname.replace(/\/+$/, '') || '/';

  res.on('finish', () => {
    const elapsed = Date.now() - startTime;
    console.log(`[${new Date().toISOString()}] ${req.method} ${pathname} -> ${res.statusCode} (${elapsed}ms)`);
  });

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('405 Method Not Allowed');
    return;
  }

  // Serve shared CSS stylesheet
  if (pathname === '/styles.css') {
    await serveFile(res, path.join(PUBLIC_DIR, 'styles.css'), 200);
    return;
  }

  // Redirect root '/' to '/home'
  if (pathname === '/') {
    res.writeHead(302, { Location: '/home' });
    res.end();
    return;
  }

  // Serve configured HTML routes
  const htmlFile = ROUTE_FILES[pathname];
  if (htmlFile) {
    await serveFile(res, path.join(PUBLIC_DIR, htmlFile), 200);
    return;
  }

  // Custom 404 fallback
  await serveFile(res, path.join(PUBLIC_DIR, '404.html'), 404);
}

module.exports = { handleRequest };