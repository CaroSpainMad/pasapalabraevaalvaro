# Pasapalabra · Eva y Álvaro

Rosco de palabras para jugar en familia (10-13 años). App instalable (PWA) que funciona sin conexión.

## Cómo se juega
- Duelo entre dos jugadores, cada uno con su rosco de 25 letras y su propio reloj (por defecto 3:00).
- Cuando uno pulsa **PASAPALABRA**, el turno pasa al otro, que continúa donde lo dejó.
- Un fallo cierra la letra y el jugador sigue jugando.
- Gana quien acierte más letras; si empatan, quien falle menos.

## Preguntas
- El banco de serie está en `preguntas.js` (125 preguntas, 5 por letra: 3 de nivel 1 y 2 de nivel 2).
- Dentro de la app, el botón **Mis preguntas** permite añadir preguntas propias (se guardan solo en ese dispositivo).
- Para añadir o cambiar preguntas: edita `preguntas.js` y **sube `BANCO_VERSION`** (primera línea del archivo). Después, en cada dispositivo, pulsa **Actualizar preguntas** en la pantalla de inicio (hace falta internet).
- Si cambias otros archivos de la app, sube el número de `VERSION` en `sw.js` para que los dispositivos renueven la copia guardada.

## Instalar
- Android (Chrome): menú → *Instalar aplicación*.
- iPhone/iPad (Safari): *Compartir* → *Añadir a pantalla de inicio*.
