# Tienda Coquimbo Unido — Landing (React + Vite)

Merchandising estilo pirata / puerto: one-page responsive con compra por WhatsApp.

## Requisitos

- Node.js 20+ (recomendado la versión que pide Vite en consola)

## Instalación y uso

```bash
cd coquimbo-tienda
npm install
npm run dev
```

Abre la URL que muestra la terminal (por defecto `http://localhost:5173`).

### Otros comandos

```bash
npm run build   # genera la carpeta dist/ para producción
npm run preview # sirve el build localmente
```

## Logo

Coloca tu escudo o logo en:

`public/logo.png`

Si el archivo no existe, la web muestra un placeholder automáticamente hasta que lo agregues.

## Personalizar

- **Productos e imágenes:** `src/data/products.js` (URLs o rutas `/nombre.jpg` en `public/`).
- **Número WhatsApp:** `src/utils/whatsapp.js` (`WHATSAPP_PHONE`).
