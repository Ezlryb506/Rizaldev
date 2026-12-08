'use client';

import React, { useRef, useState } from 'react';
import {
  Bot,
  BookOpen,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Layers,
  Layout,
  SearchCheck,
  Sparkles,
  Target,
  Terminal,
  Wrench,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  techStackSkills,
  techStackTranslations,
  type TechCategoryKey,
} from '@/data/translations/tech-stack';

type StackTabKey = 'stack' | 'workflow';

const CATEGORY_ORDER: readonly TechCategoryKey[] = [
  'frontend',
  'backend',
  'languages',
  'database',
  'ai',
  'engineering',
  'infrastructure',
];

const CATEGORY_META: Record<
  TechCategoryKey,
  { code: string; icon: React.ComponentType<{ className?: string }> }
> = {
  frontend: { code: '01', icon: Layers },
  backend: { code: '02', icon: Terminal },
  languages: { code: '03', icon: FileCode2 },
  database: { code: '04', icon: Database },
  ai: { code: '05', icon: Bot },
  engineering: { code: '06', icon: Wrench },
  infrastructure: { code: '07', icon: Cpu },
};

const WORKFLOW_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Target,
  Layout,
  Code2,
  Wrench,
  SearchCheck,
  BookOpen,
};

const TechStackSection = () => {
  const { language } = useLanguage();
  const t = techStackTranslations[language] || techStackTranslations.en;
  const skillsByCategory = techStackSkills[language] || techStackSkills.en;

  const [activeTab, setActiveTab] = useState<StackTabKey>('stack');
  const stackTabRef = useRef<HTMLButtonElement | null>(null);
  const workflowTabRef = useRef<HTMLButtonElement | null>(null);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    current: StackTabKey
  ) => {
    let nextTab: StackTabKey | null = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      nextTab = current === 'stack' ? 'workflow' : 'stack';
    } else if (event.key === 'Home') {
      nextTab = 'stack';
    } else if (event.key === 'End') {
      nextTab = 'workflow';
    }

    if (!nextTab) return;

    event.preventDefault();
    setActiveTab(nextTab);
    if (nextTab === 'stack') {
      stackTabRef.current?.focus();
    } else {
      workflowTabRef.current?.focus();
    }
  };

  return (
    <section
      id="stack"
      className="below-fold-section border-t border-[var(--border-subtle)] py-16 md:py-24"
    >
      <div className="container">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">{t.eyebrow}</span>
            <h2 className="section-title mt-4">
              {activeTab === 'stack' ? t.techStack.title : t.workflow.title}
            </h2>
            <p className="section-description">
              {activeTab === 'stack'
                ? t.techStack.description
                : t.workflow.description}
            </p>
          </div>
        </Reveal>

        {/* Accessible Segmented Tab Switcher */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label={t.eyebrow}
            className="inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-1"
          >
            <button
              ref={stackTabRef}
              id="tab-stack"
              type="button"
              role="tab"
              aria-selected={activeTab === 'stack'}
              aria-controls="panel-stack"
              tabIndex={activeTab === 'stack' ? 0 : -1}
              onClick={() => setActiveTab('stack')}
              onKeyDown={(e) => handleTabKeyDown(e, 'stack')}
              className={`relative inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md border-b-2 px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === 'stack'
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-bg)] text-[var(--accent-primary)]'
                  : 'border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.techStack.actions.viewTechStack}</span>
            </button>

            <button
              ref={workflowTabRef}
              id="tab-workflow"
              type="button"
              role="tab"
              aria-selected={activeTab === 'workflow'}
              aria-controls="panel-workflow"
              tabIndex={activeTab === 'workflow' ? 0 : -1}
              onClick={() => setActiveTab('workflow')}
              onKeyDown={(e) => handleTabKeyDown(e, 'workflow')}
              className={`relative inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md border-b-2 px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === 'workflow'
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-bg)] text-[var(--accent-primary)]'
                  : 'border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Bot className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.techStack.actions.viewWorkflow}</span>
            </button>
          </div>
        </div>

        {/* Panel 1: Categorized Technical Stack */}
        <div
          id="panel-stack"
          role="tabpanel"
          aria-labelledby="tab-stack"
          hidden={activeTab !== 'stack'}
        >
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CATEGORY_ORDER.map((categoryKey) => {
              const meta = CATEGORY_META[categoryKey];
              const Icon = meta.icon;
              const categoryTitle = t.techStack.categories[categoryKey];
              const items = skillsByCategory[categoryKey];

              return (
                <article
                  key={categoryKey}
                  className={`editorial-card flex h-full flex-col p-6 ${
                    categoryKey === 'ai'
                      ? 'border-[var(--accent-border)]'
                      : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent-primary)]"
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-base font-bold leading-snug text-[var(--text-primary)]">
                        {categoryTitle}
                      </h3>
                    </div>
                    <span className="font-mono text-xs font-medium text-[var(--text-muted)]">
                      {meta.code}
                    </span>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {items.map((skill) => {
                      const isAntigravity = skill === 'Antigravity';
                      return (
                        <li
                          key={skill}
                          className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs leading-snug ${
                            isAntigravity
                              ? 'border-[var(--accent-border)] bg-[var(--accent-bg)] font-medium text-[var(--accent-primary)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'
                          }`}
                        >
                          {skill}
                        </li>
                      );
                    })}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>

        {/* Panel 2: 6-Stage AI-Assisted Engineering Workflow */}
        <div
          id="panel-workflow"
          role="tabpanel"
          aria-labelledby="tab-workflow"
          hidden={activeTab !== 'workflow'}
        >
          <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {t.workflow.list.map((step, index) => {
              const Icon = WORKFLOW_ICONS[step.icon] || Code2;
              const stageNumber = String(index + 1).padStart(2, '0');

              return (
                <li
                  key={step.key}
                  className="editorial-card flex h-full flex-col p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent-primary)]"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-muted)]">
                      STAGE {stageNumber}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-base font-bold leading-snug text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Antigravity AI Automation Highlight Dossier Card */}
        <Reveal delayMs={60}>
          <div className="editorial-card mt-8 border-l-4 border-l-[var(--accent-primary)] p-6 md:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent-primary)]"
                >
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <span className="font-mono text-xs font-medium tracking-wider text-[var(--accent-primary)] uppercase">
                    Antigravity · Agentic Coding Automation
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-[var(--text-primary)] md:text-xl">
                    {t.techStack.highlight.title}
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
                    {t.techStack.highlight.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default TechStackSection;
