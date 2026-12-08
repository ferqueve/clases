// test/server.test.js · pruebas de caja negra: levantamos pulso como proceso real
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const path = require('node:path');

const PORT = 4000 + Math.floor(Math.random() * 1000);
const BASE = `http://127.0.0.1:${PORT}`;
let app;
let salida = '';
let terminado = false;

function arrancar() {
  return new Promise((resolve, reject) => {
    app = spawn(process.execPath, [path.join(__dirname, '..', 'app', 'server.js')], {
      env: { ...process.env, PORT: String(PORT), APP_NAME: 'pulso-test' }
    });
    const timer = setTimeout(() => reject(new Error('pulso no arrancó en 5 s:\n' + salida)), 5000);
    app.stdout.on('data', d => {
      salida += d;
      if (salida.includes('escuchando')) { clearTimeout(timer); resolve(); }
    });
    app.stderr.on('data', d => { salida += d; });
    app.on('exit', code => {
      terminado = true;
      clearTimeout(timer);
      reject(new Error(`pulso terminó antes de tiempo (código ${code}):\n${salida}`));
    });
  });
}

before(arrancar);
after(() => { if (!terminado) app.kill('SIGKILL'); });

test('GET / saluda con el nombre de la app', async () => {
  const res = await fetch(`${BASE}/`);
  assert.equal(res.status, 200);
  assert.match(await res.text(), /Hola desde pulso-test/);
});

test('GET /health responde ok con uptime', async () => {
  const res = await fetch(`${BASE}/health`);
  assert.equal(res.status, 200);
  const datos = await res.json();
  assert.equal(datos.status, 'ok');
  assert.equal(typeof datos.uptime, 'number');
});

test('GET /info informa el PID real del proceso', async () => {
  const datos = await (await fetch(`${BASE}/info`)).json();
  assert.equal(datos.app, 'pulso-test');
  assert.equal(datos.pid, app.pid);
});

test('GET /error devuelve 500 y lo registra como ERROR', async () => {
  const res = await fetch(`${BASE}/error`);
  assert.equal(res.status, 500);
  await new Promise(r => setTimeout(r, 100));
  assert.match(salida, /\[ERROR\]/);
});

test('SIGTERM cierra prolijamente con código 0', async () => {
  const codigo = await new Promise(resolve => {
    app.removeAllListeners('exit');
    app.on('exit', c => { terminado = true; resolve(c); });
    app.kill('SIGTERM');
  });
  assert.equal(codigo, 0);
  assert.match(salida, /SIGTERM recibido/);
});
