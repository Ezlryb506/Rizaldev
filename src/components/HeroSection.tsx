'use client';

import { CheckCircle2, MapPin, Terminal } from 'lucide-react';
import HeroActions from '@/components/HeroActions';
import { useLanguage } from '@/contexts/LanguageContext';
import { HERO_INITIALS, getHeroTranslation } from '@/data/hero';

export function HeroSection() {
  const { language } = useLanguage();
  const hero = getHeroTranslation(language);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative py-10 sm:py-14 lg:py-20"
    >
      <div className="container">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          {/* Left Column: Editorial Identity, Positioning & Grounded Metrics */}
          <div className="flex min-w-0 flex-col items-start">
            <div className="status-pill mb-5">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-primary)]"
              />
              <span>{hero.availabilityBadge}</span>
            </div>

            <p className="font-mono text-xs font-medium tracking-wider text-[var(--text-muted)] uppercase sm:text-sm">
              {hero.greeting}
            </p>

            <h1
              id="hero-heading"
              className="mt-2 font-display text-[clamp(2.125rem,1.4rem+2.8vw,3.5rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[var(--text-primary)] [text-wrap:balance]"
            >
              {hero.name}
              <span className="mt-2.5 block text-[clamp(1.25rem,1rem+1.1vw,1.75rem)] leading-[1.25] font-bold tracking-[-0.02em] text-[var(--text-secondary)]">
                {hero.role}
              </span>
            </h1>

            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)] [text-wrap:pretty] sm:text-lg">
              {hero.specialization}{' '}
              <span className="font-semibold text-[var(--accent-primary)]">
                {hero.aiWorkflows}
              </span>
              .
            </p>

            <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-[var(--text-secondary)] [text-wrap:pretty] sm:text-base">
              {hero.description}
            </p>

            <ul className="mt-8 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
              {hero.highlights.map((item) => (
                <li
                  key={item.label}
                  className="min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3.5 transition-colors hover:border-[var(--border-primary)]"
                >
                  <div className="font-mono text-lg font-bold tracking-tight text-[var(--accent-primary)] sm:text-xl">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug font-medium text-[var(--text-secondary)]">
                    {item.label}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 w-full">
              <HeroActions />
            </div>
          </div>

          {/* Right Column: Engineering Dossier Card */}
          <div className="min-w-0">
            <div className="overflow-hidden rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)]">
              <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-tertiary)]/70 px-5 py-4">
                <div className="flex min-w-0 items-center gap-2">
                  <Terminal
                    className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase">
                    {hero.dossier.label}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-bg)] font-mono text-xs font-bold text-[var(--accent-primary)]"
                >
                  {HERO_INITIALS}
                </span>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                <div className="flex items-center gap-2.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3.5 py-2.5">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-primary)]"
                  />
                  <span className="font-mono text-xs font-medium text-[var(--accent-primary)]">
                    {hero.dossier.status}
                  </span>
                </div>

                <dl className="space-y-5">
                  <div>
                    <dt className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      {hero.dossier.domainsLabel}
                    </dt>
                    <dd className="mt-2.5">
                      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                        {hero.dossier.domains.map((domain) => (
                          <li
                            key={domain}
                            className="flex min-w-0 items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs font-medium text-[var(--text-primary)]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]"
                              aria-hidden="true"
                            />
                            <span className="leading-snug">{domain}</span>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>

                  <div className="border-t border-[var(--border-subtle)] pt-4">
                    <dt className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      {hero.dossier.stackLabel}
                    </dt>
                    <dd className="mt-2.5">
                      <ul className="flex flex-wrap gap-1.5">
                        {hero.dossier.stack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-[var(--border-primary)] bg-[var(--bg-tertiary)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>

                  <div className="border-t border-[var(--border-subtle)] pt-4">
                    <dt className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      {hero.dossier.locationLabel}
                    </dt>
                    <dd className="mt-2 flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
                      <MapPin
                        className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      <span>{hero.dossier.locationValue}</span>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
