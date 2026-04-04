import wppconnect from '@wppconnect-team/wppconnect';

let client: any = null;

export async function initWhatsApp() {
  try {
    client = await wppconnect.create({
      session: 'session-bot',
      catchQR: (base64Qr, asciiQR) => {
        console.log('Escaneie o QR Code:');
        console.log(asciiQR);
      },
    });
  } catch (error) {
    console.error('Erro ao iniciar WhatsApp:', error);
  }
  
}

export async function enviarWhatsApp(numero: string, produto: string) {
  try {
    if (!client) {
      console.log('WhatsApp não conectado ainda.');
      return;
    }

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

    console.log('Enviado com sucesso');

  } catch (error) {
    console.error('Erro ao enviar:', error);
  }

  function getPdfByProduto(produto: string): string | undefined {
  const mapa: Record<string, string> = {
    'ebook_oracao': 'https://drive.google.com/file/d/10x82MQOumFit0Bz4ALxZQm8__clmdBWR/view?usp=drive_link',
    'ebook_emagrecimento': 'https://drive.google.com/uc?export=download&id=ID2',
  };

  return mapa[produto.toLowerCase()];
}
}
