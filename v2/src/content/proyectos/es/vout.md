---
titulo: Vout
gancho: Juegos que se manejan con la cara.
resumen: Un portal de juegos con una sola cuenta para todos y un control por gestos que convierte la cámara en un mando.
detalle:
  clave: La cámara no sale del dispositivo.
  texto: El navegador detecta cada gesto por su cuenta. En un portátil con gráfica integrada tarda unos 75 milisegundos.
orden: 1
tipo: ficha
estado: produccion
rol: Todo el proyecto, desde el backend y el frontend hasta la visión artificial y los tests.
tecnologias: [Laravel, React, TypeScript, Inertia, Tailwind CSS, MariaDB, MediaPipe]
web: https://vout.cloud
codigo: https://github.com/OliverMp28/vout
captura: ../../../assets/proyectos/vout.png
capturaAlt: Página para desarrolladores de Vout, con un ejemplo de token y los mensajes entre el portal y un juego.
---

## El problema

Daino, uno de mis juegos, tenía su propia base de datos y su propio inicio de sesión. Cuando quise meterlo dentro de un portal, la experiencia se rompía: había que entrar en el portal, abrir el juego y volver a entrar dentro del juego.

> Dos inicios de sesión y dos cuentas para jugar a lo mismo.

"Entrar con Google" no lo arregla. **No se deja cargar dentro de un iframe**, y ahí el navegador bloquea las cookies que necesitaría.

## Lo que decidí

### Un servidor de identidad propio

Vout es un servidor OAuth2 sobre Laravel Passport, con Authorization Code y PKCE. Firma los tokens con RS256 y publica sus claves, así que **cada juego los verifica por su cuenta** y nunca toca la base de datos de Vout.

### Nada de cookies dentro del iframe

El portal y el juego se saludan con `postMessage`. El juego avisa de que está listo, el portal comprueba que el mensaje viene del origen registrado y del iframe que él mismo creó, y responde con un token de vida corta. **Los tokens nunca viajan en una URL.**

### La cámara no sale del dispositivo

La detección corre en un Web Worker del navegador con MediaPipe. Vout sirve el modelo él mismo y **del worker solo sale la acción detectada**, nunca una imagen.

## Lo más difícil

Que los gestos no se comieran el tiempo del juego. Por eso la visión va en su propio worker y el motor mide cada etapa. En un portátil con gráfica integrada, del fotograma de la cámara al gesto detectado pasan **unos 75 milisegundos**.

También que sirviera para caras distintas. Cada jugador calibra con su cara neutra y elige qué hace cada gesto: una tecla, un clic o una acción del juego.

## Pruébalo

Abre un juego que se pueda jugar sin cuenta, pulsa "Control facial" y levanta las cejas.
