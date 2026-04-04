let client: any = null;

// INICIALIZA
export async function initWhatsApp() {
  client = await wppconnect.create({
    session: 'session-bot',
    catchQR: (base64Qr, asciiQR) => {
      console.log('Escaneie o QR Code:');
      console.log(asciiQR);
    },
  });
}

// VERIFICA SE ESTÁ PRONTO
function isClientReady() {
  return client !== null;
}

// ENVIO
export async function enviarWhatsApp(numero: string, produto: string) {
  try {
    if (!isClientReady()) {
      console.log('WhatsApp ainda não está pronto.');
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

    console.log('Enviado para:', numero);

  } catch (error) {
    console.error('Erro ao enviar:', error);
  }
  
}