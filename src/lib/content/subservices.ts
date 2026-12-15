import { getEntrySlug } from '@lib/content/entries';
import { useTranslatedPath, type Language } from '@lib/i18n/utils';
import { getCollection } from 'astro:content';

export interface Subservice {
  title: string;
  href: string;
}

// Trabajos especializados de cada servicio (p. ej. refuerzos y bancadas dentro de estructuras)
export async function getSubservices(lang: Language): Promise<Record<string, Subservice[]>> {
  const trPath = useTranslatedPath(lang);
  const entries = await getCollection(
    'services',
    ({ id, data }) => id.endsWith(`/${lang}`) && data.type === 'service-specialty' && !data.draft,
  );

  return entries
    .sort((a, b) => a.data.order - b.data.order)
    .reduce<Record<string, Subservice[]>>((groups, entry) => {
      (groups[entry.data.serviceKey] ??= []).push({
        title: entry.data.shortTitle ?? entry.data.internalTitle ?? entry.data.title,
        href: trPath(`/servicios/${getEntrySlug(entry)}/`),
      });
      return groups;
    }, {});
}
