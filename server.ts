import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  handleAiFlirtRequest,
  handleAiPopupRequest,
  handleAiRoastRequest,
  handleHealthRequest,
} from './server/aiEngine';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '256kb' }));

app.get('/api/health', async (req, res) => {
  await handleHealthRequest(req, res);
});

app.post('/api/ai/roast', async (req, res) => {
  await handleAiRoastRequest(req, res);
});

app.post('/api/ai/flirt', async (req, res) => {
  await handleAiFlirtRequest(req, res);
});

app.post('/api/ai/popup', async (req, res) => {
  await handleAiPopupRequest(req, res);
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Vexation server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
