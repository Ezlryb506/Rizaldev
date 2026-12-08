import { coreTranslations } from './translations/core';
import type { CoreTranslations, SupportedLanguage } from './translations/types';

export const HERO_WHATSAPP_NUMBER = '6288809635936' as const;
export const HERO_SECONDARY_HREF = '#experience' as const;
export const HERO_INITIALS = 'AW' as const;

export function getHeroWhatsAppHref(language: SupportedLanguage): string {
  const message = coreTranslations[language].hero.cta.waMessage;
  return `https://wa.me/${HERO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getHeroTranslation(
  language: SupportedLanguage
): CoreTranslations['hero'] {
  return coreTranslations[language].hero;
}
