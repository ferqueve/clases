// app/server.js · Node puro, sin dependencias
const http = require('http');
const os = require('os');

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || 'pulso';
const inicio = Date.now();
let visitas = 0;

function log(nivel, msg) {
  const linea = `${new Date().toISOString()} [${nivel}] ${msg}`;
  nivel === 'ERROR' ? console.error(linea) : console.log(linea);
}

function json(res, codigo, datos) {
  res.writeHead(codigo, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(datos, null, 2) + '\n');
}

const server = http.createServer((req, res) => {
  visitas++;
  log('INFO', `${req.method} ${req.url}`);

  if (req.url === '/health') {
    return json(res, 200, {
      status: 'ok',
      uptime: Math.round((Date.now() - inicio) / 1000)
    });
  }
  if (req.url === '/info') {
    return json(res, 200, {
      app: APP_NAME, host: os.hostname(), pid: process.pid,
      usuario: os.userInfo().username, node: process.version, visitas
    });
  }
  if (req.url === '/error') {
    log('ERROR', 'Error simulado solicitado por el cliente');
    return json(res, 500, { status: 'error', detalle: 'Error simulado' });
  }
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(`Hola desde ${APP_NAME} en ${os.hostname()} (PID ${process.pid})\n`);
});

server.listen(PORT, () =>
  log('INFO', `${APP_NAME} escuchando en puerto ${PORT} (PID ${process.pid})`));

function apagar(senal) {
  log('INFO', `${senal} recibido, cerrando prolijamente...`);
  server.close(() => {
    log('INFO', 'Servidor cerrado. ¡Chau!');
    process.exit(0);
  });
}
process.on('SIGTERM', () => apagar('SIGTERM'));
process.on('SIGINT', () => apagar('SIGINT'));
