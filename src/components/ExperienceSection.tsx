'use client';

import {
  Building2,
  Calendar,
  CheckCircle2,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { useLanguage } from '@/contexts/LanguageContext';
import { experienceTranslations } from '@/data/translations/experience';

export function ExperienceSection() {
  const { language } = useLanguage();
  const t = experienceTranslations[language] || experienceTranslations.en;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="below-fold-section border-t border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24"
    >
      <div className="container">
        <Reveal>
          <div className="max-w-3xl">
            <span className="section-eyebrow">{t.eyebrow}</span>
            <h2
              id="experience-heading"
              className="mt-4 font-display text-[clamp(1.75rem,1.25rem+2vw,2.625rem)] leading-[1.15] font-bold text-[var(--text-primary)] [text-wrap:balance]"
            >
              {t.title}
            </h2>
            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-[var(--text-secondary)] [text-wrap:pretty]">
              {t.description}
            </p>
          </div>
        </Reveal>

        {/* Industry Experience: PT Denso Manufacturing Indonesia */}
        <Reveal className="mt-10">
          <article className="editorial-card p-6 sm:p-8">
            <header className="flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                  <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.internship.company}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)] [text-wrap:balance] sm:text-2xl">
                  {t.internship.role}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--accent-primary)]">
                  <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.internship.period}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-primary)] bg-[var(--bg-tertiary)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.internship.location}</span>
                </span>
              </div>
            </header>

            <p className="mt-5 max-w-[78ch] text-sm leading-relaxed text-[var(--text-secondary)] [text-wrap:pretty] sm:text-base">
              {t.internship.summary}
            </p>

            <div className="mt-8">
              <h4 className="font-mono text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase">
                {t.internship.deliverablesTitle}
              </h4>

              <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {t.internship.deliverables.map((item, index) => (
                  <li key={item.id} className="min-w-0">
                    <article className="flex h-full flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 transition-colors hover:border-[var(--border-primary)]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="inline-flex items-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-primary)]">
                          {item.section}
                        </span>
                      </div>

                      <h5 className="mt-3 font-display text-base font-bold leading-snug text-[var(--text-primary)] [text-wrap:balance]">
                        {item.name}
                      </h5>

                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] [text-wrap:pretty]">
                        {item.summary}
                      </p>

                      <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded border border-[var(--border-primary)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>

        {/* Academic Foundation: Universitas Bani Saleh */}
        <Reveal delayMs={80} className="mt-8">
          <article className="editorial-card p-6 sm:p-8">
            <header className="flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  <GraduationCap
                    className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>{t.education.label}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)] [text-wrap:balance] sm:text-2xl">
                  {t.education.institution}
                </h3>
                <p className="mt-1 text-base font-medium text-[var(--text-secondary)]">
                  {t.education.degree}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end">
                <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3.5 py-2">
                  <span className="font-mono text-xs text-[var(--text-secondary)]">
                    {t.education.gpaLabel}:
                  </span>
                  <span className="font-mono text-sm font-bold text-[var(--accent-primary)]">
                    {t.education.gpaValue}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                  <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.education.period}</span>
                </span>
              </div>
            </header>

            <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
              {t.education.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex min-w-0 items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-sm leading-relaxed text-[var(--text-secondary)] [text-wrap:pretty]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

export default ExperienceSection;
