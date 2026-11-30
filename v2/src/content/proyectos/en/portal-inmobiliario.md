---
titulo: Real estate portal
gancho: Search for a home the way you would describe it.
resumen: A portal for the Peruvian market, built as a team. You write what you want in your own words and the search engine turns it into filters.
detalle:
  clave: It searches by meaning, not just by words.
  texto: What doesn’t fit in a form field, like "near parks", still counts when ranking the results.
orden: 3
tipo: ficha
estado: desarrollo
rol: Frontend, part of the backend, the search engine and deployment, in a team of three.
tecnologias: [Laravel, PostgreSQL, React, TypeScript]
frases:
  - - { texto: depa, nota: 'slang for flat' }
    - { texto: de 3 dormitorios, nota: three bedrooms or more }
    - { texto: en miraflres, nota: 'Miraflores, Lima' }
    - { texto: hasta S/ 250 mil, nota: maximum price }
    - { texto: cerca de parques, nota: 'near parks, by meaning', semantica: true }
  - - { texto: alquiler, nota: 'to rent' }
    - { texto: de depa, nota: 'slang for flat' }
    - { texto: amoblado, nota: 'furnished, by meaning', semantica: true }
    - { texto: en Surco, nota: Santiago de Surco }
    - { texto: máx $800, nota: 'dollars, converted to soles' }
  - - { texto: depa, nota: 'slang for flat' }
    - { texto: con cochera y piscina, nota: 'two amenities: parking and pool' }
    - { texto: cerca del mar, nota: 'near the sea, by meaning', semantica: true }
---

## The problem

Most portals ask you to fill in a form. But **people looking for a home don’t think in form fields**: they write the way they talk, with slang, abbreviations and typos.

There are also things no field captures. "Near parks" or "with a view of the volcano" is not a filter, and it is often what decides.

## How it works

### Rules first

Prices, square metres, bedrooms and slang are extracted by hand-written rules. They answer instantly, cost nothing and **never make up a number**.

### A language model, only when needed

When the sentence is ambiguous, a model reads it. It can only suggest names: **identifiers always come from our database**, and on numbers the rules win.

### The rest, by meaning

What is left of the sentence becomes a vector and is compared with the listings inside PostgreSQL. **Filters rule**: semantic search only ranks what already matches them.

## The hardest part

> A smart search engine that goes down is worse than a simple one.

So every layer can fail without dragging the others down. If the model is slow, the rules carry on. If the semantic part fails, results are ranked by words. **The person searching never sees an error because of it.**

Forgiving typos without overdoing it was also hard. "Miraflres" has to find Miraflores, but in one test "the white city", which is Arequipa, ended up in a district called Ciudad Nueva.

## The team

There are three of us: a partner who knows the sector, a developer focused on backend and database, and me. The portal is still in development, so there is no public link or code yet.
