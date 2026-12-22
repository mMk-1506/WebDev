const http = require('http');
const { handleRequest } = require('./routes/router');

const PORT = process.env.PORT || 3000;
const HOST = '127.0.0.1';

const server = http.createServer(async (req, res) => {
  await handleRequest(req, res);
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}/`);
  console.log(`Routes: /home, /about, /contact (plus / -> /home redirect and 404 fallback)`);
});