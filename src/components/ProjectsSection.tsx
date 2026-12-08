'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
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

const isValidHttpUrl = (url: string | null | undefined): url is string =>
  typeof url === 'string' && /^https?:\/\//.test(url);

const ProjectsSection = () => {
  const { language } = useLanguage();
  const pt = projectsTranslations[language] || projectsTranslations.en;

  const featuredProjects: Array<ProjectBaseItem & ProjectLocalizedEntry> =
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
      });

  return (
    <section
      id="projects"
      className="below-fold-section border-t border-[var(--border-subtle)] py-16 md:py-24"
    >
      <div className="container">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">{pt.eyebrow}</span>
            <h2 className="section-title mt-4">{pt.title}</h2>
            <p className="section-description">{pt.description}</p>
          </div>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr))]">
          {featuredProjects.map((project, index) => {
            const statusKey =
              project.status as keyof typeof pt.status;
            const localizedStatus =
              pt.status[statusKey] ?? project.status;
            const categoryLabel =
              pt.categories[project.categoryKey] ?? project.categoryKey;

            const hasLive = isValidHttpUrl(project.liveUrl);
            const hasGithub = isValidHttpUrl(project.githubUrl);
            const hasPhotos = isValidHttpUrl(project.photosUrl);
            const hasAnyPublicLink = hasLive || hasGithub || hasPhotos;

            return (
              <Reveal key={project.key} delayMs={index * 50} className="h-full">
                <article className="editorial-card flex h-full flex-col overflow-hidden">
                  {/* 16:9 Media Frame */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-tertiary)]">
                    <Image
                      src={project.image}
                      alt={`${project.title} — ${categoryLabel}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      loading="lazy"
                      unoptimized={project.image.endsWith('.svg')}
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center rounded-md border border-[var(--border-primary)] bg-[var(--bg-primary)]/95 px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)] backdrop-blur-sm">
                      {categoryLabel}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <header className="flex flex-wrap items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-bold leading-snug text-[var(--text-primary)]">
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

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.description}
                    </p>

                    <div className="mt-5">
                      <h4 className="font-mono text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                        {pt.features}
                      </h4>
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
                      aria-label="Technologies"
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
                          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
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
              </Reveal>
            );
          })}
        </div>

        {/* Archive CTA Banner */}
        <Reveal delayMs={80}>
          <div className="editorial-card mt-10 flex flex-col items-start justify-between gap-5 p-6 md:flex-row md:items-center md:p-8">
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent-primary)]"
              >
                <FolderGit2 className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)] md:text-xl">
                  {pt.cta.title}
                </h3>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pt.cta.description}
                </p>
              </div>
            </div>

            <Link
              href="/projects"
              className="project-btn primary min-h-[44px] shrink-0 px-5 py-2.5 text-sm no-underline"
            >
              <span>{pt.cta.button}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>

      {/* Structured Data: Featured Projects */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            featuredProjects.map((project) => {
              const sameAs = [
                ...(isValidHttpUrl(project.githubUrl) ? [project.githubUrl] : []),
                ...(isValidHttpUrl(project.photosUrl) ? [project.photosUrl] : []),
              ];
              return {
                '@context': 'https://schema.org',
                '@type': project.githubUrl ? 'SoftwareSourceCode' : 'CreativeWork',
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
    </section>
  );
};

export default ProjectsSection;
