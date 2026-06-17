const http = require('http');
const crypto = require('crypto');

const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/threadpool-limit' && req.method === 'GET') {
    const start = Date.now();
    const tasks = 8;
    let completed = 0;

    // Створюємо масив з 8 промісів для крипто-задач
    const cryptoPromises = Array.from({ length: tasks }).map(() => {
      return new Promise((resolve, reject) => {
        crypto.pbkdf2('secret', 'salt', 100000, 64, 'sha512', (err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    });

    // Чекаємо завершення всіх 8 задач
    Promise.all(cryptoPromises).then(() => {
      const durationMs = Date.now() - start;
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ tasks, durationMs }));
    });
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(port);