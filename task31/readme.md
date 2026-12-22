# Creating a Simple Web Server with Node.js

A lightweight HTTP web server built with Node.js's built-in `http` module, modular routing, asynchronous file serving, CSS styling, and a custom 404 page.

## Routes & Status Codes
- `/` -> `302` redirect to `/home`
- `/home` -> `200` (`public/home.html`)
- `/about` -> `200` (`public/about.html`)
- `/contact` -> `200` (`public/contact.html`)
- Any unknown path -> `404` (`public/404.html`)
- Non-GET/HEAD methods -> `405`
- `index.html` -> only there for static-preview compatibility.

## Decisions & Enhancements
- **Modular Routing (`routes/router.js`):** Separated route matching and MIME handling from `server.js`.
- **Async I/O:** Used `fs/promises` so file reads never block the Node.js event loop.
- **Request Logging:** Logs HTTP method, normalized path, status code, and response time for submission evidence.

## Run & Test
```bash
npm start