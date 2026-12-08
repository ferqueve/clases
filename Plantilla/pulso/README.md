# pulso 💓

Mini-app del curso **Infraestructura y DevOps**. Node puro, sin dependencias.

| Ruta | Devuelve |
|---|---|
| `/` | Saludo con host y PID |
| `/health` | Estado y uptime |
| `/info` | Usuario, PID, versión de Node y visitas |
| `/error` | Un 500 simulado (se escribe en stderr) |

```bash
npm start        # levanta en el puerto 3000 (o el de $PORT)
npm test         # tests automatizados con node:test
```

## Cómo trabajamos en este repo

1. `main` está protegida: **nadie hace push directo**.
2. Cada cambio va en una rama: `feat/...`, `fix/...`, `test/...`.
3. Se abre un Pull Request y otra persona del grupo lo revisa.
4. Solo se hace merge si `npm test` pasa.
