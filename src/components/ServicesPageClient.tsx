'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  ChevronRight,
  Clock,
  FileCode2,
  Gauge,
  Globe,
  HelpCircle,
  Layers,
  LayoutGrid,
  Lock,
  Mail,
  MessageCircle,
  Plug,
  ShieldCheck,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { useLanguage } from '@/contexts/LanguageContext';
import { servicesTranslations } from '@/data/translations/services';
import { contactTranslations } from '@/data/translations/contact';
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

const SERVICE_STAGGER_MS = [0, 35, 65, 90, 110, 125] as const;

export function ServicesPageClient() {
  const { language } = useLanguage();
  const t = servicesTranslations[language] || servicesTranslations.en;
  const contact = contactTranslations[language] || contactTranslations.en;

  const email = contact.details.email || 'arijalwinangun@gmail.com';
  const phoneDigits = (contact.details.phone || '+62 888 0963 5936').replace(/\D/g, '');
  const waBase = `https://wa.me/${phoneDigits}`;

  const backLabel = language === 'id' ? 'Kembali ke Beranda' : 'Back to Home';
  const contactLinkLabel =
    language === 'id' ? 'Buka Formulir Kontak' : 'Open Contact Form';
  const emailLabel = language === 'id' ? 'Email' : 'Email';
  const waLabel = 'WhatsApp';
  const keywordsAriaLabel =
    language === 'id' ? 'Kata kunci kapabilitas layanan' : 'Service capability keywords';

  return (
    <div className="portfolio-container surface-hero-backdrop py-10 sm:py-14 lg:py-16">
      <div className="container">
        {/* Hero Banner */}
        <header className="services-hero">
          <div className="flex flex-wrap items-center gap-3">
            <span className="section-eyebrow">{t.eyebrow}</span>
            <Link
              href="/"
              transitionTypes={['nav-back']}
              className="tactile-link group inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)] no-underline hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <ArrowLeft
                className="icon-nudge-left h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>{backLabel}</span>
            </Link>
          </div>

          <h1 className="hero-title mt-4 font-display leading-[1.1] text-[var(--text-primary)]">
            {t.title}
          </h1>
          <p className="hero-subtitle max-w-[68ch] leading-relaxed">
            {t.pageSubtitle}
          </p>

          <ul
            aria-label={keywordsAriaLabel}
            className="keyword-chips list-none p-0"
          >
            {t.keywordChips.map((chip) => (
              <li key={chip} className="keyword-chip">
                {chip}
              </li>
            ))}
          </ul>
        </header>

        {/* 6 Service Cards */}
        <section aria-labelledby="services-catalog-heading" className="mt-12">
          <h2 id="services-catalog-heading" className="visually-hidden">
            {t.title}
          </h2>
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_ORDER.map((key, index) => {
              const service = t.list[key];
              const Icon = SERVICE_ICONS[key];
              const subject =
                language === 'id'
                  ? `Konsultasi: ${service.title}`
                  : `Project Inquiry: ${service.title}`;
              const waText =
                language === 'id'
                  ? `Halo Arizal, saya tertarik mendiskusikan layanan "${service.title}".`
                  : `Hi Arizal, I would like to discuss "${service.title}".`;

              return (
                <Reveal
                  key={key}
                  delayMs={SERVICE_STAGGER_MS[index] ?? 125}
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
                      {service.features.map((feature, idx) => (
                        <li
                          key={idx}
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

                    <div className="mt-auto space-y-4 border-t border-[var(--border-subtle)] pt-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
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
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}
                          aria-label={`${emailLabel}: ${service.title}`}
                          className="project-btn primary min-h-[44px] flex-1 px-3.5 py-2 text-sm no-underline"
                        >
                          <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{emailLabel}</span>
                        </a>
                        <a
                          href={`${waBase}?text=${encodeURIComponent(waText)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${waLabel}: ${service.title}`}
                          className="project-btn secondary min-h-[44px] flex-1 px-3.5 py-2 text-sm no-underline"
                        >
                          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{waLabel}</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 6 Engineering Principles / Advantages */}
        <section
          aria-labelledby="advantages-heading"
          className="mt-16 border-t border-[var(--border-subtle)] pt-12"
        >
          <Reveal delayMs={40} variant="subtle">
            <div className="max-w-2xl">
              <h2
                id="advantages-heading"
                className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
              >
                {t.advantages.title}
              </h2>
            </div>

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
                      <h3 className="font-display text-base font-bold leading-snug text-[var(--text-primary)]">
                        {advantage.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {advantage.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </section>

        {/* Accessible FAQ Accordion (<details> / <summary>, no headings inside <summary>) */}
        <section
          aria-labelledby="faq-heading"
          className="mt-16 border-t border-[var(--border-subtle)] pt-12"
        >
          <Reveal delayMs={40} variant="subtle">
            <div className="editorial-card p-6 sm:p-8">
              <div className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent-primary)]"
                >
                  <HelpCircle className="h-5 w-5" />
                </span>
                <div>
                  <h2
                    id="faq-heading"
                    className="font-display text-2xl font-bold text-[var(--text-primary)]"
                  >
                    {t.faqTitle}
                  </h2>
                  <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                    {t.faqDescription}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {t.faqs.map((faq, index) => (
                  <details
                    key={index}
                    className="group rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] transition-colors duration-150 open:border-[var(--accent-border)] hover:border-[var(--border-primary)]"
                  >
                    <summary className="flex min-h-[48px] cursor-pointer list-none items-center gap-3 rounded-lg px-4 py-3.5 font-display text-base font-semibold text-[var(--text-primary)] select-none transition-colors duration-150 hover:text-[var(--accent-primary)] [&::-webkit-details-marker]:hidden">
                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-[var(--accent-primary)] transition-transform duration-200 ease-out-quart group-open:rotate-90 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                      <span>{faq.q}</span>
                    </summary>
                    <div className="panel-enter border-t border-[var(--border-subtle)] px-4 py-3.5 pl-11 text-sm leading-relaxed text-[var(--text-secondary)]">
                      <p>{faq.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* CTA Block */}
        <Reveal delayMs={50} variant="subtle">
          <section
            aria-labelledby="services-cta-heading"
            className="editorial-card mt-12 flex flex-col items-start justify-between gap-5 p-6 md:flex-row md:items-center md:p-8"
          >
            <div>
              <h2
                id="services-cta-heading"
                className="font-display text-xl font-bold text-[var(--text-primary)]"
              >
                {t.ctaBlock.title}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {t.ctaBlock.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={waBase}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn primary min-h-[44px] px-5 py-2.5 text-sm no-underline"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.ctaBlock.button}</span>
              </a>

              <Link
                href="/#contact"
                transitionTypes={['nav-back']}
                className="project-btn secondary min-h-[44px] px-5 py-2.5 text-sm no-underline"
              >
                <span>{contactLinkLabel}</span>
                <ArrowRight
                  className="icon-nudge-right h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}

export default ServicesPageClient;
