const http = require('http');

const server = http.createServer((req, res) => {
    res.end("This is Dev Environment");
});

server.listen(3000);