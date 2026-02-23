// ─────────────────────────────────────────────
//  router.js – handles incoming requests and
//  maps URL paths to their HTML page files
// ─────────────────────────────────────────────

const fs   = require("fs");
const path = require("path");

// Map of valid routes to their corresponding HTML files
const routes = {
  "/":         "home.html",
  "/home":     "home.html",
  "/about":    "about.html",
  "/contact":  "contact.html",
  "/services": "services.html",
};

/**
 * serveRoute – reads the correct HTML file and writes it
 * to the response, or falls back to the 404 page.
 *
 * @param {http.IncomingMessage} req
 * @param {http.ServerResponse}  res
 */
function serveRoute(req, res) {
  // Strip query strings from the URL just in case
  const urlPath = req.url.split("?")[0];

  // Serve the shared CSS stylesheet as a static asset
  if (urlPath === "/public/css/style.css") {
    const cssPath = path.join(__dirname, "public", "css", "style.css");
    fs.readFile(cssPath, "utf8", (err, content) => {
      if (err) {
        res.writeHead(404);
        res.end("CSS not found");
      } else {
        res.writeHead(200, { "Content-Type": "text/css; charset=utf-8" });
        res.end(content);
      }
    });
    return;
  }

  // Look up which file maps to this route
  const fileName = routes[urlPath];

  if (fileName) {
    // Build the absolute path to the HTML file
    const filePath = path.join(__dirname, "pages", fileName);

    // Read the file asynchronously
    fs.readFile(filePath, "utf8", (err, content) => {
      if (err) {
        // File is listed in routes but couldn't be read – serve 500
        serve500(res, err);
      } else {
        // All good – send the page with a 200 OK
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(content);
      }
    });
  } else {
    // Route not found – serve the custom 404 page
    serve404(res, urlPath);
  }
}

/** Serves the custom 404 Not Found page */
function serve404(res, urlPath) {
  const filePath = path.join(__dirname, "pages", "404.html");

  fs.readFile(filePath, "utf8", (err, content) => {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    if (err) {
      // Fallback if even the 404 page is missing
      res.end("<h1>404 – Page Not Found</h1>");
    } else {
      res.end(content);
    }
  });
}

/** Serves a plain 500 Internal Server Error response */
function serve500(res, err) {
  console.error("Server error:", err);
  res.writeHead(500, { "Content-Type": "text/html; charset=utf-8" });
  res.end("<h1>500 – Internal Server Error</h1>");
}

module.exports = { serveRoute };
