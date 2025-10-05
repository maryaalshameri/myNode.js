// server.js (phase 3 - advanced routing)
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const indexPath = path.join(__dirname, 'index.html');

const sendIndex = (res) => {
  fs.readFile(indexPath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading index.html', err);
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('500 Internal Server Error');
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(data);
  });
};

const server = http.createServer((req, res) => {
  const url = req.url;
  // Route: root => index.html
  if (url === '/' || url === '/index.html') {
    return sendIndex(res);
  }

  // API route example
  if (url === '/api/ping') {
    const payload = { message: 'pong', time: new Date().toISOString() };
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify(payload));
  }

  // Unknown route => 404 Not Found
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('404 Not Found');
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
