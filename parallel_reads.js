const http = require('http');
const fs = require('fs/promises');

const port = process.argv[2] || 3000;

const server = http.createServer(async (req, res) => {
  if (req.url === '/parallel' && req.method === 'GET') {
    try {
      const start = Date.now();
      
      // Використовуємо Promise.all для паралельного виконання
      const [a, b, c] = await Promise.all([
        fs.readFile('a.txt', 'utf8'),
        fs.readFile('b.txt', 'utf8'),
        fs.readFile('c.txt', 'utf8')
      ]);
      
      const elapsedMs = Date.now() - start;

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ 
        combined: a.trim() + b.trim() + c.trim(), 
        elapsedMs 
      }));
    } catch (err) {
      res.writeHead(500);
      res.end(JSON.stringify({ error: 'Internal Server Error' }));
    }
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(port, () => {
  console.log(`Parallel server running on port ${port}`);
});