'use client';

import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  HERO_SECONDARY_HREF,
  getHeroTranslation,
  getHeroWhatsAppHref,
} from '@/data/hero';

export function HeroActions() {
  const { language } = useLanguage();
  const hero = getHeroTranslation(language);
  const waHref = getHeroWhatsAppHref(language);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="hero-cta group w-full text-sm no-underline sm:w-auto sm:text-base [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_10px_22px_-14px_rgba(17,20,24,0.34)] dark:[@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_10px_24px_-14px_rgba(0,0,0,0.65)]"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{hero.cta.primary}</span>
        <ArrowUpRight className="icon-nudge-up-right h-4 w-4 shrink-0" aria-hidden="true" />
      </a>

      <a
        href={HERO_SECONDARY_HREF}
        className="btn-secondary group w-full text-sm no-underline sm:w-auto sm:text-base"
      >
        <span>{hero.cta.secondary}</span>
        <ArrowRight className="icon-nudge-right h-4 w-4 shrink-0" aria-hidden="true" />
      </a>
    </div>
  );
}

export default HeroActions;
