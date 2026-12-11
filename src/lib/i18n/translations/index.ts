// Common translations
import { commonTranslations } from './common';

// Home translations
import { homeTranslations } from './home';

// Blog translations
import { blogTranslations } from './blog';

// Projects translations
import { projectsTranslations } from './projects';

// Services translations
import { servicesTranslations } from './services';

// Contact translations
import { contactTranslations } from './contact';

// Navigation translations
import { navigationTranslations } from './navigation';

// Footer translations
import { footerTranslations } from './footer';

// Header translations
import { headerTranslations } from './header';

// For businesses page translations
import { forBusinessTranslations } from './forBusiness';

export const translations = {
  es: {
    ...commonTranslations.es,
    ...homeTranslations.es,
    ...blogTranslations.es,
    ...projectsTranslations.es,
    ...servicesTranslations.es,
    ...contactTranslations.es,
    ...navigationTranslations.es,
    ...footerTranslations.es,
    ...headerTranslations.es,
    ...forBusinessTranslations.es,
  },
  ca: {
    ...commonTranslations.ca,
    ...homeTranslations.ca,
    ...blogTranslations.ca,
    ...projectsTranslations.ca,
    ...servicesTranslations.ca,
    ...contactTranslations.ca,
    ...navigationTranslations.ca,
    ...footerTranslations.ca,
    ...headerTranslations.ca,
    ...forBusinessTranslations.ca,
  },
  en: {
    ...commonTranslations.en,
    ...homeTranslations.en,
    ...blogTranslations.en,
    ...projectsTranslations.en,
    ...servicesTranslations.en,
    ...contactTranslations.en,
    ...navigationTranslations.en,
    ...footerTranslations.en,
    ...headerTranslations.en,
    ...forBusinessTranslations.en,
  },
} as const;
