const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  const url = req.url;
  const method = req.method;

  if (url === '/') {
    fs.readFile('form-values.txt', 'utf8', (err, data) => {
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
    return;
  }

  if (url === '/message' && method === 'POST') {
    const body = [];
    req.on('data', (chunk) => {
      body.push(chunk);
    });
    req.on('end', () => {
      const parsedBody = Buffer.concat(body).toString();
      const formValues = parsedBody.split('=');
      const value = formValues[1];
      fs.writeFile('form-values.txt', value, (err) => {
        if (err) {
          console.log(err);
          res.writeHead(500, { 'Content-Type': 'text/plain' });
          res.end('Error writing file');
          return;
        }
        res.statusCode = 302;
        res.setHeader('Location', '/');
        return res.end();
      });
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/html' });
  res.end('<h1>Page Not Found</h1>');
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
