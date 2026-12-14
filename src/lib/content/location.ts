import type { CollectionEntry } from 'astro:content';

export const formatProjectLocation = (
  location?: CollectionEntry<'projects'>['data']['location'],
) => {
  if (!location) return '';

  return location.area ? `${location.name}, ${location.area}` : location.name;
};

/**
 * Zone keys used by service-location pages (barcelona, maresme, valles).
 * Projects store the town slug (cabrils, badalona…) plus its area
 * (Maresme, Barcelonès, Vallès Oriental…), so we derive the zone from the area.
 */
export function getProjectZoneKeys(location: ProjectLocation): string[] {
  const keys = new Set<string>();
  if (location?.slug) keys.add(location.slug);

  const area = (location?.area ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  if (area.includes('maresme')) keys.add('maresme');
  if (area.includes('valles')) keys.add('valles');
  if (area.includes('barcelon')) keys.add('barcelona');

  return [...keys];
}
