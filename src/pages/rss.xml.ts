import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../config';
import { absoluteUrl, getAutor, getNoticias, noticiaUrl } from '../lib/utils';

const escapeXml = (texto: string) =>
  texto.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c] ?? c);

export async function GET(context: APIContext) {
  const noticias = (await getNoticias()).filter((noticia) => !noticia.data.draft);

  const items = await Promise.all(
    noticias.map(async (noticia) => {
      const autor = await getAutor(noticia);
      return {
        title: noticia.data.title,
        pubDate: noticia.data.pubDate,
        description: noticia.data.description,
        link: noticiaUrl(noticia.id),
        categories: noticia.data.tags,
        customData: `<dc:creator>${escapeXml(autor.data.name)}</dc:creator>`,
      };
    }),
  );

  return rss({
    title: `${SITE.siteName} — Noticias`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items,
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
      dc: 'http://purl.org/dc/elements/1.1/',
    },
    customData: [
      `<language>${SITE.lang.toLowerCase()}</language>`,
      `<atom:link href="${absoluteUrl('/rss.xml')}" rel="self" type="application/rss+xml"/>`,
    ].join(''),
  });
}
