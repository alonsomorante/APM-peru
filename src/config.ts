/**
 * ──────────────────────────────────────────────────────────────────────
 *  CONFIGURACIÓN CENTRAL DEL SITIO
 * ──────────────────────────────────────────────────────────────────────
 *  Este es el único archivo que necesitas tocar para cambiar el nombre del
 *  movimiento, el lema, los enlaces de contacto, las redes y los colores.
 *  El header, el footer, el SEO y todas las páginas leen de aquí.
 *
 *  Después de editarlo, guarda, haz commit y Vercel vuelve a publicar solo.
 */

export interface NavItem {
  /** Texto visible del enlace. */
  label: string;
  /** Ruta interna. Termínala en "/" (por ejemplo, "/noticias/"). */
  href: string;
}

export interface SiteConfig {
  siteName: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  city: string;
  lang: string;
  ogLocale: string;
  whatsappUrl: string;
  whatsappQr: string;
  heroImage: {
    src: string;
    alt: string;
  };
  email: string;
  socials: {
    x: string;
    instagram: string;
    facebook: string;
    tiktok: string;
  };
  nav: NavItem[];
  formEndpoint: string;
  ogImage: string;
  colors: {
    olive: string;
    oliveSoft: string;
    gold: string;
    cream: string;
    ink: string;
  };
}

export const SITE: SiteConfig = {
  /** Nombre del movimiento. Aparece en el logo, los títulos y el pie de página. */
  siteName: 'Alerta Pasajero Metropolitano',

  /**
   * Sigla de la insignia del logo. Si coincide con las iniciales del nombre,
   * esas letras se resaltan en dorado (A·lerta P·asajero M·etropolitano).
   */
  shortName: 'APM',

  /**
   * Lema principal. Las palabras escritas en MAYÚSCULAS (como "TU")
   * se resaltan en dorado en la portada.
   */
  tagline: 'El Metropolitano no está a TU servicio',

  /** Descripción para buscadores y redes sociales (ideal: menos de 160 caracteres). */
  description:
    'Movimiento ciudadano y apartidario de usuarias y usuarios del Metropolitano de Lima. Exigimos un servicio seguro, digno, accesible y transparente.',

  /**
   * Dirección pública del sitio, sin "/" al final. Cámbiala cuando tengas
   * dominio propio: se usa en enlaces canónicos, sitemap, RSS y al compartir.
   */
  url: 'https://apm-peru.vercel.app',

  /** Ciudad que aparece en el pie de página ("Hecho en Lima"). */
  city: 'Lima',

  /** Idioma del sitio (atributo lang) y región para redes sociales. */
  lang: 'es-PE',
  ogLocale: 'es_PE',

  /** Enlace del canal de WhatsApp. Lo usan todos los botones "Únete al WhatsApp". */
  whatsappUrl: 'https://www.whatsapp.com/channel/0029VbDsC6sAu3aTGzC4fL2T',

  /**
   * Imagen del código QR del canal (dentro de /public). En computadoras, los
   * botones de WhatsApp abren una ventana con este QR para escanearlo con el
   * celular; en celulares van directo al enlace. Déjalo vacío ('') para no usarlo.
   */
  whatsappQr: '/images/whatsapp-qr.png',

  /**
   * Imagen de la portada (dentro de /public), idealmente horizontal y ancha.
   * En pantallas grandes va de fondo, a la derecha del titular; en celulares,
   * debajo de los botones. Déjala vacía (src: '') para una portada solo con texto.
   */
  heroImage: {
    src: '/images/hero-estacion-central.webp',
    alt: 'Ilustración de la Estación Central del Metropolitano: un bus articulado repleto y una multitud de pasajeros que empuja para subir en el andén de Embarque Norte.',
  },

  /** Correo de contacto público. Déjalo vacío ('') mientras no tengan uno: no se mostrará. */
  email: '',

  /**
   * Redes sociales: pega la URL completa del perfil.
   * Las que queden vacías ('') no se muestran.
   */
  socials: {
    x: 'https://x.com/AlertaPasajeroM',
    instagram: 'https://www.instagram.com/alerta.pasajero/',
    facebook: 'https://www.facebook.com/profile.php?id=61597102842226',
    tiktok: 'https://www.tiktok.com/@alerta.pasajero',
  },

  /** Menú principal (header, menú móvil y footer). */
  nav: [
    { label: 'Noticias', href: '/noticias/' },
    { label: 'Nosotros', href: '/nosotros/' },
    { label: 'Contacto', href: '/contacto/' },
  ],

  /**
   * Formulario de contacto OPCIONAL mediante un servicio externo como Formspree
   * (por ejemplo, 'https://formspree.io/f/abcdwxyz'). Si lo dejas vacío, el
   * formulario no aparece. Ten en cuenta que los mensajes pasarán por ese servicio.
   */
  formEndpoint: '',

  /** Imagen por defecto al compartir en redes (1200 × 630 px, dentro de /public). */
  ogImage: '/og-default.png',

  /**
   * Paleta de marca. Acepta colores hexadecimales (#RRGGBB).
   * Los tonos intermedios (grises de texto, bordes) se calculan a partir de
   * estos. Si cambias la paleta, revisa que el texto siga siendo legible.
   */
  colors: {
    /** Verde oliva oscuro: header, portada y bloques oscuros. */
    olive: '#1F1E14',
    /** Verde oliva medio: paneles y detalles sobre fondo oscuro. */
    oliveSoft: '#2B2A1F',
    /** Dorado: botones, acentos y subrayados. */
    gold: '#F2C200',
    /** Crema: fondo de lectura. */
    cream: '#F7F4EA',
    /** Tinta: texto principal y pie de página. */
    ink: '#141310',
  },
};
