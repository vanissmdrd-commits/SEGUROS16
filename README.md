# Seguros de Coche (React + Netlify + Mailgun)

## Desarrollo
```bash
npm i
npm run dev
```

## Despliegue en Netlify
- Build command: `npm run build`
- Publish dir: `dist`
- Variables: `MAILGUN_API_KEY`, `MAILGUN_DOMAIN`, `FROM_EMAIL`
- Activa Netlify KV y Scheduled Functions.

## Uso
- Guarda pólizas con periodicidad (anual/semestral).
- Aviso por email 45 días antes del vencimiento.
- Botón para cambiar tema/colores e imprimir informe.
- Botón para enviar email de **prueba** (`/.netlify/functions/send-test`).