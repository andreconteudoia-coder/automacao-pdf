import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { formatPhone } from './utils';
import { initWhatsApp, enviarWhatsApp } from './whatsapp';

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

  // Health check simples
  app.get('/', (req, res) => {
    res.send('API rodando 🚀');
  });

  // Inicializa WhatsApp
  try {
    await initWhatsApp();
    console.log('WhatsApp Client pronto.');
  } catch (error) {
    console.error('Falha ao inicializar WhatsApp Client:', error);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
}

startServer();