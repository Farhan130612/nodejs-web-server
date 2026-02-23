// ─────────────────────────────────────────────
//  Assignment 6 – Simple Web Server with Node.js
//  Main entry point: server.js
// ─────────────────────────────────────────────

const http = require("http");
const { serveRoute } = require("./router");

// Port the server will listen on
const PORT = 3000;

// Create the HTTP server
// Every incoming request is handed off to our router
const server = http.createServer((req, res) => {
  console.log(`[${new Date().toISOString()}]  ${req.method}  ${req.url}`);
  serveRoute(req, res);
});

// Start listening
server.listen(PORT, () => {
  console.log(`\n  Server is running at http://localhost:${PORT}`);
  console.log(`  Routes available:`);
  console.log(`    http://localhost:${PORT}/home`);
  console.log(`    http://localhost:${PORT}/about`);
  console.log(`    http://localhost:${PORT}/contact`);
  console.log(`    http://localhost:${PORT}/services`);
  console.log(`\n  Press Ctrl+C to stop the server.\n`);
});
