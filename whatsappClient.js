const qrcode = require('qrcode-terminal');
const { Client, LocalAuth } = require('whatsapp-web.js');

console.log('Iniciando o cliente WhatsApp...');

// Instancia o cliente com autenticação local e opções para Puppeteer
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox'
        ],
    }
});

client.on('qr', qr => {
    console.log('QR Code recebido, escaneie com seu celular.');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Conexão com o WhatsApp estabelecida com sucesso!');
});

client.on('auth_failure', msg => {
    console.error('Falha na autenticação:', msg);
});

client.on('disconnected', (reason) => {
    console.log('Cliente foi desconectado:', reason);
});

client.on('error', err => {
    console.error('Erro no cliente WhatsApp:', err);
});

console.log('Inicializando o cliente...');
client.initialize();

module.exports = client;