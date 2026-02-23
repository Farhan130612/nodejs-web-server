# Assignment 6 – Simple Web Server with Node.js

A basic web server built using **only Node.js built-in modules** (`http`, `fs`, `path`) — no Express or third-party libraries. It handles multiple routes, serves styled HTML pages, and includes proper error handling.

---

## How to Run

```bash
node server.js
```

Then open your browser and visit:

| Route | Page |
|---|---|
| `http://localhost:3000/home` | Home Page |
| `http://localhost:3000/about` | About Page |
| `http://localhost:3000/services` | Services Page |
| `http://localhost:3000/contact` | Contact Page |
| `http://localhost:3000/anything-else` | Custom 404 Page |

---

## Project Structure

```
assignment6/
├── server.js              ← Entry point, creates and starts the HTTP server
├── router.js              ← Handles routing and file serving logic
├── pages/
│   ├── home.html
│   ├── about.html
│   ├── services.html
│   ├── contact.html
│   └── 404.html
└── public/
    └── css/
        └── style.css      ← Shared stylesheet served as a static asset
```

---

## How the Server Works

1. `server.js` creates an HTTP server using `http.createServer()` and starts listening on port 3000. Every incoming request is passed to `serveRoute()` from `router.js`.

2. `router.js` checks the requested URL path against a route map object. If the path matches a known route (like `/home` or `/about`), it reads the corresponding HTML file from the `pages/` directory using `fs.readFile()` asynchronously.

3. If the request is for the CSS file (`/public/css/style.css`), the router serves it with the correct `text/css` content type so the browser can apply styles to every page.

4. If the URL doesn't match any known route, the router serves the custom `404.html` page with a `404 Not Found` HTTP status code.

5. All file reads are asynchronous — the server never blocks while waiting for disk I/O, which keeps it responsive to multiple simultaneous requests.

---

## Design Decisions

- **No Express** — the assignment specifically requires the `http` module, so all routing and file serving is done manually.
- **Modular split** — `server.js` only handles setup and startup; all routing logic lives in `router.js`. This makes each file easy to read and modify independently.
- **Route map object** — instead of a long chain of `if/else` statements, routes are stored in a plain object (`{ "/home": "home.html", ... }`), which is clean and easy to extend.
- **Async file reads** — `fs.readFile` is used instead of the synchronous `fs.readFileSync` to keep the server non-blocking.
- **Shared CSS** — one stylesheet is served as a static asset and linked from all HTML pages, avoiding duplicated styles.
- **HTTP status codes** — `200` for success, `404` for unknown routes, and `500` if a file read fails unexpectedly.
