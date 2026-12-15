import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

/** Imagen 1200x630 para compartir la página (WhatsApp, Instagram, LinkedIn…). */
export async function getSocialImage(src?: ImageMetadata) {
  if (!src) return undefined;

  const image = await getImage({ src, width: 1200, height: 630, fit: 'cover', format: 'jpg' });

  return image.src;
}
