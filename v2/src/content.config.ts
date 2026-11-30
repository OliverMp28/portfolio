import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada proyecto existe dos veces, en es/ y en en/, con el mismo nombre de archivo.
const proyectos = defineCollection({
  loader: glob({ pattern: '{es,en}/*.md', base: './src/content/proyectos' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      /** Una frase corta que se lee antes que nada. */
      gancho: z.string().optional(),
      resumen: z.string(),
      /** Lo más curioso del proyecto por dentro. */
      detalle: z.object({ clave: z.string(), texto: z.string() }).optional(),
      orden: z.number().int(),
      /** "ficha": tiene página propia. "lista": solo sale en la portada. */
      tipo: z.enum(['ficha', 'lista']),
      /** Con false, la ficha aún no está escrita y no se genera su página. */
      publicada: z.boolean().default(true),
      estado: z.enum(['produccion', 'desarrollo']),
      rol: z.string(),
      tecnologias: z.array(z.string()).min(1),
      web: z.url().optional(),
      codigo: z.url().optional(),
      /** Sin captura, el portátil dibuja un buscador. */
      captura: image().optional(),
      capturaAlt: z.string().optional(),
      /** Frases de los tests del buscador, en español, y lo que entiende de cada trozo. */
      frases: z
        .array(
          z.array(
            z.object({
              texto: z.string(),
              nota: z.string(),
              semantica: z.boolean().default(false),
            }),
          ),
        )
        .optional(),
    }),
});

export const collections = { proyectos };
