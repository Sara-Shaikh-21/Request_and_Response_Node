const fs = require('fs');
const path = require('path');

const VALUES_FILE = path.join(__dirname, 'form-values.txt');

const requestHandler = (req, res) => {
  const url = req.url;
  const method = req.method;

  if (url === '/') {
    return module.exports.handleHome(req, res);
  }

  if (url === '/message' && method === 'POST') {
    return module.exports.handleMessage(req, res);
  }

  return exports.handleNotFound(req, res);
};

module.exports = requestHandler;
exports = module.exports;

exports.handleHome = (req, res) => {
  fs.readFile(VALUES_FILE, 'utf8', (err, data) => {
    const message = err ? '' : data;
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Form</title>
</head>
<body>
  <h1>${message}</h1>
  <form action="/message" method="POST">
    <input type="text" name="username">
    <button type="submit">Add</button>
  </form>
</body>
</html>`);
  });
};

module.exports.handleMessage = (req, res) => {
  const body = [];
  req.on('data', (chunk) => {
    body.push(chunk);
  });
  req.on('end', () => {
    const parsedBody = Buffer.concat(body).toString();
    const value = new URLSearchParams(parsedBody).get('username') || '';
    fs.writeFile(VALUES_FILE, value, (err) => {
      if (err) {
        console.log(err);
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Error writing file');
        return;
      }
      res.statusCode = 302;
      res.setHeader('Location', '/');
      res.end();
    });
  });
};

exports.handleNotFound = (req, res) => {
  res.writeHead(404, { 'Content-Type': 'text/html' });
  res.end('<h1>Page Not Found</h1>');
};
