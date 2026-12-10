# Alerta Pasajero Metropolitano (APM) · sitio web

Sitio oficial de APM, movimiento ciudadano de usuarias y usuarios del Metropolitano de Lima. Es un sitio **100 % estático** hecho con [Astro 5](https://astro.build) y [Tailwind CSS 4](https://tailwindcss.com): noticias, quiénes somos y contacto.

No tiene base de datos, cuentas, comentarios, pagos ni analítica. No usa cookies ni `localStorage`. Las noticias se publican agregando archivos Markdown al repositorio.

> **Importante:** el autor y las tres noticias incluidas son **contenido de ejemplo**. Revísalos o reemplázalos antes de publicar el sitio. En especial, confirmen con el equipo las referencias legales de las noticias semilla.

---

## Requisitos

- [Node.js](https://nodejs.org) 20.3 o superior (recomendado: 22 o 24).
- npm (viene con Node.js).

## Comandos

```bash
npm install       # instala las dependencias (solo la primera vez)
npm run dev       # sitio en desarrollo: http://localhost:4321
npm run build     # genera el sitio final en la carpeta dist/
npm run preview   # sirve dist/ para revisarlo antes de publicar
```

## Estructura

```
public/                  Archivos que se publican tal cual
├─ favicon.svg           Ícono del sitio
├─ apple-touch-icon.png  Ícono para pantallas de inicio (iPhone/iPad)
├─ og-default.png        Imagen al compartir en redes (1200 × 630)
├─ fonts/                Tipografías alojadas en el propio sitio
└─ images/
   ├─ whatsapp-qr.png    Código QR del canal de WhatsApp
   ├─ hero-estacion-central.webp  Imagen de la portada
   ├─ noticias/          Portadas e imágenes de las noticias
   └─ autores/           Fotos o avatares de autores
src/
├─ config.ts             ← Nombre, lema, enlaces, redes y colores
├─ content/
│  ├─ noticias/          ← Una noticia = un archivo .md
│  └─ autores/           ← Un autor = un archivo .md
├─ content.config.ts     Campos permitidos en noticias y autores
├─ components/           Header, Footer, menú móvil, tarjetas, etc.
├─ layouts/              Plantilla base (SEO, header y footer)
├─ lib/                  Funciones de apoyo (fechas, medidas de imágenes, Markdown)
├─ pages/                Páginas y rutas (/, /noticias, /nosotros, ...)
└─ styles/global.css     Estilos y tipografía
.pages.yml               Configuración opcional de Pages CMS
```

---

## Publicar una noticia

Se puede hacer todo desde la web de GitHub, sin instalar nada.

### 1. Sube las imágenes

1. En GitHub, entra a la carpeta `public/images/noticias/`.
2. Pulsa **Add file → Upload files** y sube la portada (y las imágenes del cuerpo, si las hay).
3. Usa nombres en minúsculas, sin espacios ni tildes: `paradero-naranjal.jpg`.

Recomendado para portadas: **JPG horizontal de 1600 × 900 px** (proporción 16:9) y menos de 300 KB.

### 2. Crea el archivo de la noticia

1. Entra a `src/content/noticias/` y pulsa **Add file → Create new file**.
2. Ponle de nombre `AAAA-MM-DD-titulo-corto.md`, por ejemplo `2026-12-15-asamblea-de-usuarios.md`.
   Ese nombre define la dirección: `/noticias/2026-12-15-asamblea-de-usuarios/`.
3. Pega esta plantilla y completa los datos:

```markdown
---
title: "Título de la noticia"
description: "Bajada de una o dos líneas: se ve bajo el título, en las tarjetas y al compartir."
pubDate: 2026-12-15
author: equipo
cover: /images/noticias/paradero-naranjal.jpg
coverAlt: "Descripción de lo que muestra la portada"
tags: ["Metropolitano", "ATU"]
draft: false
---

Primer párrafo de la noticia.

## Un subtítulo

Texto con **negritas** y un [enlace](https://www.gob.pe/atu).

> Una cita destacada.

- Un punto de una lista
- Otro punto

1. Lista numerada
2. Segundo paso

![Texto alternativo que describe la imagen](/images/noticias/foto.jpg "Epígrafe que se verá debajo de la imagen")
```

| Campo | Obligatorio | Qué es |
| --- | --- | --- |
| `title` | Sí | Título. |
| `description` | Sí | Bajada o resumen. |
| `pubDate` | Sí | Fecha de publicación (`AAAA-MM-DD`). Ordena las noticias. |
| `updatedDate` | No | Fecha de actualización, si corriges la noticia después. |
| `author` | Sí | Nombre del archivo del autor, sin `.md` (por ejemplo, `equipo`). |
| `cover` | No | Ruta de la portada. Si no hay, se muestra un fondo de marca. |
| `coverAlt` | Sí, si hay `cover` | Texto alternativo de la portada. Si falta, el build se detiene con un aviso. |
| `tags` | No | Etiquetas (se usan en buscadores y en el RSS). |
| `draft` | No | `true` = borrador: solo se ve con `npm run dev`, no se publica. |

**Imágenes dentro del texto.** Escribe `![texto alternativo](/images/noticias/archivo.jpg "Epígrafe")` en un párrafo propio. El sitio la convierte en una figura con su epígrafe debajo. Si no escribes epígrafe, se usa el texto alternativo.

### 3. Guarda y publica

Pulsa **Commit changes**. Vercel detecta el cambio y vuelve a publicar el sitio en aproximadamente un minuto. La noticia aparece en la portada, en `/noticias/`, en la página del autor y en el RSS.

Para **editar** una noticia, abre su archivo y pulsa el lápiz. Para **despublicarla** sin borrarla, cambia `draft: false` por `draft: true`.

---

## Agregar un autor

1. Sube su foto (cuadrada, ideal 400 × 400 px) a `public/images/autores/`.
2. Crea `src/content/autores/nombre-apellido.md`:

```markdown
---
name: "Nombre Apellido"
role: "Vocera de APM"
bio: "Una o dos líneas sobre quién es."
avatar: /images/autores/nombre-apellido.jpg
---
```

3. En sus noticias escribe `author: nombre-apellido`. Su página será `/autores/nombre-apellido/`.

`avatar` es opcional: sin foto se muestran sus iniciales.

---

## Cambiar nombre, colores, redes y contacto

Todo está en **`src/config.ts`**, comentado campo por campo:

- `siteName`, `shortName` (la sigla del logo), `tagline` y `description`. Si la sigla coincide con las iniciales del nombre (APM = **A**lerta **P**asajero **M**etropolitano), esas letras se pintan de dorado.
- `url`: la dirección pública del sitio. El valor actual (`https://apm-peru.vercel.app`) es una suposición: cámbiala por la dirección real que les dé Vercel o por su dominio propio. Se usa en enlaces canónicos, sitemap, `robots.txt`, RSS y al compartir.
- `whatsappUrl`: el enlace del canal de WhatsApp. Lo usan todos los botones "Únete al WhatsApp".
- `whatsappQr`: la imagen del QR del canal. En computadoras, los botones de WhatsApp abren una ventana con este QR para escanearlo con el celular. En celulares, o sin JavaScript, van directo al canal. Para cambiar el QR, reemplaza `public/images/whatsapp-qr.png`. Si dejas `whatsappQr` vacío, la ventana no se usa.
- `heroImage`: la imagen de la portada (`src`) y su descripción para lectores de pantalla (`alt`). Usa una imagen horizontal y ancha (la actual mide 1493 × 640 px, en WebP). Desde 1280 px de ancho va a la derecha del titular; en pantallas más chicas, debajo de los botones. Con `src: ''` la portada queda solo con texto.
- `email`: está vacío porque aún no tienen correo. Mientras siga vacío, no aparece en ninguna parte del sitio. Cuando lo tengan, escríbelo aquí y se mostrará en el pie de página y en Contacto.
- `socials`: la URL del perfil en cada red. Las que queden vacías no se muestran.
- `nav`: los enlaces del menú.
- `colors`: los cinco colores de la marca. Los grises de texto y los bordes se calculan a partir de ellos. Si cambian la paleta, revisen que el texto siga siendo legible.
- `formEndpoint`: formulario de contacto opcional (ver más abajo).

Los textos de la página "Quiénes somos" (misión, visión, consensos y demandas) están al inicio de `src/pages/nosotros.astro`.

Si cambian el nombre o el logo, reemplacen también las imágenes `public/favicon.svg`, `public/apple-touch-icon.png`, `public/og-default.png` y la portada `public/images/noticias/metropolitano.jpg`, porque llevan la sigla o el nombre dibujados.

---

## Despliegue en Vercel

1. Suban el proyecto a un repositorio de GitHub.
2. En [vercel.com](https://vercel.com), pulsen **Add New → Project** e importen el repositorio.
3. Vercel detecta **Astro** automáticamente: comando de build `npm run build` y carpeta de salida `dist`. No hace falta cambiar nada ni agregar variables de entorno.
4. Pulsen **Deploy**.

Desde entonces, cada commit en la rama principal publica el sitio solo. Si conectan un dominio propio, actualicen `url` en `src/config.ts`.

---

## Opcional: editar desde un panel (Pages CMS)

El archivo `.pages.yml` deja listo [Pages CMS](https://pagescms.org), un editor visual gratuito que guarda los cambios como commits en GitHub. Para usarlo, entren a pagescms.org, inicien sesión con GitHub y elijan este repositorio. Verán "Noticias", "Autores" y las carpetas de imágenes.

Pages CMS es un servicio externo con acceso al repositorio: autoricen solo a las personas que editan contenido.

## Opcional: formulario de contacto

Por defecto, la página de contacto muestra solo correo y WhatsApp. Para agregar un formulario sin servidor propio, creen un formulario en un servicio como [Formspree](https://formspree.io) y peguen su dirección en `formEndpoint` dentro de `src/config.ts`. Los mensajes pasarán por ese servicio, así que revisen su política de privacidad.

---

## Notas técnicas

- **Astro 5.** El proyecto usa Astro 5 (5.18.x), como se pidió. La versión actual de Astro es la 7, y `npm audit` muestra avisos de seguridad que solo se corrigen en Astro 7. Casi todos afectan funciones que este sitio no usa (servidor, server islands, MDX, transiciones, optimización de imágenes): el resultado publicado es HTML, CSS y dos scripts pequeños. Conviene planificar la actualización a Astro 7.
- **`overrides` en `package.json`.** Fija Vite 6 para que Tailwind use la misma versión que Astro 5 y no se instale una segunda copia de Vite.
- **Tipografías.** Archivo (títulos) y Atkinson Hyperlegible Next (texto) están en `public/fonts/` con licencia SIL Open Font License. No se cargan fuentes de terceros.
- **JavaScript.** Solo para el menú móvil, el botón "Copiar enlace" y la ventana del QR de WhatsApp. Sin JavaScript, el menú se reemplaza por los enlaces visibles en el header, "Copiar enlace" se oculta, y los botones de WhatsApp y "Compartir por WhatsApp" siguen funcionando porque son enlaces normales.
- **Ventana del QR.** Se abre al hacer clic en un botón de WhatsApp, nunca sola: sin cookies ni `localStorage` no se puede recordar si alguien la cerró, y aparecería en cada página.
- **Fechas.** Se muestran en formato corto en español ("8 dic 2026") y se calculan en UTC para que no se corran un día por la zona horaria.
- **`robots.txt`** se genera desde `src/pages/robots.txt.ts` para que la dirección del sitemap siempre use el `url` de la configuración.
- **Revisión de tipos (opcional).** No está entre las dependencias para mantenerlas al mínimo. Para ejecutarla sin modificar `package.json`:

  ```bash
  npm install --no-save @astrojs/check@0.9.8 @astrojs/language-server@2.16.16 typescript@5
  npx astro check
  ```

  Esas versiones son las compatibles con Astro 5.
