---
titulo: Daino
gancho: Every level is a song.
resumen: A running and jumping game in the browser. My own analyser listens to the MP3 and places the obstacles to its rhythm.
detalle:
  clave: One piece of code places the obstacles.
  texto: It is the same file in the browser and on the server, with no second version to maintain.
orden: 2
tipo: ficha
estado: produccion
rol: The whole project.
tecnologias: [PHP, PixiJS, Web Audio, Python, MariaDB, Docker]
web: https://daino.vout.cloud
codigo: https://github.com/OliverMp28/daino/tree/rewrite/v2
captura: ../../../assets/proyectos/daino.png
capturaAlt: Daino start screen, with the pixel dinosaur in front of a setting sun.
---

## The problem

A rhythm game only works if **what you press matches what you hear**. And in a browser, sound and frames each go their own way: if the tab stutters, the music keeps playing.

On top of that, nobody draws the levels here. They come from whatever song each player uploads.

## What I decided

### Separate what you hear from what you play

The analyser, in Python, extracts facts from the song: its beat, its hits, its sections and their energy. It relies on beat_this and librosa. Another module turns those facts into obstacles, and **it is the same file in the browser and on the server**.

### The music is the clock

The position of every obstacle comes from the second of the song, not from adding up frames. Each key press counts at the instant it happened, even if the game reads it late. There is a test that completes a level **at one frame per second**.

### No impossible levels

Before a level is accepted, a simulator plays it with the real physics and with human error. **Whatever cannot be beaten gets fixed** automatically.

> A level is fair if it can be beaten by ear and by eye.

## The hardest part

Making the ending feel like an ending **without using a timer**. The game finds the climax of the song and raises the speed in gears until it gets there. Each burst of speed lands right before a downbeat, never on top of a jump.

Nobody should have to wait, either. Analysing a song takes less than a minute and **happens only once, when it is published**. If the analyser is down, you can still publish with an analysis made in the browser.

## Try it

You don’t need an account. Press Play, choose a song and jump to the beat. And if you come in through Vout, you can also play with your face.
