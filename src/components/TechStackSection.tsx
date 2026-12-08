'use client';

import React, { startTransition, useRef, useState, ViewTransition } from 'react';
import {
  Bot,
  BookOpen,
  Code2,
  Cpu,
  Database,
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
  database: { code: '03', icon: Database },
  ai: { code: '04', icon: Bot },
  engineering: { code: '05', icon: Wrench },
  infrastructure: { code: '06', icon: Cpu },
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
  const [activeStage, setActiveStage] = useState<number>(0);
  const stackTabRef = useRef<HTMLButtonElement | null>(null);
  const workflowTabRef = useRef<HTMLButtonElement | null>(null);

  const handleSelectTab = (nextTab: StackTabKey) => {
    if (nextTab === activeTab) return;
    startTransition(() => {
      setActiveTab(nextTab);
    });
  };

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
    // Keyboard tab navigation switches instantaneously (zero latency)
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
      className="below-fold-section section-surface-band border-t border-[var(--border-subtle)] py-16 md:py-24"
    >
      <div className="container">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">{t.eyebrow}</span>
            <ViewTransition update="vt-page-fade" default="none">
              <div>
                <h2 className="section-title mt-4">
                  {activeTab === 'stack' ? t.techStack.title : t.workflow.title}
                </h2>
                <p className="section-description">
                  {activeTab === 'stack'
                    ? t.techStack.description
                    : t.workflow.description}
                </p>
              </div>
            </ViewTransition>
          </div>
        </Reveal>

        {/* Accessible Segmented Tab Switcher */}
        <Reveal delayMs={40} variant="subtle" className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label={t.eyebrow}
            className="surface-well inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-lg border-[var(--border-primary)] p-1"
          >
            <button
              ref={stackTabRef}
              id="tab-stack"
              type="button"
              role="tab"
              aria-selected={activeTab === 'stack'}
              aria-controls="panel-stack"
              tabIndex={activeTab === 'stack' ? 0 : -1}
              onClick={() => handleSelectTab('stack')}
              onKeyDown={(e) => handleTabKeyDown(e, 'stack')}
              className={`tactile-control relative inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap ${
                activeTab === 'stack'
                  ? 'bg-[var(--accent-bg)] text-[var(--accent-primary)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Layers className="relative z-10 h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="relative z-10">{t.techStack.actions.viewTechStack}</span>
              {activeTab === 'stack' && (
                <ViewTransition
                  name="tech-stack-tab-indicator"
                  share="vt-tab-indicator"
                  default="none"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2 bottom-0 left-2 h-[2px] rounded-full bg-[var(--accent-primary)]"
                  />
                </ViewTransition>
              )}
            </button>

            <button
              ref={workflowTabRef}
              id="tab-workflow"
              type="button"
              role="tab"
              aria-selected={activeTab === 'workflow'}
              aria-controls="panel-workflow"
              tabIndex={activeTab === 'workflow' ? 0 : -1}
              onClick={() => handleSelectTab('workflow')}
              onKeyDown={(e) => handleTabKeyDown(e, 'workflow')}
              className={`tactile-control relative inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap ${
                activeTab === 'workflow'
                  ? 'bg-[var(--accent-bg)] text-[var(--accent-primary)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Bot className="relative z-10 h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="relative z-10">{t.techStack.actions.viewWorkflow}</span>
              {activeTab === 'workflow' && (
                <ViewTransition
                  name="tech-stack-tab-indicator"
                  share="vt-tab-indicator"
                  default="none"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2 bottom-0 left-2 h-[2px] rounded-full bg-[var(--accent-primary)]"
                  />
                </ViewTransition>
              )}
            </button>
          </div>
        </Reveal>

        {/* Tab Panels (Native ViewTransition panel swap on click, instant on keyboard) */}
        <ViewTransition update="vt-panel-swap" default="none">
          <Reveal delayMs={70} variant="subtle">
            {/* Panel 1: Categorized Technical Stack */}
            <div
              id="panel-stack"
              role="tabpanel"
              aria-labelledby="tab-stack"
              hidden={activeTab !== 'stack'}
            >
              <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {CATEGORY_ORDER.map((categoryKey, index) => {
                  const meta = CATEGORY_META[categoryKey];
                  const Icon = meta.icon;
                  const categoryTitle = t.techStack.categories[categoryKey];
                  const items = skillsByCategory[categoryKey];

                  return (
                    <Reveal
                      key={categoryKey}
                      delayMs={index * 75}
                      variant="up"
                      className="h-full"
                    >
                      <article
                        className={`editorial-card-interactive group flex h-full flex-col p-6 ${
                          categoryKey === 'ai'
                            ? 'ring-1 ring-[var(--accent-border)]'
                            : ''
                        }`}
                      >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent-primary)] transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-[var(--accent-primary)]"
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
                    </Reveal>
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
              {/* Connected Animated Pipeline Beam Rail (01 -> 06) */}
              <div className="mt-10 hidden sm:block">
                <div className="relative px-4">
                  <div className="workflow-pipeline-track" aria-hidden="true">
                    <div className="workflow-pipeline-beam" />
                  </div>
                  <div className="relative -mt-3.5 flex items-center justify-between">
                    {t.workflow.list.map((step, index) => {
                      const stageNum = String(index + 1).padStart(2, '0');
                      const isActive = activeStage === index;
                      return (
                        <button
                          key={step.key}
                          type="button"
                          onClick={() => setActiveStage(index)}
                          onMouseEnter={() => setActiveStage(index)}
                          className={`tactile-control inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 font-mono text-[11px] font-semibold transition-colors ${
                            isActive
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-foreground)]'
                              : 'border-[var(--border-primary)] bg-[var(--bg-secondary)] text-[var(--text-muted)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <span>{stageNum}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <ol className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {t.workflow.list.map((step, index) => {
                  const Icon = WORKFLOW_ICONS[step.icon] || Code2;
                  const stageNumber = String(index + 1).padStart(2, '0');
                  const isActive = activeStage === index;

                  return (
                    <li
                      key={step.key}
                      onMouseEnter={() => setActiveStage(index)}
                      onClick={() => setActiveStage(index)}
                      className={`editorial-card-interactive group flex h-full cursor-pointer flex-col p-6 ${
                        isActive ? 'ring-1 ring-[var(--accent-border)]' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150 ${
                            isActive
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-foreground)]'
                              : 'border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent-primary)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-[var(--accent-primary)]'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span
                          className={`rounded-md border px-2.5 py-1 font-mono text-xs font-medium ${
                            isActive
                              ? 'border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent-primary)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-tertiary)] text-[var(--text-muted)]'
                          }`}
                        >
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
          </Reveal>
        </ViewTransition>

        {/* Antigravity AI Automation Highlight Dossier Card */}
        <ViewTransition default="none" update="auto">
          <Reveal delayMs={95} variant="subtle">
            <div className="editorial-card-elevated mt-8 ring-1 ring-[var(--accent-border)] p-6 md:p-8">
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
        </ViewTransition>
      </div>
    </section>
  );
};

export default TechStackSection;
