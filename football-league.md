# Football League

> Documento maestro de diseño, contexto para agentes de IA y estado del proyecto.
> Fecha: 13 de diciembre de 2026 | Versión del documento: 1.14 | Proyecto: Hackathon de IA

## 1. Visión del juego

Football League es un videojuego web de fútbol competitivo inspirado en los simuladores deportivos modernos, con identidad visual original. Dos equipos rivales de once jugadores deciden enfrentarse para demostrar quién es superior. La victoria depende de la habilidad del usuario, las decisiones tácticas y las características individuales de los futbolistas.

El objetivo es ofrecer partidos dinámicos, controles intuitivos, animaciones fluidas y un estadio inmersivo con publicidad e hinchadas diferenciadas.

## 2. Prompt maestro

Consulta la [versión independiente](PROMPT-MAESTRO.md) o copia el siguiente bloque como instrucción inicial del agente de desarrollo. Adjunta este documento y el repositorio existente cuando estén disponibles.

```text
Actúa como un equipo senior de desarrollo de videojuegos compuesto por un game designer, un ingeniero de gameplay, un especialista en IA, un artista técnico 3D, un diseñador de interfaces y un ingeniero de QA.

Desarrolla Football League, un videojuego web de fútbol competitivo con identidad original, inspirado en la experiencia de los simuladores modernos como EA Sports FC. Prioriza una demo funcional, divertida y estable para una hackathon de IA.

HISTORIA Y OBJETIVO
Dos equipos rivales de once jugadores se enfrentan para demostrar quién es mejor. Cada futbolista tiene identidad, posición, estadísticas y habilidades propias. El usuario debe ganar mediante goles, estrategia y dominio del balón.

PUNTO DE PARTIDA
Continúa el prototipo existente. index.html contiene el menú con «Cinemática» y «Patrocinadores». cinematica.js construye el estadio, los modelos articulados, el balón y las cámaras en Three.js. Mantén la estética 3D estilizada en los modos nuevos. «Jugar» abre el partido 3D de duración configurable (1:30 real por defecto, reloj de 00:00 a 90:00) contra la CPU con 11 jugadores por equipo. Conserva este botón encima de «Cinemática». La simulación está en partido.mjs. Prueba los cambios con node --test partido.test.mjs y npm run build.

CÁMARAS 3D
Conserva el selector del menú y de la cinemática. Reutiliza camaras.js en el penal interactivo. La tecla 0 restaura el montaje automático y C recorre las vistas. Las teclas 1 a 7 seleccionan transmisión, táctica aérea, tras el lanzador, desde el arco, lateral, a ras de césped y grúa orbital, respectivamente. La tecla 8 activa la panorámica exterior del estadio de referencia modelado en estadio.js, con el lema «Hackathon» en amarillo en el tercer anillo. La tecla 9 activa la vista de portería. Cambiar de cámara debe conservar el tiempo, el audio y la simulación.

PARTIDO Y CONTROLES
- Estadísticas o E abre una comparación de goles, posesión sobre el tiempo con dueño del balón, pases intentados en juego, remates, atajadas y tiros de esquina. Congela el partido y restaura el estado previo al cerrar con E, Escape o el botón.
- Mantén «Jugar» encima de «Cinemática», los selectores de duración, dificultad rival y cámara, el resumen de jugadas por nivel y el enlace a Patrocinadores. Ofrece 30, 60, 90, 120, 180, 300 y 600 segundos. Normal y 90 segundos son los valores iniciales.
- Presenta AZU contra ROJ con reloj de transmisión, goles, indicador del jugador activo, barra de potencia, avisos de reposición y resultado final. Escala el tiempo jugado al intervalo 00:00–90:00. Pausa el reloj durante la pausa y el festejo.
- WASD o flechas mueven al futbolista según la cámara. Shift acelera. J da un pase corto o intenta robar. L lanza un pase largo. Mantén K para cargar y suéltala para rematar. Z y X dan efectos opuestos al soltar K. Espacio eleva el balón. Q cambia de jugador. P pausa, R repite al finalizar y Escape vuelve al menú. Al perder el foco, pausa y limpia las teclas.
- Conserva la conducción por toques, la inercia, la gravedad, la resistencia del aire, la fricción, los botes decrecientes, la rotación y la curva lateral de balon.mjs. Permite encadenar toques en el aire. Usa el entrenamiento aportado como referencia de ritmo.
- Exige que el balón cruce completamente la línea y que pase entre los postes y bajo el travesaño. Decide la primera línea cruzada incluso en diagonales rápidas. Por la banda repone el contrario al último toque. Por el fondo concede córner si tocó el defensor o saque de arco si tocó el atacante. Cuenta los desvíos del arquero. J y L eligen reposición corta o larga. La CPU repone automáticamente.
- Modela dos arcos blancos de 7,32 × 2,44 m, con postes, travesaño, profundidad y malla superior, lateral y trasera. Usa arco.js y red.mjs. La red cede en el punto de contacto según dirección y velocidad, oscila y vuelve a su forma. Mantén la pelota dentro tras el gol.

RIVAL Y APRENDIZAJE DURANTE EL PARTIDO
- El usuario controla el azul y la CPU el rojo. Conserva en partido.mjs los parámetros de presión, conducción, arquero, potencia, puntería y tiempo de pase. Muestra en el menú el repertorio de tacticas.mjs. Los niveles son acumulativos.
- Fácil juega directo con pases sencillos y tiros a menos de 17 m. No anticipa patrones.
- Normal acelera cuando hay espacio y busca paredes. El pasador se desmarca y el receptor intenta devolverle el balón si la línea está libre. Anticipa desde tres coincidencias.
- Difícil añade combinaciones rápidas entre tres jugadores, busca líneas sin defensores y puede rematar con efecto desde 17 hasta menos de 25 m si hay suficiente distancia frontal. Anticipa desde dos coincidencias. Usa como referencias los cambios de velocidad, los pases entre los segundos 25 y 32 del video de tiki-taka y la trayectoria de los tiros libres compartidos. El lanzamiento de faltas aún queda pendiente.
- La memoria consiste en reglas sobre las últimas cuatro elecciones de receptor de cada pasador y las últimas cuatro direcciones de tiro del usuario. Si la última opción alcanza el umbral, un segundo defensor cubre la línea habitual o el arquero se desplaza hacia el lado frecuente. Permite al usuario engañarlos cambiando de plan. Conserva esa memoria tras un gol y bórrala al empezar otro partido. No leas entradas futuras ni modifiques la velocidad del usuario.
- Verifica con situaciones reproducibles que una devolución, un tercer pase y un remate curvo dependan del nivel y del espacio disponible. Las referencias orientan el diseño de reglas. No presupongas entrenamiento de un modelo con los videos.

PLANTILLA 3D DEL CHAT «JUGADORES»
- En el partido carga mediante jugadores.js los 22 modelos originales comprimidos en public/jugadores, local01 a local11 y rival01 a rival11. Los dos dorsales 01 son arqueros. Respeta rostros, piel, articulaciones, uniformes y dorsales. Conserva el reparto histórico independiente en la cinemática.
- Usa inventario.json y los nombres de los clips. El avance local es +Z. La simulación controla la posición y el giro se suaviza. Retira el balón de demostración de cada GLB y evita duplicar el desplazamiento de Pelvis. Mezcla reposo, caminata, carrera y conducción. Sincroniza pase, remate, levantada y despeje a partir del instante de contacto. Usa Atajada en las intervenciones del arquero.
- Conserva los índices de malla simplificados .lod para las vistas lejanas y el detalle completo a menos de 12 m. Si se sustituyen los GLB, regenera los índices con node detalle.mjs y actualiza el inventario. Prueba la primera carga, la repetición del partido y las vistas cercanas. Para medir el rendimiento abre /?rendimiento y revisa la consola del navegador.

ESTADIO, PÚBLICO Y FESTEJOS
- Conserva el campo de 110 × 75 m, franjas de césped natural, líneas blancas, áreas y cuatro banderines blancos. Usa los anillos, graderías altas y cubierta lateral inspirados en las fotos aportadas. Mantén «Hackathon» en amarillo, cuatro tifos ondulantes de Anthony Baldoceda centrados a media altura en norte, sur, este y oeste, y las seis vallas con sus logos originales repetidos por el perímetro.
- Anima grupos de hinchas con diversidad de piel, cabello, camisetas, bufandas, brazos levantados y saltos. Vincula las telas a los uniformes. En el partido corresponden a azul y rojo, en la cinemática a azul y blanco frente a amarillo y azul. Usa instancias y evita reconstruir la grada por fotograma.
- H controla el ambiente y los gritos de tribuna, N la narración en español. Conserva tribuna.wav, grito.wav y la voz local provisional. Aumenta la reacción en remates, atajadas y goles. Detén el audio al salir o pausar.
- Tras el gol deja ver la red y luego sigue al anotador en 3D. En autogol enfoca al atacante beneficiado más cercano. Alterna los cuatro clips de la plantilla «jugadores» de baile, manos a las orejas, brazos al cielo y gesto de dormir. Acerca la cámara para los gestos y abre el plano para el baile. Evita obstrucciones. Tras unos cuatro segundos restaura la cámara seleccionada, las poses y el saque del rival.

CRITERIOS SORPRESA — 65 PUNTOS
Conserva la cinemática y el modo de penal interactivo independiente. Ambos deben ser accesibles desde el menú sin jugar un partido completo.

BAGGIO — 25 PUNTOS · YA IMPLEMENTADO EN 3D
- Un clic en «Cinemática» inicia 13 segundos de animación en tiempo real. La secuencia es de observación, sin controles de tiro ni cambios en el marcador.
- Usa como referencia el intervalo 7:07–7:20 del video aportado. public/baggio94.mp4 queda como referencia visual fuera de la reproducción. Usa public/ambiente.m4a para el audio. Si el audio falla, la escena debe continuar.
- Respeta estos tiempos relativos al inicio de la animación actual.
  0,00–0,61 s · Plano general elevado en diagonal del área, el balón y el arquero.
  0,61–4,83 s · Plano frontal de Baggio con camiseta azul, dorsal 10 y coleta.
  4,83–10,05 s · Regreso al plano elevado. Carrera desde 6,46 s, contacto a los 8,46 s, estirada del arquero y acercamiento al arco. El balón debe pasar visiblemente por encima del travesaño.
  10,05–11,60 s · Primer plano de espaldas mientras el jugador baja la cabeza.
  11,60–13,00 s · Celebración de Brasil a nivel de cancha.
- Al terminar, vuelve al menú. «Menú» y Escape deben interrumpir la secuencia, detener el audio y permitir repetir desde cero.

PENAL — 30 PUNTOS · MODO JUGABLE CON GRABACIÓN
- Conserva «Penales» bajo «Cinemática». Son cinco tiros contra el arquero. Apunta con WASD o flechas, carga con K o el botón y suelta. Enter prepara el siguiente tiro o una nueva serie. El panel Benchips indica potencia, velocidad y zona o resultado. Al soltar el tiro, gol.js graba la presentación, el tifo y el lanzamiento. Solo conserva el último gol en memoria. «Ver y compartir gol» permite reproducirlo, abrir el menú de compartir del dispositivo, descargar el MP4 o WebM y copiar el texto. La publicación es manual.
- Reutiliza el estadio, las cámaras y los jugadores. Conserva dirección, carga de potencia, disparo, respuesta del arquero y reinicio. Muestra reloj y marcador en dos vistas conmutables.
- Inicia la grabación antes del anuncio de Pragmatic y Holistec. Encuadra el tifo de Anthony Baldoceda. Carga los diseños de public/assets/sponsors/sponsors.js e integra las seis marcas en las vallas, incluidas GPerú e Imports King.
- Al anotar, suma un solo gol y muestra PJG System en el marcador. Presenta el panel Benchips con velocidad inicial en km/h, potencia en porcentaje y zona de entrada calculadas a partir del tiro. Usa texto provisional hasta recibir el logo de Benchips.
- Incluye el anuncio, el tifo, la jugada, el marcador y las estadísticas en el archivo exportado. Permite compartirlo con «¡Gol Benchips!» y un texto breve. Ofrece descarga y copia del texto como alternativa. La publicación queda en manos del participante.

CLIMA — 10 PUNTOS · IMPLEMENTADO EN EL PARTIDO
- Conserva clima.js. Cada partido empieza con sol. Tras 10 segundos de juego activo comienza una transición de 4 segundos a lluvia. T o el botón del clima permiten alternar manualmente durante el resto del partido. La pausa detiene el clima. El efecto es visual y mantiene intacta la física. Reutiliza el sistema al implementar el penal interactivo. Permite activar y repetir una transición gradual a lluvia con cambios de luz, sombras y partículas. Mantén visible el balón y conserva la iluminación de la cinemática histórica.

PRUEBA LOCAL
Desde la raíz del proyecto ejecuta npm ci si faltan dependencias, npm run build y node --test partido.test.mjs. Si el servidor local aún no está activo, ejecuta python3 -m http.server 8741 --bind 127.0.0.1 y abre http://127.0.0.1:8741/. Comprueba las tres dificultades, los cambios de modo, las cámaras, el audio y el retorno al menú.

TECNOLOGÍA Y VERIFICACIÓN
- Mantén JavaScript, Three.js, WebGL 2 y esbuild. Edita cinematica.js y ejecuta npm run build para regenerar public/escena.js. Evita editar el archivo generado a mano.
- Separa la física del penal interactivo de la coreografía de la cinemática. Usa metros, segundos, paso fijo para la física y un solo bucle de animación activo.
- Prueba index.html en el navegador. Comprueba dos reproducciones completas, salida anticipada, reinicio del audio y retorno automático. Verifica que la escena funcione sin cargar el MP4. Registra cualquier prueba interrumpida como pendiente.
- Phaser y p5.js siguen propuestos para el partido completo. Si se incorporan, conserva el renderizado 3D y evita duplicar la simulación.

AMPLIACIONES DE DISEÑO · VERIFICAR ANTES DE DAR POR IMPLEMENTADAS
EQUIPOS Y JUGADORES
- Implementa dos equipos de exactamente once jugadores activos cada uno, incluido un arquero por equipo.
- Asigna nombre, dorsal, posición, apariencia y estadísticas individuales de 1 a 99: velocidad, aceleración, resistencia, pase, regate, tiro, defensa, fuerza y control de balón. Para arqueros agrega reflejos, posicionamiento, blocaje y estirada.
- Las estadísticas deben afectar realmente el gameplay, sin determinar por sí solas el resultado.
- Implementa formaciones y roles tácticos. Los compañeros y rivales no controlados deben actuar mediante IA.
- Permite personalizar colores principales y secundarios, camiseta, pantalón, medias y patrones de cada equipo. Los arqueros deben vestir uniformes distintos de ambos equipos y del otro arquero. Advierte o impide combinaciones que dificulten distinguirlos.

GAMEPLAY
- Implementa movimiento multidireccional, sprint, conducción, pase corto, pase largo, pase al espacio, disparo con potencia variable, entrada defensiva, intercepción, cambio de jugador y recuperación del balón.
- Incluye comportamiento de arquero: posicionamiento, atajadas, blocaje, despeje y distribución.
- El balón debe tener posición, velocidad, altura, fricción, rebote y estados de posesión coherentes. Evita teletransportes y posesión simultánea.
- Incluye goles, marcador, reloj, saque inicial, reinicio tras gol, límites del campo y final del partido. Conserva las reposiciones según el último toque, incluidos los desvíos del arquero. Añade faltas y fuera de juego por etapas.
- Implementa IA con roles, apoyo al poseedor, desmarques, presión, cobertura defensiva y decisiones de pase o disparo. Evita que los 22 jugadores persigan el balón a la vez.
- Ofrece inicialmente un modo jugador contra CPU, con dificultad configurable. Deja el multijugador como ampliación posterior.

ESTADIO Y PRESENTACIÓN
- Crea una cancha amplia, proporcional a un campo reglamentario, con césped, líneas, porterías, áreas, círculo central y redes.
- Usa una cámara elevada de retransmisión deportiva que siga la acción y mantenga una visión útil del terreno.
- Coloca letreros publicitarios alrededor del perímetro sin invadir el campo. Usa los logos de los patrocinadores en texturas reemplazables. Si faltan, muestra sus nombres como recurso provisional.
- Incorpora tribunas con hinchadas diferenciadas por colores y cánticos. Mezcla ambiente, gritos, aplausos, silbidos y reacciones según goles, ocasiones y posesión. Evita reproducir todos los sonidos simultáneamente.
- Incluye efectos de balón, silbato y red, además de controles de volumen y silencio. Inicia el audio tras una interacción del usuario.
- Crea sponsors con window.createSponsors(sheet) desde public/assets/sponsors/sponsors.js y espera sponsors.ready antes de dibujar las marcas con sponsors.draw. Usa la voz clonada del participante para la narración cuando esté disponible. No clones voces de terceros sin autorización.
- Implementa menú principal, selección de equipo, editor de uniformes, HUD, pausa y pantalla de resultados.

ANIMACIÓN Y RECURSOS
- Define estados idle, walk, run, sprint, dribble, pass, shoot, tackle, fall, celebrate, goalkeeper_dive y goalkeeper_save.
- Usa las articulaciones 3D de cadera, cuerpo, cabeza, brazos, codos, piernas y rodillas. Mantén las sombras sobre el suelo.
- Mantén una identidad visual original; no copies escudos, personajes, interfaces ni recursos propietarios de EA Sports FC.
- Si faltan recursos definitivos, usa placeholders claramente identificados y documenta cómo reemplazarlos.

CALIDAD Y ENTREGA
- Inspecciona primero el repositorio existente; conserva funcionalidades que ya operen y evita reescrituras innecesarias.
- Divide el trabajo en incrementos ejecutables. No declares una función terminada sin verificarla.
- Mantén código modular, configuración externa de jugadores y equipos, README, instrucciones de ejecución y pruebas de reglas y física.
- Objetivo de rendimiento: 60 FPS en un escritorio moderno, con degradación gráfica configurable; mide el resultado antes de afirmarlo.
- Entrega código ejecutable, recursos, controles documentados, pruebas y una lista de limitaciones conocidas.
- Actualiza este documento al finalizar cada incremento, indicando archivos modificados, pruebas realizadas, errores pendientes y siguiente tarea.
- Si existe una decisión esencial no resuelta, consulta al responsable. Para decisiones menores usa defaults reversibles y documenta tus supuestos.
```

## 3. Diseño funcional

### 3.1 Equipos y formaciones

Nombres provisionales: **Solar FC** (rojo/blanco) y **Lunar FC** (azul/negro). Formación inicial propuesta: 4-3-3 para ambos equipos. Cada fila representa dos futbolistas diferentes, uno por equipo.

| Dorsal | Posición | Solar FC | Lunar FC | Especialidad sugerida |
|---|---|---|---|---|
| 1 | Arquero | Sol-01 | Luna-01 | Reflejos / blocaje |
| 2 | Lateral derecho | Sol-02 | Luna-02 | Velocidad / defensa |
| 3 | Central | Sol-03 | Luna-03 | Fuerza / intercepción |
| 4 | Central | Sol-04 | Luna-04 | Marcaje / posicionamiento |
| 5 | Lateral izquierdo | Sol-05 | Luna-05 | Resistencia / pase |
| 6 | Mediocentro defensivo | Sol-06 | Luna-06 | Recuperación / fuerza |
| 8 | Mediocentro | Sol-08 | Luna-08 | Pase / resistencia |
| 10 | Mediocentro ofensivo | Sol-10 | Luna-10 | Visión / regate |
| 7 | Extremo derecho | Sol-07 | Luna-07 | Aceleración / regate |
| 9 | Delantero centro | Sol-09 | Luna-09 | Tiro / fuerza |
| 11 | Extremo izquierdo | Sol-11 | Luna-11 | Velocidad / definición |

Los nombres y especialidades son propuestas, no recursos existentes. Crear 22 perfiles independientes con estadísticas equilibradas. Uniformes de arqueros propuestos: amarillo y verde, respectivamente.

### 3.2 Modelo de datos de ejemplo

```json
{
  "id": "solar-09",
  "teamId": "solar",
  "name": "Sol-09",
  "number": 9,
  "position": "ST",
  "stats": {
    "speed": 82, "acceleration": 80, "stamina": 76,
    "passing": 71, "dribbling": 84, "shooting": 91,
    "defending": 35, "strength": 85, "ballControl": 87
  },
  "spriteSet": "forward-default"
}
```

La energía durante el partido es un estado dinámico distinto de la resistencia base. La velocidad, precisión y recuperación deben variar con las estadísticas y la fatiga. Para arqueros, agregar un objeto `goalkeeperStats`.

La física del partido en balon.mjs combina impulsos de conducción, amortiguación de recepción, rodadura, resistencia en vuelo, efecto lateral y rebotes decrecientes. Se ajustó cualitativamente con el video de entrenamiento. Probar con node --test partido.test.mjs.

### 3.2.1 Redes de los arcos

La cámara 9 permite inspeccionar la portería. arco.js genera tubos blancos, anclajes y malla de profundidad variable. En el partido, red.mjs prolonga la trayectoria tras el gol hasta el primer contacto con el fondo, un lateral o el techo. La malla del arco receptor se deforma según la velocidad y la dirección del tiro y se estabiliza antes del saque. La cámara 0 muestra el contacto desde atrás con ralentización breve. Las cámaras manuales mantienen su vista.

### 3.3 Controles del partido

| Tecla | Acción |
|---|---|
| WASD o flechas | Movimiento |
| Shift | Sprint |
| J | Pase corto / entrada de pie sin posesión |
| K | Disparo (mantener para cargar) |
| L | Pase elevado ajustado a la distancia |
| Espacio | Levantar el balón o volver a tocarlo mientras baja cerca del jugador |
| Z o X al soltar K | Aplicar efecto lateral al remate |
| T | Alternar entre sol y lluvia |
| N | Activar o silenciar al narrador |
| P | Pausa y reanudación |
| Q | Cambiar jugador controlado |
| Esc | Volver al menú |
| R | Repetir al finalizar |

Los controles actuales son fijos. Incorporar mando y controles táctiles después del MVP.

### 3.4 Estadio y audio

- Césped procedural en cesped.js con franjas alternas y textura de hierba. Marcador televisivo en la esquina superior izquierda.
- Campo de referencia: 110 × 75 metros virtuales, tres anillos de gradas curvas azulgranas, cubierta de cerchas blancas y cuatro tifos centrados en el segundo anillo, con cámara ajustable y márgenes exteriores.
- Publicidad perimetral configurable, con los seis diseños de la lámina suministrada.
- Tribunas diferenciadas por equipo; ambiente base continuo y reacciones por eventos.
- Mezclador independiente para hinchadas, efectos y narración; evitar saturación de audio.
- Reacciones: gol propio, gol rival, ocasión fallada, atajada, inicio y final del encuentro.

### 3.5 Patrocinadores y bases

La [vista previa](public/patrocinadores.html) usa la [lámina original](public/assets/sponsors/patrocinadores.jpeg) y la [configuración de dibujo](public/assets/sponsors/sponsors.js). Conservar las proporciones y el fondo de cada diseño.

| Espacio | Marcas y recursos |
|---|---|
| Vallas | Pragmatic, Holistec, GPerú (Grains Peru Company), PJG System, Imports King y Anthony Baldoceda |
| Anuncio previo al penal | Pragmatic y Holistec juntos |
| Tifo | Retrato y nombre de Anthony Baldoceda |
| Marcador al anotar | PJG System junto al anuncio de gol |
| Panel y video | Benchips en texto provisional y «¡Gol Benchips!» para compartir |

Según las [bases](bases-hackathon-jmd.pdf), el proyecto es individual y original. Se permite usar IA. Evitar ingeniería inversa, lenguaje ofensivo, simbología política y contenido que vulnere derechos religiosos. Para la evaluación, comprobar también la calidad del renderizado, la física del balón y del arquero, los controles simples, varias cámaras, el reloj y el marcador. El plazo de envío de la voz clonada cerró el 9 de diciembre.

## 4. Arquitectura propuesta

```text
src/
  main.ts
  scenes/           # Boot, Menu, TeamSelect, KitEditor, Match, Results
  simulation/       # Reloj, física, posesión y reglas
  entities/         # Player, Ball, Team, Goalkeeper
  ai/               # Tácticas, decisiones y movimiento sin balón
  rendering/        # Cámara, sprites y adaptador 3D/2.5D
  procedural/       # Generación de texturas con p5.js
  input/            # Teclado y asignación de acciones
  audio/            # Ambiente, hinchadas y narración
  data/             # Equipos, jugadores, uniformes y configuración
  ui/               # HUD y menús
public/assets/      # Sprites, logos, estadio, audio y publicidad
tests/              # Física, reglas, IA y pruebas de integración
```

La estructura anterior corresponde al partido completo previsto. El prototipo actual usa Three.js y esbuild. Phaser y p5.js todavía no están instalados.

## 5. Estado del proyecto

**Estado actual:** Menú y cinemática 3D disponibles en index.html. Partido básico 11 contra 11 implementado. El último toque determina los saques de banda, de arco y de esquina. J ejecuta el saque corto y L el largo. La CPU repone automáticamente. El reloj sigue corriendo durante la reposición.

| Funcionalidad | Estado |
|---|---|
| Nombre e historia | Definidos |
| Dos equipos de 11 jugadores | Azul contra CPU roja, un arquero por equipo |
| Phaser y p5.js | Tecnologías solicitadas |
| Cinemática 3D | Modelos articulados y cámaras en Three.js. Repetir la prueba de retorno automático tras los últimos ajustes |
| Tifo de Anthony Baldoceda | Tela 3D en tifo.js con retrato y nombre de la lámina. Un tifo por tribuna (norte, sur, este y oeste). El oeste queda bajo «Hackathon» |
| Penal interactivo | Serie de cinco tiros disponible. Grabación MP4 verificada. Publicación manual desde «Ver y compartir gol» |
| Clima | Sol y lluvia 3D verificados en el partido, con transición automática y manual |
| Movimiento, pases y quitar el balón | Implementación básica por teclado |
| Estadísticas individuales | Requisito definido; datos finales pendientes |
| Personalización de uniformes y arqueros | Requisito definido; sin verificar |
| Cancha amplia y publicidad | Seis diseños originales en las vallas del partido y de la cinemática. Benchips en texto provisional |
| Hinchadas y audio reactivo | Colores por equipo, saltos, bufandas y gritos con control H |
| Logos y voz provisional | Seis diseños disponibles. narrador.js reproduce 24 frases locales con voz sintética mexicana. Para usar la voz del participante, reemplazar los WAV en public/audio/narrador según frases.json |
| Menú e interfaz | Menú con duración, tres dificultades y cámaras. Marcador y reposiciones disponibles |
| Pruebas y rendimiento | Prueba local parcial. Rendimiento sin medir |

### 5.1 Prueba de los criterios sorpresa · 65 puntos

Los puntajes y nombres provienen del anuncio del evento. Las [bases](bases-hackathon-jmd.pdf) también evalúan la publicación en redes, las cámaras, las vallas y la voz clonada del participante. La entrega es el enlace al repositorio Git público.

| Criterio | Puntos | Evidencia que debe ver el jurado |
|---|---:|---|
| Clima | 10 | En una toma continua se atenúan la luz y las sombras del sol y aparecen gotas de lluvia. |
| [Baggio 1994](https://www.youtube.com/watch?v=0toNj6rLLvY) | 25 | Plano alto diagonal, plano frontal de Baggio, regreso al plano alto para el tiro, acercamiento al arco, primer plano de espaldas y celebración brasileña. |
| Penal | 30 | El clip incluye el anuncio de Pragmatic y Holistec, el tifo de Anthony, el gol, el marcador PJG System y el panel Benchips. Se comparte en redes con texto breve. |

**Guion de verificación**

1. Pulsar «Jugar», elegir la cámara 6 y observar la transición automática. Pulsar T para volver al sol y usar el botón del clima para repetir la lluvia. Volver al menú con Escape y seleccionar la cámara 0. Pulsar «Cinemática» en el menú y observar el fallo de 1994 sin intervenir. Verificar que no se anuncie gol ni se incremente el marcador.
2. Elegir Penales, apuntar a una esquina y soltar K. Verificar que la grabación automática incluya el anuncio y el tifo. Confirmar que el tanteo suba una sola vez.
3. Mantener visible el panel Benchips antes de cerrar la grabación. Comparar velocidad inicial en km/h, potencia en porcentaje y zona de entrada con los datos de ese disparo.
4. Reproducir el archivo y verificar que incluya las superposiciones. Si el HUD se dibuja fuera del lienzo del juego, componerlo en el video antes de exportar.
5. Compartir desde la cuenta del participante y guardar el enlace de la publicación. Descargar el archivo o abrir el diálogo de compartir deja este paso pendiente.

**Texto sugerido** — ¡Gol Benchips! ⚽ Así se vive un penal bajo la lluvia en Football League. #ReadySetGo

## 6. Roadmap priorizado

| Fase | Entregable | Criterio de salida |
|---|---|---|
| 0 | Demo de penales | Completar el guion de la sección 5.1 y comprobar la publicación |
| 1 | Núcleo del partido | 22 jugadores, balón, cámara, movimiento, pase, tiro, recuperación y gol |
| 2 | IA y atributos | Roles tácticos, arqueros funcionales y estadísticas con efecto medible |
| 3 | Identidad visual | Sprites animados, editor de uniformes, cancha y publicidad |
| 4 | Inmersión | Hinchadas, audio reactivo, logos y narración provisional |
| 5 | Demo | Menús, reloj, marcador, resultados, pruebas y despliegue web |
| 6 | Evolución | Reglas avanzadas, torneos, repeticiones, mando y multijugador |

## 7. Criterios de aceptación del MVP

- [ ] Se demuestran los tres criterios sorpresa siguiendo la sección 5.1.
- [ ] Se puede iniciar y finalizar un partido desde el navegador.
- [ ] Hay 11 jugadores por equipo y exactamente un arquero por equipo.
- [ ] Los 22 jugadores tienen perfiles individuales; modificar una estadística produce un efecto comprobable.
- [ ] El usuario puede moverse, correr, pasar, disparar, recuperar el balón y cambiar de jugador.
- [ ] La CPU se organiza tácticamente y los arqueros intentan detener disparos.
- [ ] Los goles se contabilizan una sola vez y el partido se reinicia correctamente.
- [ ] Los uniformes son editables y los cuatro grupos visuales (dos equipos y dos arqueros) se distinguen.
- [ ] La cancha es amplia, visible y cuenta con publicidad perimetral.
- [ ] Las hinchadas reaccionan a eventos y el volumen puede regularse.
- [ ] Los sprites cambian de animación según la acción y dirección.
- [ ] No hay errores bloqueantes durante un partido completo; se documenta el rendimiento observado.

## 8. Decisiones pendientes

- Evaluar mejoras de los modelos articulados manteniendo el estilo 3D del prototipo.
- Elegir nombres definitivos, escudos y colores de los equipos.
- Confirmar dificultad y controles. La duración se elige en el menú entre 0:30 y 10:00.
- Conseguir el logo de Benchips y el audio del participante. Los recursos provisionales no acreditan esos requisitos.
- Confirmar la red social de publicación y el enlace público del repositorio.

## 9. Registro de cambios

### Versión 1.14 · Plantilla 3D

Se integraron los 22 GLB del chat «jugadores» en el partido con sus cuatro festejos. En una prueba local del navegador se observaron muestras de 56 a 75 FPS. Queda comprobar visualmente los cuatro festejos y las atajadas.

### Versión 1.13 · Rival y presentación

Se incorporaron celebraciones, audio de tribuna, uniformes de la afición y dificultad configurable. tacticas.mjs decide las combinaciones y conserva patrones durante cada partido. partido.test.mjs cubre los umbrales y las diferencias de repertorio. Falta evaluar el equilibrio de los niveles en sesiones de juego y comprobar visualmente los festejos.

| Fecha | Versión | Cambio | Verificación |
|---|---|---|---|
| 2026-12-13 | 1.0 | Creación del prompt maestro, diseño funcional, arquitectura, roadmap y estado inicial | Documental; sin ejecución del juego |
| 2026-12-13 | 1.1 | Incorporación de los tres criterios sorpresa al prompt y al plan de demo | Bases revisadas y suma comprobada. Implementación pendiente |
| 2026-12-13 | 1.2 | Lámina de patrocinadores, configuración y vista previa | Integración en el partido pendiente |
| 2026-12-13 | 1.5 | Prompt actualizado con tiempos de cámara, tecnologías actuales y tareas pendientes | Contraste con cinematica.js y package.json |

### Plantilla para próximas actualizaciones

- Fecha y versión:
- Objetivo del incremento:
- Funcionalidades implementadas:
- Archivos modificados:
- Pruebas ejecutadas y resultados:
- Recursos provisionales:
- Errores o limitaciones:
- Decisiones tomadas:
- Siguiente tarea:

### Versión 1.4 · Cinemática 3D

Editar cinematica.js y ejecutar `npm run build` para actualizar public/escena.js. Abrir index.html con WebGL 2. Se verificaron la reproducción local y el retorno al menú. Modelos estilizados, cámaras aproximadas y audio del fragmento proporcionado. El MP4 queda como referencia y no se carga al jugar.
