import { coreTranslations } from './core';
import { experienceTranslations } from './experience';
import { credentialsTranslations } from './credentials';
import { projectsTranslations } from './projects';
import { techStackTranslations } from './tech-stack';
import { servicesTranslations } from './services';
import { contactTranslations } from './contact';
import type { FullTranslationSchema, SupportedLanguage } from './types';

export const supportedLanguages: readonly SupportedLanguage[] = ['en', 'id'] as const;
export const defaultLanguage: SupportedLanguage = 'en';

export const translations = {
  en: {
    core: coreTranslations.en,
    experience: experienceTranslations.en,
    credentials: credentialsTranslations.en,
    projects: projectsTranslations.en,
    techStack: techStackTranslations.en,
    services: servicesTranslations.en,
    contact: contactTranslations.en,
  },
  id: {
    core: coreTranslations.id,
    experience: experienceTranslations.id,
    credentials: credentialsTranslations.id,
    projects: projectsTranslations.id,
    techStack: techStackTranslations.id,
    services: servicesTranslations.id,
    contact: contactTranslations.id,
  },
} satisfies Record<SupportedLanguage, FullTranslationSchema>;

export {
  coreTranslations,
  experienceTranslations,
  credentialsTranslations,
  projectsTranslations,
  techStackTranslations,
  servicesTranslations,
  contactTranslations,
};
export { techStackSkills, type TechCategoryKey } from './tech-stack';
export * from './types';
