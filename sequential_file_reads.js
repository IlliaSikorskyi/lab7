const http = require('http');
const fs = require('fs/promises');

// Отримуємо порт з аргументів командного рядка або використовуємо 3000
const port = process.argv[2] || 3000;

const server = http.createServer(async (req, res) => {
  // Обробка запиту GET /sequential
  if (req.url === '/sequential' && req.method === 'GET') {
    try {
      const start = Date.now();
      
      // Читаємо файли та обрізаємо зайві символи переносу рядка через .trim()
      const a = (await fs.readFile('a.txt', 'utf8')).trim();
      const b = (await fs.readFile('b.txt', 'utf8')).trim();
      const c = (await fs.readFile('c.txt', 'utf8')).trim();
      
      const elapsedMs = Date.now() - start;

      // Повертаємо JSON
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ combined: a + b + c, elapsedMs }));
    } catch (err) {
      // Якщо файли не знайдені або сталася помилка
      res.writeHead(500);
      res.end(JSON.stringify({ error: 'Internal Server Error' }));
    }
  } else {
    // Обробка всіх інших маршрутів
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(port, () => {
  console.log(`Сервер запущено на порту ${port}`);
});