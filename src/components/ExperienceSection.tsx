'use client';

import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Layers,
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
      className="below-fold-section section-surface-band border-t border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24"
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
        <Reveal delayMs={45} variant="up" className="mt-10">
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

            {/* Compact Impact & Division Strip (Full 7 case studies moved to Projects Carousel) */}
            <div className="surface-well mt-6 flex flex-col gap-4 rounded-xl p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase">
                  <Layers className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{t.internship.deliverablesTitle}</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {['Section Machinery', 'System Development', 'HR', 'QC & QP', 'Warehouse / QA'].map(
                    (division) => (
                      <span
                        key={division}
                        className="rounded-md border border-[var(--border-primary)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
                      >
                        {division}
                      </span>
                    )
                  )}
                </div>
              </div>

              <a
                href="#projects"
                className="project-btn secondary group min-h-[44px] shrink-0 px-4 py-2 text-xs whitespace-nowrap no-underline sm:text-sm"
              >
                <span>
                  {language === 'id'
                    ? 'Lihat 7 Sistem di Studi Kasus'
                    : 'View 7 Systems in Case Studies'}
                </span>
                <ArrowRight
                  className="icon-nudge-right h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </article>
        </Reveal>

        {/* Academic Foundation: Universitas Bani Saleh */}
        <Reveal delayMs={70} variant="subtle" className="mt-8">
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
                  className="surface-well flex min-w-0 items-start gap-2.5 rounded-xl p-4 text-sm leading-relaxed text-[var(--text-secondary)] [text-wrap:pretty] transition-[translate,border-color,background-color] duration-200 ease-out-quart motion-safe:[@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--border-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--bg-secondary)] motion-reduce:transition-none"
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
