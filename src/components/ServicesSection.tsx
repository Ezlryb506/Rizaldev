'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  Check,
  Clock,
  FileCode2,
  Gauge,
  Globe,
  Layers,
  LayoutGrid,
  Lock,
  Plug,
  ShieldCheck,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { useLanguage } from '@/contexts/LanguageContext';
import { servicesTranslations } from '@/data/translations/services';
import type { ServicesTranslations } from '@/data/translations/types';

type ServiceKey = keyof ServicesTranslations['list'];
type AdvantageKey = keyof ServicesTranslations['advantages']['list'];

const SERVICE_ORDER: readonly ServiceKey[] = [
  'webDev',
  'frontend',
  'integration',
  'consultation',
  'optimization',
  'designSystem',
];

const ADVANTAGE_ORDER: readonly AdvantageKey[] = [
  'specDriven',
  'quality',
  'fullstack',
  'automation',
  'security',
  'maintainability',
];

const SERVICE_ICONS: Record<
  ServiceKey,
  React.ComponentType<{ className?: string }>
> = {
  webDev: Globe,
  frontend: Zap,
  integration: Plug,
  consultation: Bot,
  optimization: Gauge,
  designSystem: LayoutGrid,
};

const ADVANTAGE_ICONS: Record<
  AdvantageKey,
  React.ComponentType<{ className?: string }>
> = {
  specDriven: FileCode2,
  quality: ShieldCheck,
  fullstack: Layers,
  automation: Sparkles,
  security: Lock,
  maintainability: Wrench,
};

const SERVICE_STAGGER_MS = [0, 40, 75, 100, 120, 135] as const;

const ServicesSection = () => {
  const { language } = useLanguage();
  const t = servicesTranslations[language] || servicesTranslations.en;

  const detailsLinkLabel =
    language === 'id'
      ? 'Lihat Detail Layanan & FAQ'
      : 'View Service Details & FAQ';
  const contactCtaLabel =
    language === 'id' ? 'Diskusikan Proyek' : 'Discuss a Project';

  return (
    <section
      id="services"
      className="below-fold-section section-surface-band border-t border-[var(--border-subtle)] py-16 md:py-24"
    >
      <div className="container">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">{t.eyebrow}</span>
            <h2 className="section-title mt-4">{t.title}</h2>
            <p className="section-description">{t.description}</p>
          </div>
        </Reveal>

        {/* Services Grid */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICE_ORDER.map((key, index) => {
            const service = t.list[key];
            const Icon = SERVICE_ICONS[key];

            return (
              <Reveal
                key={key}
                delayMs={SERVICE_STAGGER_MS[index] ?? 135}
                variant="subtle"
                className="h-full"
              >
                <article className="editorial-card-interactive group flex h-full flex-col p-6">
                  <div className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent-primary)] transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-[var(--accent-primary)]"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-bold leading-snug text-[var(--text-primary)]">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {service.description}
                  </p>

                  <ul className="mt-5 mb-6 space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start gap-2.5 text-sm leading-snug text-[var(--text-secondary)]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <footer className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
                    <span className="font-mono text-xs font-medium text-[var(--text-muted)]">
                      {service.scopeLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)]">
                      <Clock
                        className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      {service.timeline}
                    </span>
                  </footer>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Engineering Principles / Advantages */}
        <Reveal delayMs={50} variant="subtle">
          <div className="mt-14">
            <h3 className="text-center font-display text-xl font-bold text-[var(--text-primary)] md:text-2xl">
              {t.advantages.title}
            </h3>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {ADVANTAGE_ORDER.map((key) => {
                const advantage = t.advantages.list[key];
                const Icon = ADVANTAGE_ICONS[key];

                return (
                  <article
                    key={key}
                    className="editorial-card-interactive group flex items-start gap-4 p-5"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent-primary)] transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-[var(--accent-primary)]"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h4 className="font-display text-base font-bold leading-snug text-[var(--text-primary)]">
                        {advantage.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {advantage.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Action Links to /services and #contact */}
        <Reveal delayMs={70} variant="subtle">
          <div className="editorial-card mt-10 flex flex-col items-start justify-between gap-5 p-6 md:flex-row md:items-center md:p-8">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)] md:text-xl">
                {t.ctaBlock.title}
              </h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {t.ctaBlock.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/services"
                transitionTypes={['nav-forward']}
                className="project-btn secondary min-h-[44px] px-4 py-2.5 text-sm no-underline"
              >
                <span>{detailsLinkLabel}</span>
                <ArrowRight
                  className="icon-nudge-right h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/#contact"
                className="project-btn primary min-h-[44px] px-5 py-2.5 text-sm no-underline"
              >
                <span>{contactCtaLabel}</span>
                <ArrowRight
                  className="icon-nudge-right h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ServicesSection;
