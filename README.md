# Portafolio de Juan Sebastian Aranda Lozano

Sitio personal en español (`/`) e inglés (`/en`). Next.js, TypeScript, GSAP, WebGL y CSS propio, todo estático. Las decisiones de diseño están en `DESIGN.md`.

## Uso

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # versión de producción
npm run typecheck
npm run cv         # vuelve a generar las dos hojas de vida en PDF
```

## Dónde cambiar cada cosa

| Qué | Archivo |
| --- | --- |
| Teléfono, correo y redes | `src/content/person.ts` |
| Textos y proyectos en español | `src/content/es.ts` |
| Textos y proyectos en inglés | `src/content/en.ts` |
| Contenido de las hojas de vida | `scripts/cv.mjs` |
| Imágenes y grabaciones de los sitios | `public/img`, `public/video` |
| Colores, letra y medidas | `src/app/globals.css` |

`npm run cv` necesita Chrome o Edge instalado. Tras cambiar una hoja de vida hay que volver a publicar.

## Despliegue

Vercel detecta Next.js sin configuración ni variables de entorno. La dirección canónica sale del dominio de cada proyecto de Vercel.
