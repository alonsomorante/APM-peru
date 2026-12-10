// @ts-check
/**
 * Lee el ancho y alto de una imagen de /public (JPEG, PNG, GIF, WebP o SVG)
 * sin dependencias externas. Lo usan el plugin de Markdown y la portada.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';

/** @typedef {{ width: number, height: number }} Size */

/**
 * @param {string} src Ruta pública, por ejemplo "/images/noticias/foto.jpg".
 * @param {string} [publicDir] Carpeta pública (por defecto, ./public).
 * @returns {Size | null}
 */
export function readImageSize(src, publicDir = path.resolve('public')) {
  if (!src.startsWith('/') || src.startsWith('//')) return null;
  try {
    const file = path.join(publicDir, decodeURIComponent(src.split(/[?#]/)[0]));
    if (!file.startsWith(publicDir + path.sep)) return null;
    return imageSize(readFileSync(file));
  } catch {
    return null;
  }
}

/**
 * @param {Buffer} buf
 * @returns {Size | null}
 */
function imageSize(buf) {
  try {
    if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47 && buf.toString('ascii', 12, 16) === 'IHDR') {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }
    if (buf.length > 10 && buf.toString('ascii', 0, 4) === 'GIF8') {
      return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
    }
    if (buf.length > 30 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
      return webpSize(buf);
    }
    if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      return jpegSize(buf);
    }
    const head = buf.toString('utf8', 0, Math.min(buf.length, 4096));
    if (head.includes('<svg')) return svgSize(head);
  } catch {
    // Archivo dañado o formato no reconocido: la imagen se muestra igual, sin medidas.
  }
  return null;
}

/** @param {Buffer} buf */
function webpSize(buf) {
  const chunk = buf.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') {
    return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  }
  if (chunk === 'VP8L') {
    const bits = buf.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (chunk === 'VP8X') {
    return { width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
  }
  return null;
}

const JPEG_SOF = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);

/** @param {Buffer} buf */
function jpegSize(buf) {
  let offset = 2;
  let orientation = 1;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = buf[offset + 1];
    if (marker === 0xff) {
      offset += 1;
      continue;
    }
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      offset += 2;
      continue;
    }
    if (marker === 0xd9 || marker === 0xda) break;
    const length = buf.readUInt16BE(offset + 2);
    if (marker === 0xe1) orientation = exifOrientation(buf, offset + 4) ?? orientation;
    if (JPEG_SOF.has(marker)) {
      const height = buf.readUInt16BE(offset + 5);
      const width = buf.readUInt16BE(offset + 7);
      // Las fotos de celular giradas (orientación EXIF 5 a 8) se muestran con los lados invertidos.
      return orientation >= 5 ? { width: height, height: width } : { width, height };
    }
    offset += 2 + length;
  }
  return null;
}

/**
 * @param {Buffer} buf
 * @param {number} start
 * @returns {number | null}
 */
function exifOrientation(buf, start) {
  if (buf.toString('ascii', start, start + 4) !== 'Exif') return null;
  const tiff = start + 6;
  const little = buf.toString('ascii', tiff, tiff + 2) === 'II';
  /** @param {number} at */
  const u16 = (at) => (little ? buf.readUInt16LE(at) : buf.readUInt16BE(at));
  /** @param {number} at */
  const u32 = (at) => (little ? buf.readUInt32LE(at) : buf.readUInt32BE(at));
  const ifd = tiff + u32(tiff + 4);
  const entries = u16(ifd);
  for (let i = 0; i < entries; i += 1) {
    const entry = ifd + 2 + i * 12;
    if (u16(entry) === 0x0112) return u16(entry + 8);
  }
  return null;
}

/** @param {string} text */
function svgSize(text) {
  const tag = text.match(/<svg\b[^>]*>/i)?.[0] ?? '';
  /** @param {string} name */
  const attr = (name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*["']([^"']+)["']`, 'i'))?.[1];
  const width = Number.parseFloat(attr('width') ?? '');
  const height = Number.parseFloat(attr('height') ?? '');
  if (width > 0 && height > 0) return { width: Math.round(width), height: Math.round(height) };
  const viewBox = attr('viewBox')?.split(/[\s,]+/).map(Number);
  if (viewBox?.length === 4 && viewBox[2] > 0 && viewBox[3] > 0) {
    return { width: Math.round(viewBox[2]), height: Math.round(viewBox[3]) };
  }
  return null;
}
