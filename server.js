// Tiny static server for the demo shop. Usage: node server.js [port]
const http = require('http');
const fs = require('fs');
const path = require('path');
const port = Number(process.argv[2] || process.env.PORT || 3000);
http.createServer((req, res) => {
  const f = path.join(__dirname, 'index.html');
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  fs.createReadStream(f).pipe(res);
}).listen(port, () => console.log(`demo shop on http://localhost:${port}`));
