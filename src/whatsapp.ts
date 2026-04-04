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

    await client.sendFile(
      `${numero}@c.us`,
      'https://drive.google.com/drive/folders/1J-9oehjvlUcouG9kNElD44GWrHq3u4sq',
      'material.pdf',
      'Aqui está seu material 📄🔥'
    );

  } catch (error) {
    console.error('Erro ao enviar:', error);
  }
}