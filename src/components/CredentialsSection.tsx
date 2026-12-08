'use client';

import { startTransition, useMemo, useState, ViewTransition } from 'react';
import { Award, Code2, Cpu, Languages, Network } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { useLanguage } from '@/contexts/LanguageContext';
import { credentialsTranslations } from '@/data/translations/credentials';
import type { CertificationItem } from '@/data/translations/types';

type CertDomainFilter = 'all' | CertificationItem['domain'];

const DOMAIN_META: Record<
  CertificationItem['domain'],
  { label: string; Icon: typeof Code2 }
> = {
  java: { label: 'Java', Icon: Code2 },
  networking: { label: 'Networking', Icon: Network },
  hardware: { label: 'Hardware', Icon: Cpu },
};

export function CredentialsSection() {
  const { language } = useLanguage();
  const t = credentialsTranslations[language] || credentialsTranslations.en;
  const [domainFilter, setDomainFilter] = useState<CertDomainFilter>('all');

  const visibleCerts = useMemo(() => {
    if (domainFilter === 'all') return t.certifications;
    return t.certifications.filter((cert) => cert.domain === domainFilter);
  }, [domainFilter, t.certifications]);

  const filterButtons: Array<{ key: CertDomainFilter; label: string }> = [
    { key: 'all', label: language === 'id' ? 'Semua' : 'All' },
    { key: 'java', label: 'Java' },
    { key: 'networking', label: 'Networking' },
    { key: 'hardware', label: 'Hardware' },
  ];

  const handleFilterChange = (next: CertDomainFilter) => {
    if (next === domainFilter) return;
    startTransition(() => {
      setDomainFilter(next);
    });
  };

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="below-fold-section border-t border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24"
    >
      <div className="container">
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="section-eyebrow">{t.eyebrow}</span>
              <h2
                id="credentials-heading"
                className="mt-4 font-display text-[clamp(1.75rem,1.25rem+2vw,2.625rem)] leading-[1.15] font-bold text-[var(--text-primary)] [text-wrap:balance]"
              >
                {t.title}
              </h2>
              <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-[var(--text-secondary)] [text-wrap:pretty]">
                {t.description}
              </p>
            </div>

            {/* Domain Filter Pills */}
            <div
              role="tablist"
              aria-label={t.certificationsTitle}
              className="surface-well inline-flex max-w-full flex-nowrap items-center gap-1 self-start overflow-x-auto rounded-lg border-[var(--border-primary)] p-1 lg:self-end"
            >
              {filterButtons.map((btn) => {
                const isSelected = domainFilter === btn.key;
                return (
                  <button
                    key={btn.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleFilterChange(btn.key)}
                    className={`tactile-control min-h-[38px] shrink-0 cursor-pointer rounded-md px-3 py-1.5 font-mono text-xs font-medium whitespace-nowrap ${
                      isSelected
                        ? 'bg-[var(--accent-bg)] text-[var(--accent-primary)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Full-Width 3-Column Certifications Grid with Specular Foil Sheen */}
        <ViewTransition update="vt-panel-swap" default="none">
          <Reveal delayMs={40} variant="subtle" className="mt-10">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase">
              {t.certificationsTitle}
            </h3>

            <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleCerts.map((cert, index) => {
                const { label, Icon } = DOMAIN_META[cert.domain];
                return (
                  <Reveal
                    as="li"
                    key={cert.id}
                    delayMs={index * 75}
                    variant="up"
                    className="min-w-0"
                  >
                    <article className="credential-foil-card editorial-card-interactive group flex h-full flex-col p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-primary)] transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-[var(--accent-primary)]">
                          <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{label}</span>
                        </span>
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          {cert.date}
                        </span>
                      </div>

                      <h4 className="mt-3 font-display text-base font-bold leading-snug text-[var(--text-primary)] [text-wrap:balance]">
                        {cert.title}
                      </h4>

                      <div className="mt-auto flex items-center gap-2 pt-4 text-xs font-medium text-[var(--text-secondary)]">
                        <Award
                          className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                        <span>{cert.issuer}</span>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </ul>
          </Reveal>
        </ViewTransition>

        {/* Horizontal 2-Column Spoken Languages Strip */}
        <Reveal delayMs={110} variant="up" className="mt-8">
          <div className="editorial-card p-6">
            <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] pb-4">
              <Languages
                className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <h3 className="font-mono text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase">
                {t.languagesTitle}
              </h3>
            </div>

            <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {t.languages.map((item) => (
                <li
                  key={item.name}
                  className="surface-well flex flex-col justify-between rounded-xl p-4 transition-[border-color,background-color] duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--border-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--bg-secondary)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {item.name}
                    </h4>
                    <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-primary)]">
                      {item.level}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] [text-wrap:pretty]">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default CredentialsSection;
