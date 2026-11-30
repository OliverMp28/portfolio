---
titulo: Portal inmobiliario
gancho: Busca casa como se lo contarías a alguien.
resumen: Un portal para el mercado peruano, hecho en equipo. Escribes lo que quieres con tus palabras y el buscador lo convierte en filtros.
detalle:
  clave: Busca por significado, no solo por palabras.
  texto: Lo que no cabe en una casilla, como "cerca de parques", también cuenta al ordenar los resultados.
orden: 3
tipo: ficha
estado: desarrollo
rol: Frontend, parte del backend, el buscador y el despliegue, en un equipo de tres.
tecnologias: [Laravel, PostgreSQL, React, TypeScript]
frases:
  - - { texto: depa, nota: departamento }
    - { texto: de 3 dormitorios, nota: tres o más }
    - { texto: en miraflres, nota: 'Miraflores, Lima' }
    - { texto: hasta S/ 250 mil, nota: precio máximo }
    - { texto: cerca de parques, nota: por significado, semantica: true }
  - - { texto: alquiler, nota: tipo de operación }
    - { texto: de depa, nota: departamento }
    - { texto: amoblado, nota: por significado, semantica: true }
    - { texto: en Surco, nota: Santiago de Surco }
    - { texto: máx $800, nota: 'dólares, pasados a soles' }
  - - { texto: depa, nota: departamento }
    - { texto: con cochera y piscina, nota: dos comodidades }
    - { texto: cerca del mar, nota: por significado, semantica: true }
---

## El problema

Casi todos los portales piden rellenar casillas. Pero **quien busca casa no piensa en casillas**: escribe como habla, con jerga, abreviaturas y faltas.

Además, hay cosas que ninguna casilla recoge. "Cerca de parques" o "con vista al volcán" no son un filtro, y muchas veces son lo que decide.

## Cómo lo resuelve

### Primero, reglas

Precios, metros, dormitorios y jerga los sacan reglas escritas a mano. Responden al momento, no cuestan nada y **nunca se inventan un número**.

### Un modelo de lenguaje, solo si hace falta

Cuando la frase es ambigua, la lee un modelo. Solo puede proponer nombres: **los identificadores salen siempre de nuestra base de datos**, y en los números mandan las reglas.

### Lo que sobra, por significado

El resto de la frase se convierte en un vector y se compara con los anuncios dentro de PostgreSQL. **Los filtros mandan**: la búsqueda semántica solo ordena lo que ya los cumple.

## Lo más difícil

> Un buscador inteligente que se cae es peor que uno sencillo.

Por eso cada capa puede fallar sin arrastrar a las demás. Si el modelo tarda, siguen las reglas. Si falla la parte semántica, se ordena por palabras. **Quien busca nunca ve un error por eso.**

También costó perdonar las faltas sin pasarse. "Miraflres" tiene que encontrar Miraflores, pero en una de las pruebas "la ciudad blanca", que es Arequipa, acababa en un distrito llamado Ciudad Nueva.

## El equipo

Somos tres: un socio que conoce el sector, un desarrollador centrado en backend y base de datos, y yo. El portal sigue en desarrollo, así que todavía no hay enlace ni código público.
