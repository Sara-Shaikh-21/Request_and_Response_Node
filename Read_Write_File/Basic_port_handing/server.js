const http = require('http');

const routes = {
  '/': 'Hello World',
  '/pizza': 'This is your pizza',
  '/home': 'Welcome home',
  '/about': 'Welcome to About Us',
  '/node': 'Welcome to my Node Js project',
};

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, `http://${req.headers.host || 'localhost'}`).pathname;
  const response = routes[pathname] || 'Page Not Found';

  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(response);
});

server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
