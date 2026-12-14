# Presentación · Pan Comido · Grupo: ________

> 10 minutos + 5 de preguntas. Hablan todos. Al menos una demo real.
> Antes de compartir pantalla: ningún token, contraseña ni URL de base a la vista.

## 1. El cliente (30″) · habla: ______
- ¿Qué es Pan Comido? ¿Para quién es? (la panadería, sus clientes, el bot de WhatsApp)
- ¿Qué necesita la panadería de nosotros, en una frase?

## 2. Nuestro rol (30″) · habla: ______
- ¿Qué le tocaba a DevOps y qué a desarrollo?
- ¿Qué hicimos cuando encontramos problemas en un código que no era nuestro?

## 3. La arquitectura (1′30″) · habla: ______
- Diagrama: PR → CI (secretos, dependencias, tests, compilación, imagen) → deploy a Railway → smoke.
- ¿Dónde vive cada cosa? Código, imagen, base, secretos de la app, secretos del pipeline.
- ¿Qué hace que un cambio NO llegue a producción?

## 4. La demo (2′) · habla: ______
- ¿Qué vamos a mostrar? (un run, un PR, /health, el issue del monitor, el simulacro…)
- ¿Qué tiene que notar el público?
- Plan B: capturas en ______

## 5. Decisiones (1′30″) · habla: ______
Para cada una: qué decidimos, por qué, y qué alternativa descartamos.
- PaaS (Railway) en lugar de IaaS:
- Dos pipelines (ci + deploy) con `needs`:
- Bloquear el deploy por el token:
- Versiones fijas (SHA / digest):
- Datos de ejemplo en la base: sí / no, porque…
- Página de mantenimiento mientras tanto:

## 6. Lo que salió mal (1′30″) · habla: ______
- Un problema real: ¿qué pasó?
- ¿Cómo nos dimos cuenta? (log, job en rojo, alerta…)
- ¿Cómo lo resolvimos? ¿Qué haríamos para que no se repita?

## 7. Qué nos llevamos (1′30″) · hablan todos
- ______: "Me llevo…"
- ______: "Me llevo…"
- ______: "Me llevo…"

## 8. Lo que sigue (1′) · habla: ______
- Con una semana más, ¿qué agregaríamos? (staging, migraciones, monitor externo, alertas…)
- ¿Qué le recomendaríamos a la panadería antes de usar el sistema en serio?

## Preguntas difíciles que nos pueden hacer
1. ______ → respuesta: ______
2. ______ → respuesta: ______
