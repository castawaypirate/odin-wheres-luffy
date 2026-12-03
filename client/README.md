# client

Vite + React 19 front end for Where's Luffy. Plain JavaScript (JSX).

## Run (cloned repo)

```bash
cd client
npm install
npm run dev
```

The app runs on `http://localhost:3000`. Requests to `/api` are proxied to the server on `http://localhost:8000`, so start the server first once the app calls the API (see [`../server/README.md`](../server/README.md)).

## How it was set up

1. Scaffold with the Vite React (JavaScript) template:
   ```bash
   npm create vite@latest client -- --template react
   cd client
   npm install
   ```
2. Install the router:
   ```bash
   npm install react-router
   ```
3. In `vite.config.js`, set the dev port and proxy `/api` to the server:
   ```js
   server: {
     port: 3000,
     proxy: {
       "/api": {
         target: "http://localhost:8000",
         changeOrigin: true,
       },
     },
   },
   ```
   With the proxy, the app calls `/api/...` on its own origin, and the server's `CORS_ORIGIN` only matters if a browser calls the server directly.
4. Add `jsconfig.json` so the editor's TypeScript server treats `src/` as one project, with React JSX, Vite's module resolution, and `vite/client` types for images, CSS modules and `import.meta.env`.

## Routes

| Route          | Page        |
| -------------- | ----------- |
| `/`            | Home        |
| `/game`        | Game        |
| `/leaderboard` | Leaderboard |

Routes are defined in `src/routes.jsx`. Any routing error renders `ErrorPage`.

## Scripts

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "lint": "eslint .",
  "preview": "vite preview"
}
```
