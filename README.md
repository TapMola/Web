# TapMola/Web

Versión compacta de Tap Mola, basada en [TapMola/Info](https://github.com/TapMola/Info/tree/1b95e47f6e72572cee5b32d1d62346449dd18f2c). Reutiliza React, Motion, Instrument Serif y Manrope, las ilustraciones CSS, la demo NFC y los recursos de marca.

## Vista previa local

Con Node.js 22.18 o posterior:

```sh
npm ci
npm run dev
```

Abre la dirección que indica Vite, normalmente [127.0.0.1:5173](http://127.0.0.1:5173/). Puedes compararla con la [web original](https://tapmola.github.io/Info/).

```sh
npm run build
npm run preview
```

El build genera un sitio estático en `dist/` con rutas relativas. GitHub Actions ejecuta el build y publica `dist/` en [GitHub Pages](https://tapmola.github.io/Web/) con cada cambio en `main`.

## Demo y contacto

La demo simula la lectura NFC en el navegador. Puedes arrastrar la tarjeta a la parte superior del móvil o activar el botón. La notificación abre el perfil ficticio de Sandra M.I., con enlaces de ejemplo, descarga de vCard y reinicio.

Los precios, el teléfono, el correo y el texto del pedido se configuran en `src/data/config.ts`. Al elegir una opción se pasa a contacto, donde WhatsApp y el correo preparan el mensaje con la cantidad y el precio total.
