# Football League · Edición 94

Juego de fútbol 3D para navegador desarrollado con Three.js y JavaScript. Incluye partidos de 11 contra 11 frente a la CPU, una cinemática de 1994 y series de cinco penales.

## Jugar desde el repositorio

El juego ya está compilado. Desde la carpeta que contiene `index.html`, inicia un servidor HTTP local con Python 3.

```sh
python3 -m http.server 8741 --bind 127.0.0.1
```

Abre [Football League](http://127.0.0.1:8741/) en un navegador con WebGL 2 y DecompressionStream. En Windows puedes usar `py -m http.server 8741 --bind 127.0.0.1`. Abrir el HTML directamente desde el disco puede bloquear la carga de los modelos.

## Controles

| Acción | Teclas |
|---|---|
| Mover o apuntar | WASD o flechas |
| Acelerar | Shift |
| Pase corto o robo / pase largo | J / L |
| Cargar y disparar | Mantener K y soltar |
| Efecto en el partido | Z o X al soltar K |
| Elevar el balón / cambiar de jugador | Espacio / Q |
| Estadísticas / pausa / repetir al finalizar | E / P / R |
| Cámara automática / otras vistas | 0 / 1–9 o C |
| Clima / hinchada / narrador | T / H / N |
| Volver al menú | Escape |

En Penales, usa Enter para preparar el siguiente lanzamiento. Tras marcar, espera a que aparezca **Ver y compartir gol**. El último gol queda en memoria hasta que marques otro o recargues la página. Descarga el clip para conservarlo. La grabación requiere MediaRecorder y captura de canvas. La opción de compartir depende del navegador y del sistema. Usa HTTPS o localhost.

## Desarrollo

Usa Node.js 22 o superior con npm. Las pruebas también verifican los archivos de la plantilla.

```sh
npm ci
npm run build
node --test partido.test.mjs jugadores.test.mjs
```

Edita los módulos fuente y ejecuta la compilación para actualizar `public/escena.js`. Los modelos comprimidos y sus niveles de detalle están en `public/jugadores/`. Si sustituyes modelos, actualiza el inventario y ejecuta `node detalle.mjs`. Los audios ya están incluidos. El generador opcional de narración usa la utilidad de macOS `say`.

## Publicación

Sube el contenido descomprimido con `index.html` en la raíz. Para alojamiento estático, conserva toda la carpeta `public/`. Sirve los archivos .glb.gz como binarios sin descompresión automática, pues el juego los descomprime en el navegador. El video de referencia y las bases de la hackathon son material externo al juego.

Revisa los permisos de distribución del audio y las marcas antes de hacer público el repositorio.

- [Documento de diseño](football-league.md)
- [Prompt maestro](PROMPT-MAESTRO.md)
