import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { SITE } from '../config';

export type Noticia = CollectionEntry<'noticias'>;
export type Autor = CollectionEntry<'autores'>;

/**
 * Noticias ordenadas de la más reciente a la más antigua.
 * Los borradores (`draft: true`) solo aparecen con `npm run dev`.
 */
export async function getNoticias(): Promise<Noticia[]> {
  const noticias = await getCollection('noticias', ({ data }) => import.meta.env.DEV || !data.draft);
  return noticias.sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime() || b.id.localeCompare(a.id),
  );
}

/** Devuelve el autor de una noticia o detiene el build con un mensaje claro. */
export async function getAutor(noticia: Noticia): Promise<Autor> {
  const autor = await getEntry(noticia.data.author);
  if (!autor) {
    const id = noticia.data.author.id;
    throw new Error(
      `La noticia "${noticia.id}" indica el autor "${id}", pero no existe el archivo src/content/autores/${id}.md.`,
    );
  }
  return autor;
}

// Las fechas del frontmatter (2026-12-08) se leen como medianoche UTC.
// Se formatean en UTC para que no se corran un día según la zona horaria.
const formatoFecha = new Intl.DateTimeFormat('es-PE', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/** Fecha corta en español: "8 dic 2026" (sin el punto de la abreviatura). */
export function formatDate(date: Date): string {
  return formatoFecha
    .formatToParts(date)
    .map((parte) => (parte.type === 'month' ? parte.value.replace(/\.$/, '') : parte.value))
    .join('');
}

/** Fecha para el atributo `datetime` de <time>: "2026-12-08". */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export const noticiaUrl = (id: string) => `/noticias/${id}/`;
export const autorUrl = (id: string) => `/autores/${id}/`;

/** Convierte una ruta interna en URL absoluta usando `SITE.url`. */
export function absoluteUrl(ruta: string): string {
  return new URL(ruta, SITE.url).href;
}

/** Valor de `aria-current` para un enlace del menú según la página actual. */
export function ariaCurrent(pathname: string, href: string): 'page' | 'true' | undefined {
  const actual = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (actual === href) return 'page';
  return href !== '/' && actual.startsWith(href) ? 'true' : undefined;
}

/** Separa un texto en tramos, marcando las palabras en MAYÚSCULAS para resaltarlas. */
export function splitEmphasis(texto: string): { text: string; strong: boolean }[] {
  return texto
    .split(/(?<!\p{L})(\p{Lu}{2,})(?!\p{L})/u)
    .filter(Boolean)
    .map((tramo) => ({ text: tramo, strong: /^\p{Lu}{2,}$/u.test(tramo) }));
}

/**
 * Prepara el nombre del movimiento para mostrarlo con acentos dorados.
 * Si la sigla coincide con las iniciales del nombre (A·lerta P·asajero
 * M·etropolitano → APM), se resaltan esas iniciales; si no, la última palabra.
 */
export function brandWords(nombre: string, sigla: string): { lead: string; rest: string }[] {
  const palabras = nombre.trim().split(/\s+/);
  const letras = [...sigla.toLocaleUpperCase('es-PE')];
  let i = 0;
  const conInicial = palabras.map((palabra) => {
    const coincide = i < letras.length && palabra.charAt(0).toLocaleUpperCase('es-PE') === letras[i];
    if (coincide) i += 1;
    return coincide;
  });
  if (letras.length > 0 && i === letras.length) {
    return palabras.map((palabra, n) =>
      conInicial[n] ? { lead: palabra.charAt(0), rest: palabra.slice(1) } : { lead: '', rest: palabra },
    );
  }
  return palabras.map((palabra, n) =>
    n === palabras.length - 1 ? { lead: palabra, rest: '' } : { lead: '', rest: palabra },
  );
}

/** Cantidad de letras de la palabra más larga del nombre (para ajustar titulares). */
export function longestWord(texto: string): number {
  return Math.max(...texto.trim().split(/\s+/).map((palabra) => palabra.length));
}

export interface SocialLink {
  label: string;
  href: string;
  /** Usuario visible (por ejemplo, "@alerta.pasajero"), si se puede leer de la URL. */
  handle?: string;
}

const etiquetasRedes: Record<keyof typeof SITE.socials, string> = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  facebook: 'Facebook',
  x: 'X (Twitter)',
};

/** Redes configuradas en src/config.ts (las vacías se omiten). */
export function getSocialLinks(): SocialLink[] {
  return (Object.keys(etiquetasRedes) as (keyof typeof SITE.socials)[])
    .filter((red) => SITE.socials[red].trim() !== '')
    .map((red) => {
      const href = SITE.socials[red].trim();
      let handle: string | undefined;
      try {
        const primerTramo = new URL(href).pathname.split('/').filter(Boolean)[0] ?? '';
        if (red === 'tiktok' && primerTramo.startsWith('@')) handle = primerTramo;
        if ((red === 'instagram' || red === 'x') && /^[\w.]+$/.test(primerTramo)) handle = `@${primerTramo}`;
      } catch {
        // URL inválida: se muestra solo el nombre de la red.
      }
      return { label: etiquetasRedes[red], href, handle };
    });
}
