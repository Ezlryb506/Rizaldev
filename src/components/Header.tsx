'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Moon, Sun, Languages, Menu, X } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAccentColor } from '@/contexts/AccentColorContext';
import { coreTranslations } from '@/data/translations/core';
import type { NavTranslations } from '@/data/translations/types';

interface NavItemConfig {
  key: keyof NavTranslations;
  sectionId: string;
  href: string;
}

const NAV_ITEMS: readonly NavItemConfig[] = [
  { key: 'about', sectionId: 'hero', href: '/#hero' },
  { key: 'experience', sectionId: 'experience', href: '/#experience' },
  { key: 'projects', sectionId: 'projects', href: '/#projects' },
  { key: 'stack', sectionId: 'stack', href: '/#stack' },
  { key: 'credentials', sectionId: 'credentials', href: '/#credentials' },
  { key: 'services', sectionId: 'services', href: '/#services' },
  { key: 'contact', sectionId: 'contact', href: '/#contact' },
];

const Header = () => {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const { accentColor, toggleAccentColor } = useAccentColor();
  const pathname = usePathname();
  const t = coreTranslations[language] || coreTranslations.en;

  const [mounted, setMounted] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string | null>(
    pathname === '/' ? 'hero' : null
  );

  const headerRef = React.useRef<HTMLElement | null>(null);
  const mobileToggleRef = React.useRef<HTMLButtonElement | null>(null);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Close mobile drawer when route changes
  React.useEffect(() => {
    setMobileOpen(false);
    if (pathname !== '/') {
      setActiveSection(null);
    } else {
      setActiveSection('hero');
    }
  }, [pathname]);

  // Escape key & outside-click dismissal for mobile drawer
  React.useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        mobileToggleRef.current?.focus();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (target && headerRef.current && !headerRef.current.contains(target)) {
        setMobileOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [mobileOpen]);

  // IntersectionObserver scrollspy on `/`
  React.useEffect(() => {
    if (typeof window === 'undefined' || pathname !== '/') return;

    const sectionIds = NAV_ITEMS.map((item) => item.sectionId);
    const headerOffset = 80;
    const observedElements = new Map<string, HTMLElement>();
    const ratios = new Map<string, number>();

    const updateActive = () => {
      if (observedElements.size === 0) return;

      let nextSection: string | null = null;
      let bestRatio = 0;

      for (const id of sectionIds) {
        const ratio = ratios.get(id);
        if (ratio !== undefined && ratio > bestRatio) {
          bestRatio = ratio;
          nextSection = id;
        }
      }

      if (!nextSection) {
        for (const [id, element] of observedElements) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= headerOffset + 24 && rect.bottom >= headerOffset) {
            nextSection = id;
            break;
          }
        }
      }

      if (!nextSection) {
        let closestTop = Number.POSITIVE_INFINITY;
        for (const [id, element] of observedElements) {
          const rect = element.getBoundingClientRect();
          if (rect.top > headerOffset && rect.top < closestTop) {
            closestTop = rect.top;
            nextSection = id;
          }
        }
      }

      if (nextSection) {
        setActiveSection((prev) => (prev === nextSection ? prev : nextSection));
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).id;
          if (!id) continue;
          if (entry.isIntersecting) {
            ratios.set(id, entry.intersectionRatio);
          } else {
            ratios.delete(id);
          }
        }
        updateActive();
      },
      {
        root: null,
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
        rootMargin: `-${headerOffset}px 0px -45% 0px`,
      }
    );

    const observeSections = () => {
      for (const id of sectionIds) {
        if (observedElements.has(id)) continue;
        const element = document.getElementById(id);
        if (element) {
          observedElements.set(id, element);
          observer.observe(element);
        }
      }
      updateActive();
    };

    observeSections();

    const mutationObserver = new MutationObserver(() => {
      observeSections();
      if (sectionIds.every((id) => observedElements.has(id))) {
        mutationObserver.disconnect();
      }
    });

    if (document.body) {
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
      ratios.clear();
      observedElements.clear();
    };
  }, [pathname]);

  const isDark = mounted ? (resolvedTheme || theme) === 'dark' : false;

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    if (pathname === '/') {
      setActiveSection(sectionId);
    }
  };

  const accentLabel = accentColor === 'emerald' ? 'Emerald' : 'Cobalt';
  const nextAccentLabel = accentColor === 'emerald' ? 'Cobalt' : 'Emerald';

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/95 backdrop-blur-md"
    >
      <div className="container">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Brand Identity */}
          <Link
            href="/#hero"
            onClick={() => handleNavClick('hero')}
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-md px-1 text-[var(--text-primary)] no-underline transition-colors hover:text-[var(--accent-primary)]"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-bg)] font-mono text-xs font-bold tracking-tight text-[var(--accent-primary)]"
            >
              AW
            </span>
            <span className="font-display text-base font-bold tracking-tight whitespace-nowrap sm:text-lg">
              Arizal Winangun
            </span>
          </Link>

          {/* Desktop Primary Navigation (>= 1024px) */}
          <nav
            aria-label="Primary"
            className="primary-nav hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const label = t.nav[item.key];
              const isActive = pathname === '/' && activeSection === item.sectionId;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => handleNavClick(item.sectionId)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`primary-nav-link inline-flex min-h-[36px] items-center rounded-md px-2.5 py-1.5 text-sm font-medium whitespace-nowrap no-underline ${
                    isActive ? 'is-active' : ''
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Utility Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Language Switcher */}
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={
                language === 'en'
                  ? 'Language: EN. Switch to Indonesian'
                  : 'Bahasa: ID. Ganti ke Bahasa Inggris'
              }
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-md border border-[var(--border-primary)] bg-[var(--bg-secondary)] px-2.5 text-xs font-mono font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] lg:min-h-[36px]"
            >
              <Languages className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{language.toUpperCase()}</span>
            </button>

            {/* Accent Color Switcher */}
            <button
              type="button"
              onClick={toggleAccentColor}
              aria-label={
                language === 'id'
                  ? `Warna aksen: ${accentLabel}. Ganti ke ${nextAccentLabel}`
                  : `Accent color: ${accentLabel}. Switch to ${nextAccentLabel}`
              }
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-md border border-[var(--border-primary)] bg-[var(--bg-secondary)] px-2.5 text-xs font-mono font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] lg:min-h-[36px]"
            >
              <span
                aria-hidden="true"
                className="h-3 w-3 shrink-0 rounded-full border border-[var(--border-primary)] bg-[var(--accent-primary)]"
              />
              <span className="hidden xl:inline">{accentLabel}</span>
            </button>

            {/* Theme Switcher */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted
                  ? isDark
                    ? language === 'id'
                      ? 'Mode gelap aktif. Ganti ke mode terang'
                      : 'Dark mode active. Switch to light mode'
                    : language === 'id'
                      ? 'Mode terang aktif. Ganti ke mode gelap'
                      : 'Light mode active. Switch to dark mode'
                  : 'Toggle color theme'
              }
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-primary)] bg-[var(--bg-secondary)] px-2 text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] lg:min-h-[36px] lg:min-w-[36px]"
            >
              {mounted ? (
                isDark ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )
              ) : (
                <span className="inline-block h-4 w-4" aria-hidden="true" />
              )}
            </button>

            {/* Mobile Drawer Trigger (<= 1023px) */}
            <button
              ref={mobileToggleRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileOpen
                  ? language === 'id'
                    ? 'Tutup menu navigasi'
                    : 'Close navigation menu'
                  : language === 'id'
                    ? 'Buka menu navigasi'
                    : 'Open navigation menu'
              }
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-primary)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] lg:hidden ${
          mobileOpen ? 'is-open' : ''
        }`}
      >
        <nav aria-label="Mobile" className="container flex flex-col gap-1.5 py-4">
          {NAV_ITEMS.map((item) => {
            const label = t.nav[item.key];
            const isActive = pathname === '/' && activeSection === item.sectionId;
            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => handleNavClick(item.sectionId)}
                aria-current={isActive ? 'true' : undefined}
                className={`flex min-h-[44px] items-center justify-between rounded-md border px-3.5 py-2.5 text-sm font-medium no-underline transition-colors ${
                  isActive
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-bg)] font-semibold text-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--border-primary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[var(--accent-primary)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Header;
