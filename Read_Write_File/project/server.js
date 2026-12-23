const http = require('http');
const fs = require('fs');
const path = require('path');

const MESSAGE_FILE = path.join(__dirname, 'message.txt');
const PORT = process.env.PORT || 3000;

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderPage(message) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Message</title>
</head>
<body>
  <h1>${escapeHtml(message)}</h1>
  <form action="/" method="POST">
    <input type="text" name="message" placeholder="Type a message">
    <button type="submit">Send</button>
  </form>
</body>
</html>`;
}

const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, `http://${req.headers.host || 'localhost'}`).pathname;

  if (pathname === '/' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      const message = new URLSearchParams(body).get('message') || '';
      fs.writeFile(MESSAGE_FILE, message, (err) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'text/plain' });
          res.end('Error saving message');
          return;
        }
        res.writeHead(302, { Location: '/' });
        res.end();
      });
    });
    return;
  }

  if (pathname === '/' && req.method === 'GET') {
    fs.readFile(MESSAGE_FILE, 'utf8', (err, data) => {
      const message = err && err.code === 'ENOENT' ? '' : data || '';
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(renderPage(message));
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Page Not Found');
});

server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
