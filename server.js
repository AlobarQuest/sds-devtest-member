const http = require("node:http");
const ms = require("ms");

const COMMIT = /^[0-9a-f]{40}$/;
const commit = process.env.SOURCE_COMMIT || "";
const started = Date.now();

http
  .createServer((request, response) => {
    if (request.method === "GET" && request.url === "/running-commit") {
      if (!COMMIT.test(commit)) {
        response.writeHead(503);
        return response.end();
      }
      response.writeHead(200, { "Content-Type": "application/json" });
      return response.end(JSON.stringify({ revision: commit }));
    }
    if (request.method === "GET" && request.url === "/health") {
      response.writeHead(200, { "Content-Type": "text/plain" });
      return response.end(`up ${ms(Date.now() - started)}\n`);
    }
    response.writeHead(404);
    return response.end();
  })
  .listen(3000);
