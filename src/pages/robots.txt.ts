import type { APIRoute } from 'astro';
import { absoluteUrl } from '../lib/utils';

// Se genera en el build a partir de SITE.url (src/config.ts), así la
// dirección del sitemap siempre coincide con el dominio configurado.
export const GET: APIRoute = () =>
  new Response(['User-agent: *', 'Allow: /', '', `Sitemap: ${absoluteUrl('/sitemap-index.xml')}`, ''].join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
