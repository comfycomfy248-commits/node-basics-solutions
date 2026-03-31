const http = require('http');
const url = require('url');
const port = process.argv[2];

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  if (req.method === 'GET' && parsedUrl.pathname === '/echo') {
    const msg = parsedUrl.query.msg || '';
    res.statusCode = 200;
    res.end(msg);
  } else {
    res.statusCode = 404;
    res.end();
  }
});

server.listen(port);