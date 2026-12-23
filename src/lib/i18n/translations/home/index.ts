import { blogTranslations } from './blog';
import { heroTranslations } from './hero';
import { projectsTranslations } from './projects';
import { sectorsTranslations } from './sectors';
import { seoTextTranslations } from './seoText';
import { serviceAreasTranslations } from './serviceArea';
import { servicesTranslations } from './services';
import { testimonialsTranslations } from './testimonials';
import { whyUsTranslations } from './whyUs';

export const homeTranslations = {
  es: {
    home: {
      title: 'Herrería y estructuras metálicas en Barcelona',
      description:
        'Estructuras metálicas, refuerzos, puertas, rejas, barandillas y mobiliario a medida para empresas, industria y viviendas en Barcelona, Maresme y Vallès.',

      ...heroTranslations.es,
      ...blogTranslations.es,
      ...servicesTranslations.es,
      ...projectsTranslations.es,
      ...sectorsTranslations.es,
      ...whyUsTranslations.es,
      ...serviceAreasTranslations.es,
      ...testimonialsTranslations.es,
      ...seoTextTranslations.es,
    },
  },

  ca: {
    home: {
      title: 'Ferreria i estructures metàl·liques a Barcelona',
      description:
        'Estructures metàl·liques, reforços, portes, reixes, baranes i mobiliari a mida per a empreses, indústria i habitatges a Barcelona, Maresme i Vallès.',

      ...heroTranslations.ca,
      ...blogTranslations.ca,
      ...servicesTranslations.ca,
      ...projectsTranslations.ca,
      ...sectorsTranslations.ca,
      ...whyUsTranslations.ca,
      ...serviceAreasTranslations.ca,
      ...testimonialsTranslations.ca,
      ...seoTextTranslations.ca,
    },
  },

  en: {
    home: {
      title: 'Metalwork and metal structures in Barcelona',
      description:
        'Custom metal structures, reinforcement, gates, railings and furniture for companies, industry and homes in Barcelona, the Maresme and the Vallès.',

      ...heroTranslations.en,
      ...blogTranslations.en,
      ...servicesTranslations.en,
      ...projectsTranslations.en,
      ...sectorsTranslations.en,
      ...whyUsTranslations.en,
      ...serviceAreasTranslations.en,
      ...testimonialsTranslations.en,
      ...seoTextTranslations.en,
    },
  },
} as const;
