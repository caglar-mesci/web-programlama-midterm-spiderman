import { defineConfig, loadEnv } from 'vite';
import { apiHandler } from './server/endpoints.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'TMDB_');
  function attachApi(server) {
    const token = () => process.env.TMDB_READ_ACCESS_TOKEN || env.TMDB_READ_ACCESS_TOKEN;
    const handlers = Object.fromEntries(['films', 'film', 'people', 'person'].map((key) => [key, apiHandler(key, token)]));
    server.middlewares.use((req, res, next) => {
      const pathname = new URL(req.url, 'http://localhost').pathname;
      if (!pathname.startsWith('/api/')) return next();
      const name = pathname.slice(5);
      if (Object.hasOwn(handlers, name)) return handlers[name](req, res);
      res.statusCode = 404;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ error: 'NOT_FOUND' }));
    });
  }
  return {
    oxc: { jsx: { runtime: 'automatic' } },
    plugins: [{ name: 'local-tmdb-api', configureServer: attachApi, configurePreviewServer: attachApi }],
  };
});
