// server.js (phase 2)
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const indexPath = path.join(__dirname, 'index.html');

const server = http.createServer((req, res) => {
  // فقط نرسل ملف index.html لكل طلب (ببساطة لمرحلة 2)
  fs.readFile(indexPath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading index.html', err);
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('500 Internal Server Error');
    }

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
