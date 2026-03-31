const http = require('http');
const url = require('url');
const port = process.argv[2];

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  if (req.method === 'GET' && parsedUrl.pathname === '/sum') {
    const a = Number(parsedUrl.query.a);
    const b = Number(parsedUrl.query.b);

    res.setHeader('Content-Type', 'application/json');

    if (isNaN(a) || isNaN(b)) {
      res.statusCode = 400;
      res.end(JSON.stringify({ error: "Invalid numbers" }));
    } else {
      res.statusCode = 200;
      res.end(JSON.stringify({ sum: a + b }));
    }
  } else {
    res.statusCode = 404;
    res.end();
  }
});

server.listen(port);