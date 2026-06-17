const http = require('http');
const fs = require('fs/promises');

const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/error-handling' && req.method === 'POST') {
    let body = '';
    
    // Збираємо дані запиту по частинах
    req.on('data', chunk => { body += chunk; });
    
    req.on('end', async () => {
      try {
        const fileNames = JSON.parse(body);
        
        // Перевіряємо, чи отримали ми масив
        if (!Array.isArray(fileNames)) {
          throw new Error('Not an array');
        }

        // Використовуємо allSettled для паралельного виконання без зупинки при помилках
        const results = await Promise.allSettled(
          fileNames.map(name => fs.readFile(name, 'utf8'))
        );

        const successes = [];
        const failures = [];

        // Розбираємо результати
        results.forEach((result, index) => {
          if (result.status === 'fulfilled') {
            successes.push(result.value.trim()); // trim() обов'язково для чистоти
          } else {
            failures.push(fileNames[index]);
          }
        });

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ 
          successes, 
          failures, 
          total: fileNames.length 
        }));

      } catch (err) {
        // Якщо JSON некоректний або це не масив — повертаємо 400
        res.writeHead(400);
        res.end('Bad Request');
      }
    });
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(port);