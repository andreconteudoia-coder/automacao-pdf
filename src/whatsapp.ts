import * as wppconnect from '@wppconnect-team/wppconnect';
import { productMap } from './utils.js';


let client: any;

export async function initWhatsApp() {
  client = await wppconnect.create({
    session: 'session-bot',
    catchQR: (base64Qr, asciiQR) => {
      console.log('Escaneie o QR Code:');
      console.log(asciiQR);
    },
  });
}

export async function enviarWhatsApp(numero: string, produto: string) {
  try {
    const pdf = getPdfByProduto(produto);

    if (!pdf) {
      console.log('Produto não encontrado:', produto);
      return;
    }

    await client.sendFile(
      `${numero}@c.us`,
      pdf,
      'material.pdf',
      'Aqui está seu material 📄🔥'
    );

    console.log('Enviado para:', numero);

  } catch (error) {
    console.error('Erro ao enviar:', error);
  }
}

// 📁 MAPA DE PRODUTOS
function getPdfByProduto(produto: string): string | undefined {
  const mapa: Record<string, string> = {
    'ebook_oracao': 'https://drive.google.com/SEU_LINK_ORACAO',
    'ebook_emagrecimento': 'https://drive.google.com/SEU_LINK_EMAGRECIMENTO',
  };

  return mapa[produto.toLowerCase()];
}

