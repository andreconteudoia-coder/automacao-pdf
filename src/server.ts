import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { formatPhone } from './utils.js';
import { initWhatsApp, enviarWhatsApp } from './whatsapp.js';

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  // Middlewares
  app.use(cors());
  app.use(bodyParser.json());

  // Endpoint Webhook
 app.post('/webhook', async (req, res) => {
  try {
    const { customer, product } = req.body;

    console.log('Webhook recebido:', JSON.stringify(req.body, null, 2));

    if (!customer?.phone || !product?.name) {
      console.warn('Dados incompletos no webhook.');
      return res.status(400).json({ error: 'Dados incompletos' });
    }

    const telefone = formatPhone(customer.phone);
    const produto = product.name;

    await enviarWhatsApp(telefone, produto);

    return res.status(200).json({ success: true });

  } catch (error) {
    console.error('Erro no webhook:', error);
    return res.status(500).json({ error: 'Erro interno' });
  }
});

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', whatsapp: 'initializing' });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Inicializa o WhatsApp Client antes de subir o servidor
  try {
    await initWhatsApp();
    console.log('WhatsApp Client pronto.');
  } catch (error) {
    console.error('Falha ao inicializar WhatsApp Client:', error);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log('Para rodar localmente:');
    console.log('1. npm install');
    console.log('2. node src/server.ts');
  });
}

startServer();
