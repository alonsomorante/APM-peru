import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Los editores visuales (por ejemplo, Pages CMS) a veces guardan los campos
 * opcionales vacíos como '' o null. Los tratamos como "no definidos".
 */
const vacioComoIndefinido = (valor: unknown) => (valor === '' || valor === null ? undefined : valor);

/**
 * El autor se escribe con el nombre de su archivo, sin ".md" (por ejemplo, `author: equipo`).
 * Pages CMS lo guarda como ruta ("src/content/autores/equipo.md"); aquí se normaliza.
 */
const idDeAutor = (valor: unknown) =>
  typeof valor === 'string'
    ? valor
        .trim()
        .replace(/^(?:\.?\/)?src\/content\/autores\//, '')
        .replace(/\.md$/, '')
    : valor;

const autores = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/autores' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    bio: z.string(),
    avatar: z.preprocess(vacioComoIndefinido, z.string().optional()), // ruta pública: /images/autores/...
  }),
});

const noticias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.preprocess(vacioComoIndefinido, z.coerce.date().optional()),
      author: z.preprocess(idDeAutor, reference('autores')),
      cover: z.preprocess(vacioComoIndefinido, z.string().optional()), // /images/noticias/...
      coverAlt: z.preprocess(vacioComoIndefinido, z.string().optional()),
      tags: z.preprocess(vacioComoIndefinido, z.array(z.string()).default([])),
      draft: z.preprocess(vacioComoIndefinido, z.boolean().default(false)),
    })
    .refine((data) => !data.cover || Boolean(data.coverAlt?.trim()), {
      message:
        'La noticia tiene portada (cover) pero no tiene texto alternativo. Agrega "coverAlt" describiendo la imagen.',
      path: ['coverAlt'],
    }),
});

export const collections = { autores, noticias };
