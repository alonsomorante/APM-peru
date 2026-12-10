// @ts-check
/**
 * Plugin de Markdown (rehype) para las imágenes del cuerpo de las noticias.
 *
 * Cada imagen que va sola en su propio párrafo se convierte en
 * <figure> con <figcaption>. El epígrafe sale del título de la imagen:
 *
 *   ![Texto alternativo](/images/noticias/foto.jpg "Epígrafe visible")
 *
 * Si la imagen no tiene título, el epígrafe usa el texto alternativo.
 * Además agrega loading="lazy" y decoding="async" y, si el archivo existe
 * en /public, sus medidas (width y height) para evitar saltos de diseño.
 */
import path from 'node:path';
import { readImageSize } from './image-size.mjs';

/**
 * @typedef {{ type: string, value?: string, tagName?: string, properties?: Record<string, unknown>, children?: HastNode[] }} HastNode
 */

/** @param {{ publicDir?: string }} [options] */
export function rehypeFigure(options = {}) {
  const publicDir = path.resolve(options.publicDir ?? 'public');
  /** @param {HastNode} tree */
  return (tree) => {
    transform(tree, publicDir);
  };
}

/**
 * @param {HastNode} node
 * @param {string} publicDir
 */
function transform(node, publicDir) {
  if (!Array.isArray(node.children)) return;
  node.children = node.children.map((child) => {
    const image = standaloneImage(child);
    if (image) return toFigure(image, publicDir);
    transform(child, publicDir);
    return child;
  });
}

/**
 * Devuelve la imagen si el nodo es un párrafo que solo contiene una imagen.
 * @param {HastNode} node
 * @returns {HastNode | null}
 */
function standaloneImage(node) {
  if (node.type !== 'element' || node.tagName !== 'p' || !node.children) return null;
  const content = node.children.filter((child) => !(child.type === 'text' && !child.value?.trim()));
  const [only] = content;
  return content.length === 1 && only.type === 'element' && only.tagName === 'img' ? only : null;
}

/**
 * @param {HastNode} image
 * @param {string} publicDir
 * @returns {HastNode}
 */
function toFigure(image, publicDir) {
  const { title, ...properties } = image.properties ?? {};
  const alt = typeof properties.alt === 'string' ? properties.alt.trim() : '';
  const caption = (typeof title === 'string' ? title.trim() : '') || alt;
  const size = typeof properties.src === 'string' ? readImageSize(properties.src, publicDir) : null;

  /** @type {HastNode[]} */
  const children = [
    {
      ...image,
      properties: {
        ...properties,
        alt,
        loading: 'lazy',
        decoding: 'async',
        ...(size ? { width: size.width, height: size.height } : {}),
      },
    },
  ];
  if (caption) {
    children.push({
      type: 'element',
      tagName: 'figcaption',
      properties: {},
      children: [{ type: 'text', value: caption }],
    });
  }
  return { type: 'element', tagName: 'figure', properties: {}, children };
}
