import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

/** Imagen JPG sin recortar (máx. 1200 px de ancho, sin ampliar) para los datos estructurados. */
export async function getSchemaImage(src: ImageMetadata, siteUrl: string) {
  const image = await getImage({ src, width: Math.min(1200, src.width), format: 'jpg' });

  return image.src.startsWith('http') ? image.src : `${siteUrl}${image.src}`;
}
