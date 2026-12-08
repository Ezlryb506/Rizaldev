'use client';

import React, { startTransition, useCallback, useMemo, useRef, useState, ViewTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  Github,
  Images,
  Lock,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { useLanguage } from '@/contexts/LanguageContext';
import { projectsTranslations } from '@/data/translations/projects';
import type {
  ProjectBaseItem,
  ProjectLocalizedEntry,
} from '@/data/translations/types';

type CarouselFilterKey = 'all' | 'enterprise' | 'web-ai' | 'iot';

const isValidHttpUrl = (url: string | null | undefined): url is string =>
  typeof url === 'string' && /^https?:\/\//.test(url);

const ProjectsSection = () => {
  const { language } = useLanguage();
  const pt = projectsTranslations[language] || projectsTranslations.en;

  const allProjects = useMemo<Array<ProjectBaseItem & ProjectLocalizedEntry>>(
    () =>
      pt.all
        .filter((project) => project.featured)
        .map((project) => {
          const localized = pt.list[project.key] ?? {
            title: project.key,
            status: 'completed',
            description: '',
            features: [],
          };
          return { ...project, ...localized };
        }),
    [pt.all, pt.list]
  );

  const [activeFilter, setActiveFilter] = useState<CarouselFilterKey>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return allProjects;
    if (activeFilter === 'enterprise') {
      return allProjects.filter((p) => p.categoryKey === 'enterprise');
    }
    if (activeFilter === 'iot') {
      return allProjects.filter((p) => p.categoryKey === 'iot');
    }
    return allProjects.filter(
      (p) =>
        p.categoryKey === 'computer-vision' ||
        p.categoryKey === 'business-web' ||
        p.categoryKey === 'web-app'
    );
  }, [activeFilter, allProjects]);

  const counts = useMemo(
    () => ({
      all: allProjects.length,
      enterprise: allProjects.filter((p) => p.categoryKey === 'enterprise').length,
      webAi: allProjects.filter(
        (p) =>
          p.categoryKey === 'computer-vision' ||
          p.categoryKey === 'business-web' ||
          p.categoryKey === 'web-app'
      ).length,
      iot: allProjects.filter((p) => p.categoryKey === 'iot').length,
    }),
    [allProjects]
  );

  const filterTabs: Array<{ key: CarouselFilterKey; label: string; count: number }> = [
    { key: 'all', label: language === 'id' ? 'Semua' : 'All', count: counts.all },
    {
      key: 'enterprise',
      label: language === 'id' ? 'Enterprise PT Denso' : 'PT Denso Enterprise',
      count: counts.enterprise,
    },
    { key: 'web-ai', label: language === 'id' ? 'Web & AI' : 'Web & AI', count: counts.webAi },
    { key: 'iot', label: 'IoT', count: counts.iot },
  ];

  const safeIndex = Math.min(activeIndex, Math.max(0, visibleProjects.length - 1));

  const handleSelectFilter = (next: CarouselFilterKey) => {
    if (next === activeFilter) return;
    startTransition(() => {
      setActiveFilter(next);
      setActiveIndex(0);
    });
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  };

  const handleTrackScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track || visibleProjects.length === 0) return;

    const firstCard = track.firstElementChild as HTMLElement | null;
    const cardStep = firstCard ? firstCard.offsetWidth + 20 : 440;
    const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);

    if (track.scrollLeft >= maxScroll - 8) {
      setActiveIndex(visibleProjects.length - 1);
      return;
    }

    const idx = Math.round(track.scrollLeft / cardStep);
    setActiveIndex(Math.max(0, Math.min(idx, visibleProjects.length - 1)));
  }, [visibleProjects.length]);

  const scrollByDirection = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const cardStep = firstCard ? firstCard.offsetWidth + 20 : 440;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({
      left: direction * cardStep,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const handleCarouselKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollByDirection(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollByDirection(-1);
    }
  };

  const progressRatio =
    visibleProjects.length > 0 ? (safeIndex + 1) / visibleProjects.length : 1;

  return (
    <section
      id="projects"
      className="below-fold-section section-surface-dots border-t border-[var(--border-subtle)] py-16 md:py-24"
    >
      <div className="container">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">{pt.eyebrow}</span>
            <h2 className="section-title mt-4">{pt.title}</h2>
            <p className="section-description">{pt.description}</p>
          </div>
        </Reveal>

        {/* Filter Pills + Horizontal Carousel Controls */}
        <Reveal delayMs={70} variant="subtle">
          <div className="mt-10 mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label={language === 'id' ? 'Filter kategori studi kasus' : 'Filter case studies'}
              className="surface-well inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-lg border-[var(--border-primary)] p-1"
            >
              {filterTabs.map((tab) => {
                const isSelected = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectFilter(tab.key)}
                    className={`tactile-control relative inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap sm:text-sm ${
                      isSelected
                        ? 'bg-[var(--accent-bg)] text-[var(--accent-primary)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[11px] tabular-nums ${
                        isSelected
                          ? 'bg-[var(--accent-primary)] text-[var(--accent-foreground)]'
                          : 'bg-[var(--bg-tertiary)] text-[var(--text-muted)]'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <span
                aria-live="polite"
                className="font-mono text-xs font-medium text-[var(--text-muted)] tabular-nums"
              >
                {String(safeIndex + 1).padStart(2, '0')} /{' '}
                {String(visibleProjects.length).padStart(2, '0')}
              </span>

              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollByDirection(-1)}
                  disabled={safeIndex <= 0}
                  aria-label={language === 'id' ? 'Proyek sebelumnya' : 'Previous project'}
                  className="tactile-control inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-40 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--accent-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--accent-primary)]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByDirection(1)}
                  disabled={safeIndex >= visibleProjects.length - 1}
                  aria-label={language === 'id' ? 'Proyek selanjutnya' : 'Next project'}
                  className="tactile-control inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-40 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--accent-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--accent-primary)]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Scroll-Snap Carousel */}
        <Reveal delayMs={130} variant="up">
          <ViewTransition update="vt-panel-swap" default="none">
            <div
              ref={trackRef}
              onScroll={handleTrackScroll}
              onKeyDown={handleCarouselKeyDown}
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label={pt.title}
              className="carousel-track mt-2 focus-visible:rounded-xl"
            >
            {visibleProjects.map((project) => {
              const statusKey = project.status as keyof typeof pt.status;
              const localizedStatus = pt.status[statusKey] ?? project.status;
              const categoryLabel =
                pt.categories[project.categoryKey] ?? project.categoryKey;

              const hasLive = isValidHttpUrl(project.liveUrl);
              const hasGithub = isValidHttpUrl(project.githubUrl);
              const hasPhotos = isValidHttpUrl(project.photosUrl);
              const hasAnyPublicLink = hasLive || hasGithub || hasPhotos;

              return (
                <article
                  key={project.key}
                  className="carousel-slide editorial-card-interactive group flex w-[88%] flex-col overflow-hidden sm:w-[74%] md:w-[440px] lg:w-[420px]"
                >
                  {/* 16:9 Media Frame */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-tertiary)]">
                    <Image
                      src={project.image}
                      alt={`${project.title} — ${categoryLabel}`}
                      fill
                      sizes="(max-width: 768px) 88vw, 440px"
                      loading="lazy"
                      unoptimized={project.image.endsWith('.svg')}
                      className="media-zoom object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.04] dark:ring-white/[0.06]"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-md border border-[var(--border-primary)] bg-[var(--bg-primary)]/95 px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)] backdrop-blur-sm">
                      {project.categoryKey === 'enterprise' && (
                        <Building2
                          className="h-3 w-3 shrink-0 text-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                      )}
                      <span>{project.organization ?? categoryLabel}</span>
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <header className="flex flex-wrap items-start justify-between gap-2.5">
                      <h3 className="font-display text-lg font-bold leading-snug text-[var(--text-primary)]">
                        {project.title}
                      </h3>
                      <span className="status-pill shrink-0">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
                        />
                        {localizedStatus}
                      </span>
                    </header>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.description}
                    </p>

                    <div className="mt-4">
                      <h4 className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                        {pt.features}
                      </h4>
                      <ul className="mt-2 space-y-1.5">
                        {project.features.slice(0, 3).map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Pills */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4">
                      {hasLive && (
                        <a
                          href={project.liveUrl!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-btn primary group min-h-[40px] px-3.5 py-2 text-xs no-underline"
                        >
                          <span>{pt.actions.viewLive}</span>
                          <ExternalLink
                            className="icon-nudge-up-right h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                      {hasGithub && (
                        <a
                          href={project.githubUrl!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-btn secondary min-h-[40px] px-3.5 py-2 text-xs no-underline"
                        >
                          <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{pt.actions.code}</span>
                        </a>
                      )}
                      {hasPhotos && (
                        <a
                          href={project.photosUrl!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-btn secondary min-h-[40px] px-3.5 py-2 text-xs no-underline"
                        >
                          <Images className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{pt.actions.viewPhotos}</span>
                        </a>
                      )}
                      {!hasAnyPublicLink && (
                        <span className="inline-flex min-h-[36px] items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-recessed)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                          <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{pt.tooltips.notDeployed}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
            </div>
          </ViewTransition>
        </Reveal>

        {/* Scroll Progress Rail */}
        <div className="mt-4 flex items-center gap-4">
          <div
            aria-hidden="true"
            className="h-1 flex-1 overflow-hidden rounded-full bg-[var(--border-subtle)]"
          >
            <div
              className="h-full origin-left rounded-full bg-[var(--accent-primary)] transition-transform duration-300 ease-out-quart"
              style={{ transform: `scaleX(${progressRatio})` }}
            />
          </div>
          <span className="hidden font-mono text-[11px] text-[var(--text-muted)] sm:inline">
            {language === 'id'
              ? 'Geser horizontal atau gunakan tombol panah'
              : 'Scroll horizontally or use arrow buttons'}
          </span>
        </div>

        {/* Archive CTA Banner */}
        <Reveal delayMs={110} variant="up">
          <div className="editorial-card mt-10 flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent-primary)]"
              >
                <FolderGit2 className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {pt.cta.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {pt.cta.description}
                </p>
              </div>
            </div>

            <Link
              href="/projects"
              transitionTypes={['nav-forward']}
              className="project-btn primary group min-h-[44px] shrink-0 px-5 py-2.5 text-sm no-underline"
            >
              <span>{pt.cta.button}</span>
              <ArrowRight
                className="icon-nudge-right h-4 w-4 shrink-0"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ProjectsSection;
