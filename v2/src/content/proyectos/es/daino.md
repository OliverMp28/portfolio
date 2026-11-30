---
titulo: Daino
gancho: Cada nivel es una canción.
resumen: Un juego de correr y saltar en el navegador. Un analizador propio escucha el MP3 y coloca los obstáculos a su ritmo.
detalle:
  clave: Un solo código para colocar los obstáculos.
  texto: Es el mismo archivo en el navegador y en el servidor, sin una segunda versión que mantener.
orden: 2
tipo: ficha
estado: produccion
rol: Todo el proyecto.
tecnologias: [PHP, PixiJS, Web Audio, Python, MariaDB, Docker]
web: https://daino.vout.cloud
codigo: https://github.com/OliverMp28/daino/tree/rewrite/v2
captura: ../../../assets/proyectos/daino.png
capturaAlt: Pantalla de inicio de Daino, con el dinosaurio en píxeles frente a un sol que se pone.
---

## El problema

Un juego de ritmo solo funciona si **lo que pulsas coincide con lo que oyes**. Y en un navegador el sonido y los fotogramas van cada uno por su lado: si la pestaña da un tirón, la música sigue.

Además, aquí los niveles no los dibuja nadie. Salen de la canción que suba cada jugador, sea la que sea.

## Lo que decidí

### Separar lo que se oye de lo que se juega

El analizador, en Python, saca hechos de la canción: el pulso, los golpes, los tramos y su energía. Se apoya en beat_this y librosa. Otro módulo convierte esos hechos en obstáculos, y **es el mismo archivo en el navegador y en el servidor**.

### La música es el reloj

La posición de cada obstáculo sale del segundo de la canción, no de sumar fotogramas. Cada pulsación cuenta en el instante en que ocurrió, aunque el juego la lea tarde. Hay un test que completa un nivel **a un fotograma por segundo**.

### Ningún nivel imposible

Antes de dar un nivel por bueno, un simulador lo juega con la física real y con el error de una persona. **Lo que no se puede superar se corrige** solo.

> Un nivel es justo si lo supera quien juega de oído y quien juega de vista.

## Lo más difícil

Que el final se sintiera como un final **sin recurrir a un temporizador**. El juego busca el clímax de la canción y sube la velocidad por marchas hasta llegar a él. Cada acelerón cae justo antes de un primer tiempo, nunca encima de un salto.

También que nadie tuviera que esperar. Analizar una canción lleva menos de un minuto y **se hace una sola vez, al publicarla**. Si el analizador no está, se puede seguir publicando con un análisis hecho en el navegador.

## Pruébalo

No hace falta cuenta. Pulsa Jugar, elige una canción y salta al ritmo. Y si entras desde Vout, también se juega con la cara.
