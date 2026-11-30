---
titulo: Vout
gancho: Games you control with your face.
resumen: A game portal with one account for every game and gesture control that turns the camera into a controller.
detalle:
  clave: The camera stays on the device.
  texto: The browser detects every gesture on its own. On a laptop with integrated graphics it takes about 75 milliseconds.
orden: 1
tipo: ficha
estado: produccion
rol: The whole project, from backend and frontend to computer vision and tests.
tecnologias: [Laravel, React, TypeScript, Inertia, Tailwind CSS, MariaDB, MediaPipe]
web: https://vout.cloud
codigo: https://github.com/OliverMp28/vout
captura: ../../../assets/proyectos/vout.png
capturaAlt: Vout developer page, with a sample token and the messages between the portal and a game.
---

## The problem

Daino, one of my games, had its own database and its own sign-in. When I tried to put it inside a portal, the experience broke: you had to sign in to the portal, open the game and sign in again inside the game.

> Two logins and two accounts to play the same thing.

"Sign in with Google" does not fix it. **It refuses to load inside an iframe**, and the browser blocks the cookies it would need there.

## What I decided

### Its own identity server

Vout is an OAuth2 server built on Laravel Passport, with Authorization Code and PKCE. It signs tokens with RS256 and publishes its keys, so **each game verifies them on its own** and never touches Vout’s database.

### No cookies inside the iframe

The portal and the game greet each other with `postMessage`. The game says it is ready, the portal checks that the message comes from the registered origin and from the iframe it created itself, and answers with a short-lived token. **Tokens never travel in a URL.**

### The camera stays on the device

Detection runs in a Web Worker in the browser, using MediaPipe. Vout serves the model itself, and **only the detected action ever leaves the worker**, never an image.

## The hardest part

Keeping gestures from eating into the game’s time. That is why vision runs in its own worker and the engine measures every stage. On a laptop with integrated graphics, it takes **about 75 milliseconds** to go from the camera frame to the detected gesture.

It also had to work for different faces. Each player calibrates with their neutral face and chooses what each gesture does: a key, a click or a game action.

## Try it

Open a game that can be played without an account, turn on face control and raise your eyebrows.
