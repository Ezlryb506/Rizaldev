'use client';

import React, { startTransition, useDeferredValue, ViewTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ExternalLink,
  FolderGit2,
  Github,
  Images,
  Lock,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { projectsTranslations } from '@/data/translations/projects';
import type {
  ProjectBaseItem,
  ProjectCategoryKey,
  ProjectLocalizedEntry,
} from '@/data/translations/types';

type CategoryFilter = 'all' | ProjectCategoryKey;

const CATEGORY_ORDER: readonly ProjectCategoryKey[] = [
  'enterprise',
  'computer-vision',
  'business-web',
  'web-app',
  'iot',
];

const isValidHttpUrl = (url: string | null | undefined): url is string =>
  typeof url === 'string' && /^https?:\/\//.test(url);

export default function ProjectsPage() {
  const { language } = useLanguage();
  const pt = projectsTranslations[language] || projectsTranslations.en;

  const projects: Array<ProjectBaseItem & ProjectLocalizedEntry> = React.useMemo(() => {
    return pt.all.map((project) => {
      const localized = pt.list[project.key] ?? {
        title: project.key,
        status: 'completed',
        description: '',
        features: [],
      };
      return { ...project, ...localized };
    });
  }, [pt.all, pt.list]);

  const availableCategories = React.useMemo(() => {
    const present = new Set(projects.map((p) => p.categoryKey));
    return CATEGORY_ORDER.filter((key) => present.has(key));
  }, [projects]);

  const technologies = React.useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.technologies.forEach((tech) => set.add(tech)));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [projects]);

  const [search, setSearch] = React.useState('');
  const deferredSearch = useDeferredValue(search);
  const [categoryKey, setCategoryKey] = React.useState<CategoryFilter>('all');
  const [selectedTechs, setSelectedTechs] = React.useState<string[]>([]);
  const [categoryOpen, setCategoryOpen] = React.useState(false);
  const [techOpen, setTechOpen] = React.useState(false);

  const categoryRef = React.useRef<HTMLDivElement | null>(null);
  const techRef = React.useRef<HTMLDivElement | null>(null);
  const categoryBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const techBtnRef = React.useRef<HTMLButtonElement | null>(null);

  const searchInputId = React.useId();
  const categoryPanelId = React.useId();
  const techPanelId = React.useId();
  const techGroupId = React.useId();

  // Close dropdowns on outside click and Escape (returning focus to trigger)
  React.useEffect(() => {
    if (!categoryOpen && !techOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (categoryOpen && categoryRef.current && !categoryRef.current.contains(target)) {
        setCategoryOpen(false);
      }
      if (techOpen && techRef.current && !techRef.current.contains(target)) {
        setTechOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (categoryOpen) {
        setCategoryOpen(false);
        categoryBtnRef.current?.focus();
      }
      if (techOpen) {
        setTechOpen(false);
        techBtnRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [categoryOpen, techOpen]);

  const handleSelectCategory = (nextCategory: CategoryFilter) => {
    setCategoryOpen(false);
    categoryBtnRef.current?.focus();
    if (nextCategory === categoryKey) return;
    startTransition(() => {
      setCategoryKey(nextCategory);
    });
  };

  const toggleTech = (tech: string, withTransition = false) => {
    const update = () => {
      setSelectedTechs((prev) =>
        prev.includes(tech) ? prev.filter((item) => item !== tech) : [...prev, tech]
      );
    };
    if (withTransition) {
      startTransition(update);
    } else {
      update();
    }
  };

  const clearFilters = () => {
    setCategoryOpen(false);
    setTechOpen(false);
    setSearch('');
    startTransition(() => {
      setCategoryKey('all');
      setSelectedTechs([]);
    });
  };

  const hasActiveFilters =
    search.trim().length > 0 || categoryKey !== 'all' || selectedTechs.length > 0;

  const filtered = React.useMemo(() => {
    const term = deferredSearch.trim().toLowerCase();
    return projects.filter((project) => {
      if (categoryKey !== 'all' && project.categoryKey !== categoryKey) {
        return false;
      }
      if (
        selectedTechs.length > 0 &&
        !selectedTechs.every((tech) => project.technologies.includes(tech))
      ) {
        return false;
      }
      if (!term) return true;

      const haystack = [
        project.key,
        project.categoryKey,
        pt.categories[project.categoryKey],
        project.title,
        project.description,
        ...project.technologies,
        ...project.features,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(term);
    });
  }, [projects, categoryKey, selectedTechs, deferredSearch, pt.categories]);

  const pageHeading =
    language === 'id' ? 'Arsip Proyek' : 'Project Archive';

  const resultSummary =
    language === 'id'
      ? `Menampilkan ${filtered.length} dari ${projects.length} proyek`
      : `Showing ${filtered.length} of ${projects.length} projects`;

  const selectedLabel =
    language === 'id'
      ? `${selectedTechs.length} dipilih`
      : `${selectedTechs.length} selected`;

  return (
    <div className="portfolio-container surface-hero-backdrop py-10 sm:py-14 lg:py-16">
      <div className="container">
        {/* Page Header */}
        <header className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="section-eyebrow">{pt.eyebrow}</span>
            <Link
              href="/"
              transitionTypes={['nav-back']}
              className="tactile-link group inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)] no-underline hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <ArrowLeft
                className="icon-nudge-left h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>{pt.back.button}</span>
            </Link>
          </div>

          <h1 className="mt-4 font-display text-[clamp(2rem,1.4rem+2.4vw,3.125rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
            {pageHeading}
          </h1>
          <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-[var(--text-secondary)]">
            {pt.description}
          </p>
        </header>

        {/* Filter Bar */}
        <section
          aria-label={pt.filters.title}
          className="editorial-card mt-8 p-5 sm:p-6"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase">
              <SlidersHorizontal
                className="h-4 w-4 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span>{pt.filters.title}</span>
            </div>
            <p
              aria-live="polite"
              className="font-mono text-xs text-[var(--text-muted)]"
            >
              {resultSummary}
            </p>
          </div>

          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-[1.4fr_1fr_1fr_auto]">
            {/* Search Field */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor={searchInputId}
                className="font-mono text-xs font-medium text-[var(--text-secondary)]"
              >
                {pt.filters.title}
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
                <input
                  id={searchInputId}
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={pt.filters.searchPlaceholder}
                  className="tactile-input min-h-[44px] w-full rounded-md border border-[var(--border-primary)] bg-[var(--bg-primary)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:border-[var(--accent-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--text-muted)]"
                />
              </div>
            </div>

            {/* Category Dropdown (Stable ProjectCategoryKey) */}
            <div className="relative flex flex-col gap-2" ref={categoryRef}>
              <span
                id="category-filter-label"
                className="font-mono text-xs font-medium text-[var(--text-secondary)]"
              >
                {pt.filters.categoryLabel}
              </span>
              <button
                ref={categoryBtnRef}
                type="button"
                aria-labelledby="category-filter-label category-filter-value"
                aria-expanded={categoryOpen}
                aria-controls={categoryPanelId}
                onClick={() => {
                  setTechOpen(false);
                  setCategoryOpen((prev) => !prev);
                }}
                className="tactile-control flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-[var(--border-primary)] bg-[var(--bg-primary)] px-3.5 py-2 text-left text-sm text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <span id="category-filter-value" className="truncate">
                  {categoryKey === 'all'
                    ? pt.filters.allCategories
                    : pt.categories[categoryKey]}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ease-out-quart motion-reduce:transition-none ${
                    categoryOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {categoryOpen && (
                <div
                  id={categoryPanelId}
                  className="discrete-panel absolute top-full left-0 z-30 mt-2 w-full min-w-[220px] rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-2 shadow-lg"
                >
                  <div className="flex flex-col gap-1">
                    <button
                      type="button"
                      aria-pressed={categoryKey === 'all'}
                      onClick={() => handleSelectCategory('all')}
                      className={`tactile-press flex min-h-[40px] w-full cursor-pointer items-center justify-between rounded-md px-3 py-2 text-left text-sm ${
                        categoryKey === 'all'
                          ? 'bg-[var(--accent-bg)] font-semibold text-[var(--accent-primary)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{pt.filters.allCategories}</span>
                      {categoryKey === 'all' && (
                        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                    </button>

                    {availableCategories.map((key) => {
                      const active = categoryKey === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleSelectCategory(key)}
                          className={`tactile-press flex min-h-[40px] w-full cursor-pointer items-center justify-between rounded-md px-3 py-2 text-left text-sm ${
                            active
                              ? 'bg-[var(--accent-bg)] font-semibold text-[var(--accent-primary)]'
                              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <span>{pt.categories[key]}</span>
                          {active && (
                            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Technology Multi-Select Dropdown */}
            <div className="relative flex flex-col gap-2" ref={techRef}>
              <span
                id="tech-filter-label"
                className="font-mono text-xs font-medium text-[var(--text-secondary)]"
              >
                {pt.filters.technologyLabel}
              </span>
              <button
                ref={techBtnRef}
                type="button"
                aria-labelledby="tech-filter-label tech-filter-value"
                aria-expanded={techOpen}
                aria-controls={techPanelId}
                onClick={() => {
                  setCategoryOpen(false);
                  setTechOpen((prev) => !prev);
                }}
                className="tactile-control flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-[var(--border-primary)] bg-[var(--bg-primary)] px-3.5 py-2 text-left text-sm text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <span id="tech-filter-value" className="truncate">
                  {selectedTechs.length === 0
                    ? pt.filters.technologyLabel
                    : selectedLabel}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ease-out-quart motion-reduce:transition-none ${
                    techOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {techOpen && (
                <div
                  id={techPanelId}
                  className="discrete-panel absolute top-full left-0 z-30 mt-2 max-h-72 w-full min-w-[240px] overflow-y-auto rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-2.5 shadow-lg"
                >
                  <div className="mb-2 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2 px-1">
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {technologies.length}
                    </span>
                    {selectedTechs.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedTechs([])}
                        className="font-mono text-xs font-medium text-[var(--accent-primary)] hover:underline"
                      >
                        {pt.filters.clear}
                      </button>
                    )}
                  </div>

                  <fieldset className="flex flex-col gap-1 border-0 p-0">
                    <legend className="visually-hidden">
                      {pt.filters.technologyLabel}
                    </legend>
                    {technologies.map((tech, index) => {
                      const checkboxId = `${techGroupId}-${index}`;
                      const checked = selectedTechs.includes(tech);
                      return (
                        <div
                          key={tech}
                          className={`flex min-h-[38px] items-center gap-2.5 rounded-md px-2.5 py-1.5 transition-colors ${
                            checked
                              ? 'bg-[var(--accent-bg)] text-[var(--text-primary)]'
                              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
                          }`}
                        >
                          <input
                            id={checkboxId}
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleTech(tech)}
                            className="h-4 w-4 shrink-0 rounded border-[var(--border-primary)] accent-[var(--accent-primary)]"
                          />
                          <label
                            htmlFor={checkboxId}
                            className="flex-1 cursor-pointer text-sm select-none"
                          >
                            {tech}
                          </label>
                        </div>
                      );
                    })}
                  </fieldset>
                </div>
              )}
            </div>

            {/* Clear Button */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={clearFilters}
                disabled={!hasActiveFilters}
                className="project-btn secondary min-h-[44px] w-full px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-45 md:w-auto"
              >
                <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{pt.filters.clear}</span>
              </button>
            </div>
          </div>

          {/* Active Filter Chips */}
          {(categoryKey !== 'all' || selectedTechs.length > 0) && (
            <ViewTransition enter="vt-panel-swap" exit="vt-panel-swap" default="none">
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4">
                {categoryKey !== 'all' && (
                  <button
                    type="button"
                    onClick={() => startTransition(() => setCategoryKey('all'))}
                    className="tactile-control inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent-primary)] hover:border-[var(--accent-primary)]"
                  >
                    <span>
                      {pt.filters.categoryLabel}: {pt.categories[categoryKey]}
                    </span>
                    <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                )}

                {selectedTechs.map((tech) => (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => toggleTech(tech, !techOpen)}
                    className="tactile-control inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-primary)] bg-[var(--bg-tertiary)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                  >
                    <span>{tech}</span>
                    <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </ViewTransition>
          )}
        </section>

        {/* Project Grid or Empty State */}
        {filtered.length === 0 ? (
          <ViewTransition enter="vt-panel-swap" exit="vt-panel-swap" default="none">
            <div className="editorial-card mt-8 flex flex-col items-center justify-center p-12 text-center">
              <span
                aria-hidden="true"
                className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[var(--border-primary)] bg-[var(--bg-tertiary)] text-[var(--text-muted)]"
              >
                <FolderGit2 className="h-6 w-6" />
              </span>
              <p className="mt-4 max-w-md text-base text-[var(--text-secondary)]">
                {pt.filters.empty}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="project-btn primary mt-5 min-h-[44px] cursor-pointer px-5 py-2 text-sm"
              >
                {pt.filters.clear}
              </button>
            </div>
          </ViewTransition>
        ) : (
          <div className="mt-8 grid items-stretch gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr))]">
            {filtered.map((project) => {
              const statusKey = project.status as keyof typeof pt.status;
              const localizedStatus = pt.status[statusKey] ?? project.status;
              const categoryLabel =
                pt.categories[project.categoryKey] ?? project.categoryKey;

              const hasLive = isValidHttpUrl(project.liveUrl);
              const hasGithub = isValidHttpUrl(project.githubUrl);
              const hasPhotos = isValidHttpUrl(project.photosUrl);
              const hasAnyPublicLink = hasLive || hasGithub || hasPhotos;

              return (
                <ViewTransition
                  key={project.key}
                  enter="vt-list-item"
                  exit="vt-list-item"
                  update="vt-list-item"
                  default="none"
                >
                  <article className="editorial-card-interactive group flex h-full flex-col overflow-hidden">
                    {/* 16:9 Media Frame */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-tertiary)]">
                      <Image
                        src={project.image}
                        alt={`${project.title} — ${categoryLabel}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        loading="lazy"
                        unoptimized={project.image.endsWith('.svg')}
                        className="media-zoom object-cover"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.04] dark:ring-white/[0.06]"
                      />
                      <span className="absolute top-3 left-3 inline-flex items-center rounded-md border border-[var(--border-primary)] bg-[var(--bg-primary)]/95 px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)] backdrop-blur-sm">
                        {categoryLabel}
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col p-6">
                      <header className="flex flex-wrap items-start justify-between gap-3">
                        <h2 className="font-display text-xl font-bold leading-snug text-[var(--text-primary)]">
                          {project.title}
                        </h2>
                        <span className="status-pill shrink-0">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
                          />
                          {localizedStatus}
                        </span>
                      </header>

                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.description}
                      </p>

                      <div className="mt-5">
                        <h3 className="font-mono text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                          {pt.features}
                        </h3>
                        <ul className="mt-2.5 space-y-2">
                          {project.features.map((feature, featureIndex) => (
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
                      </div>

                      <ul
                        aria-label={pt.filters.technologyLabel}
                        className="mt-5 mb-6 flex flex-wrap gap-1.5"
                      >
                        {project.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      {/* Footer Actions */}
                      <footer className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-5">
                        {hasLive && (
                          <a
                            href={project.liveUrl!}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${pt.actions.viewLive}: ${project.title}`}
                            className="project-btn primary min-h-[44px] px-4 py-2 text-sm no-underline"
                          >
                            <ExternalLink
                              className="icon-nudge-up-right h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{pt.actions.viewLive}</span>
                          </a>
                        )}

                        {hasGithub && (
                          <a
                            href={project.githubUrl!}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${pt.actions.code}: ${project.title}`}
                            className="project-btn secondary min-h-[44px] px-4 py-2 text-sm no-underline"
                          >
                            <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{pt.actions.code}</span>
                          </a>
                        )}

                        {hasPhotos && (
                          <a
                            href={project.photosUrl!}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${pt.actions.viewPhotos}: ${project.title}`}
                            className="project-btn secondary min-h-[44px] px-4 py-2 text-sm no-underline"
                          >
                            <Images className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{pt.actions.viewPhotos}</span>
                          </a>
                        )}

                        {!hasAnyPublicLink && (
                          <span className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-3.5 py-2 font-mono text-xs text-[var(--text-muted)]">
                            <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{pt.tooltips.privateOrOffline}</span>
                          </span>
                        )}

                        {hasAnyPublicLink && !hasLive && (
                          <span className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-3 py-2 font-mono text-xs text-[var(--text-muted)]">
                            <span>{pt.tooltips.notDeployed}</span>
                          </span>
                        )}
                      </footer>
                    </div>
                  </article>
                </ViewTransition>
              );
            })}
          </div>
        )}

        {/* Back to Home Banner */}
        <ViewTransition default="none" update="auto">
          <div className="editorial-card mt-12 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                {pt.back.title}
              </h2>
            </div>
            <Link
              href="/"
              transitionTypes={['nav-back']}
              className="project-btn primary min-h-[44px] shrink-0 px-5 py-2.5 text-sm no-underline"
            >
              <ArrowLeft
                className="icon-nudge-left h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{pt.back.button}</span>
            </Link>
          </div>
        </ViewTransition>
      </div>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            filtered.map((project) => {
              const sameAs = [
                ...(isValidHttpUrl(project.githubUrl) ? [project.githubUrl] : []),
                ...(isValidHttpUrl(project.photosUrl) ? [project.photosUrl] : []),
              ];
              return {
                '@context': 'https://schema.org',
                '@type': isValidHttpUrl(project.githubUrl)
                  ? 'SoftwareSourceCode'
                  : 'CreativeWork',
                name: project.title,
                description: project.description,
                url: isValidHttpUrl(project.liveUrl)
                  ? project.liveUrl
                  : isValidHttpUrl(project.githubUrl)
                    ? project.githubUrl
                    : undefined,
                image: project.image,
                sameAs: sameAs.length > 0 ? sameAs : undefined,
                keywords: project.technologies.join(', '),
                inLanguage: language || 'en',
                genre: pt.categories[project.categoryKey],
                author: { '@type': 'Person', name: 'Arizal Winangun' },
                codeRepository: isValidHttpUrl(project.githubUrl)
                  ? project.githubUrl
                  : undefined,
                programmingLanguage: project.technologies.join(', '),
              };
            })
          ),
        }}
      />
    </div>
  );
}
