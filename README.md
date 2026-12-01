# Turbo Caos · Gran Premio de Bolivia

Portal web del videojuego **Turbo Caos**: carreras arcade con combate en 3D por los 9 departamentos de Bolivia.
Equipo **Death Squad**: Juan Miguel Huanca Uruña · Axel Marcelo Canqui Ticona.
Game Development · Evaluación final B · Univalle.

## Qué tiene la página
- **Jugar ahora**: el juego de Unity Play cargado dentro del portal, con botón START, pantalla completa, reiniciar y detener.
- **Garaje** con los 10 autos: estadísticas, piloto, las 5 mejoras propias de cada auto y comparación en gráfico de radar.
- **Pilotos**: 10 tarjetas que se dan vuelta, con su origen, descripción y el auto que manejan.
- **Mapa de Bolivia interactivo**: toca un departamento para ver su pista (vista aérea o miniatura).
- **Modos y niveles**, dificultad de la IA y reglas.
- **12 poderes** con filtros y una "caja ?" que sortea uno.
- **LAN y campeonato**: puntos por puesto y calculadora del pozo de apuestas.
- **Shaders** de la versión 4, con una demo de agua en WebGL corriendo de fondo.
- **Controles**: teclado que se ilumina con las teclas que usa el juego, y mando.
- Galería con visor, equipo, línea de tiempo de versiones y preguntas frecuentes.
- Música y sonidos del juego (se activan con el botón del parlante).

## Estructura
```
index.html
css/estilos.css
js/datos.js       datos del juego (copiados de Scripts/Nucleo/Datos.cs)
js/mapa-hit.js    qué departamento hay en cada punto del mapa
js/main.js        lógica de la página
img/              autos, pilotos, mapas, íconos y galería (sacados del proyecto de Unity)
fonts/            Rye y Sniglet (SIL Open Font License)
audio/            música y efectos del juego
lib/              Bootstrap 5.3, Bootstrap Icons, AOS, Chart.js, canvas-confetti
```
Todo está dentro del repositorio: no depende de CDN.

## Cambiar el link del juego
En `js/datos.js`, cambia `unityId`, `unityPagina` y `unityFrame` si suben una build nueva a Unity Play.

## Probarlo en tu PC
Ábrelo con un servidor local (por ejemplo, la extensión *Live Server* de VS Code). Si abres `index.html` con doble clic, el mapa de Bolivia no se pinta, porque el navegador bloquea las máscaras de imagen en archivos locales.
