# Diseño

**Idea.** Un cuarto a oscuras donde la única luz sale de las pantallas de los proyectos. La página es blanco sobre negro; el color nunca es decorativo, siempre viene de un proyecto.

## Piezas

- **Luz** (`src/components/Light.tsx`): lienzo WebGL fijo detrás del contenido. Todo elemento con `data-light="ruta.webp"` emite un resplandor con los colores de esa imagen o de su video. El color dominante se publica en `--light` y lo usan viñetas, subrayados, foco y selección.
- **Escenario** (`src/components/Scene.tsx`): los proyectos en línea pasan uno a uno con el desplazamiento. En celular, sin JavaScript o con movimiento reducido son bloques normales.
- **Muro** (`src/components/Stack.tsx`): elegir una tecnología enciende las pantallas de los proyectos que la usan.

## Reglas

- Fondo `#060607`, texto `#f4f4f2`, secundario `#d2d2d8`. Nada de colores fijos de acento.
- Una sola familia, Mona Sans, con ancho variable (100 a 112 %).
- Botones en píldora; pantallas con esquinas de 14 px.
- Todo texto cumple contraste AA medido contra el resplandor, no solo contra el negro. Al subir la potencia de la luz hay que volver a medir.
- Movimiento: entra, se enciende y se queda quieto. Respeta `prefers-reduced-motion` y hay un botón para pausar.
- No se nombran proveedores de pagos ni de facturación.
