import type { Language } from '@lib/i18n/types';

import businessInfo from './info';

/** Textos de la empresa para los datos estructurados, en el idioma de cada página. */
export const businessSchemaText: Record<Language, { description: string; services: string[] }> = {
  es: {
    description: businessInfo.description,
    services: businessInfo.services,
  },
  ca: {
    description:
      'Empresa especialitzada en fusteria metàl·lica, estructures metàl·liques i soldadura professional per a projectes residencials, comercials i industrials a Barcelona, el Maresme i el Vallès.',
    services: [
      'Estructures metàl·liques',
      'Reforços estructurals metàl·lics',
      'Bancades i suports metàl·lics',
      'Fabricació de peces metàl·liques a mida',
      'Fusteria metàl·lica',
      'Soldadura professional',
      'Reixes metàl·liques',
      'Baranes metàl·liques',
      'Portes metàl·liques',
      'Tancaments metàl·lics',
      'Pèrgoles metàl·liques',
    ],
  },
  en: {
    description:
      'Company specialising in metalwork, metal structures and professional welding for residential, commercial and industrial projects in Barcelona, the Maresme and the Vallès.',
    services: [
      'Metal structures',
      'Structural steel reinforcement',
      'Steel bases and supports',
      'Custom metal parts fabrication',
      'Metalwork',
      'Professional welding',
      'Metal security grilles',
      'Metal railings',
      'Metal doors',
      'Metal enclosures',
      'Metal pergolas',
    ],
  },
};
