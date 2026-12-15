import { getEntryKey, getEntrySlug } from '@lib/content/entries';
import { companyWorksTranslations } from '@lib/i18n/translations/companyWorks';
import { useTranslatedPath, type Language } from '@lib/i18n/utils';
import { getCollection } from 'astro:content';

// Páginas de trabajos especializados para empresas (refuerzos, bancadas, piezas)
export async function getCompanyWorks(lang: Language) {
  const trPath = useTranslatedPath(lang);
  const copy = companyWorksTranslations[lang as 'es' | 'ca' | 'en'];

  const services = await getCollection(
    'services',
    ({ id, data }) => id.endsWith(`/${lang}`) && data.type === 'service-specialty' && !data.draft,
  );

  const items = services
    .sort((a, b) => a.data.order - b.data.order)
    .map((service) => ({
      title: service.data.internalTitle ?? service.data.title,
      description: copy.items[getEntryKey(service)] ?? service.data.description,
      href: trPath(`/servicios/${getEntrySlug(service)}/`),
      image: service.data.coverImage,
      imageAlt: service.data.coverAlt,
    }));

  return { copy, items };
}
