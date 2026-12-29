import 'dotenv/config';
import express from 'express';
import path from 'path';
import apiRouter from './server/routes/api';
import { buildSitemapXml, fetchLiveSheetItems } from './server/services/liveSheetService';

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  // JSON Body Parser for API routes
  app.use(express.json());

  // Dynamic XML Sitemap (registered BEFORE Vite middleware & static serving)
  app.get('/sitemap.xml', async (_req, res) => {
    try {
      const result = await fetchLiveSheetItems(false);
      const xml = buildSitemapXml(result.items);
      res.setHeader('Content-Type', 'application/xml; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=300, stale-while-revalidate=600');
      return res.status(200).send(xml);
    } catch (error) {
      console.error('Error generating dynamic /sitemap.xml:', error);
      const fallbackXml = buildSitemapXml([]);
      res.setHeader('Content-Type', 'application/xml; charset=utf-8');
      return res.status(200).send(fallbackXml);
    }
  });

  // Mount API routes FIRST
  app.use('/api', apiRouter);

  // Vite middleware for development vs static files for production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`The Wantiva Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
