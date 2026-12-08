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

  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string | null>(
    pathname === '/' ? 'hero' : null
  );
  const [prevPathname, setPrevPathname] = React.useState(pathname);
  const [themeSwapCount, setThemeSwapCount] = React.useState(0);
  const [accentSwapCount, setAccentSwapCount] = React.useState(0);
  const [langSwapCount, setLangSwapCount] = React.useState(0);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setActiveSection(pathname === '/' ? 'hero' : null);
  }

  const headerRef = React.useRef<HTMLElement | null>(null);
  const mobileToggleRef = React.useRef<HTMLButtonElement | null>(null);
  const desktopNavRef = React.useRef<HTMLElement | null>(null);
  const navPillRef = React.useRef<HTMLSpanElement | null>(null);
  const navPillInitializedRef = React.useRef(false);
  const navLinkRefs = React.useRef<Record<string, HTMLAnchorElement | null>>({});

  // Passive scroll elevation toggle on sticky header (zero re-renders)
  React.useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl || typeof window === 'undefined') return;

    const updateScrolled = () => {
      headerEl.dataset.scrolled = window.scrollY > 16 ? 'true' : 'false';
    };

    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });
    return () => window.removeEventListener('scroll', updateScrolled);
  }, []);

  // Compositor-only sliding pill indicator for desktop nav (clip-path, zero CLS, zero setState)
  React.useEffect(() => {
    const navEl = desktopNavRef.current;
    const pillEl = navPillRef.current;
    if (!navEl || !pillEl || typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf1 = 0;
    let raf2 = 0;

    const updateIndicator = (instant: boolean) => {
      if (pathname !== '/' || !activeSection) {
        pillEl.style.opacity = '0';
        navPillInitializedRef.current = false;
        return;
      }

      const activeLink = navLinkRefs.current[activeSection];
      if (!activeLink) {
        pillEl.style.opacity = '0';
        return;
      }

      const navRect = navEl.getBoundingClientRect();
      if (navRect.width <= 0) return;

      const linkRect = activeLink.getBoundingClientRect();
      const left = Math.max(0, Math.round(linkRect.left - navRect.left));
      const right = Math.max(0, Math.round(navRect.right - linkRect.right));
      const nextClip = `inset(2px ${right}px 2px ${left}px round 6px)`;

      if (instant || motionQuery.matches || !navPillInitializedRef.current) {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
        pillEl.style.transition = 'none';
        pillEl.style.clipPath = nextClip;
        pillEl.style.opacity = '1';
        navPillInitializedRef.current = true;
        // Wait one painted frame before restoring transition so initial placement never slides in
        raf1 = window.requestAnimationFrame(() => {
          raf2 = window.requestAnimationFrame(() => {
            if (navPillRef.current) {
              navPillRef.current.style.transition = '';
            }
          });
        });
        return;
      }

      pillEl.style.clipPath = nextClip;
      pillEl.style.opacity = '1';
    };

    updateIndicator(!navPillInitializedRef.current);

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        updateIndicator(true);
      });
      resizeObserver.observe(navEl);
    }

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) updateIndicator(true);
      });
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      resizeObserver?.disconnect();
    };
  }, [activeSection, pathname, language]);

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
  const routeTransitionTypes = pathname !== '/' ? ['nav-back'] : undefined;

  const handleToggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark');
    setThemeSwapCount((prev) => prev + 1);
  };

  const handleToggleAccent = () => {
    toggleAccentColor();
    setAccentSwapCount((prev) => prev + 1);
  };

  const handleToggleLanguage = () => {
    toggleLanguage();
    setLangSwapCount((prev) => prev + 1);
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
      data-scrolled="false"
      className="vt-site-header fixed inset-x-0 top-0 z-50 border-b border-[var(--border-subtle)] backdrop-blur-md"
    >
      <div className="container">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Brand Identity */}
          <Link
            href="/#hero"
            transitionTypes={routeTransitionTypes}
            onClick={() => handleNavClick('hero')}
            className="group tactile-link inline-flex min-h-[44px] items-center gap-2.5 rounded-md px-1 text-[var(--text-primary)] no-underline [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--accent-primary)]"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-bg)] font-mono text-xs font-bold tracking-tight text-[var(--accent-primary)] transition-[border-color,background-color] duration-[var(--duration-fast)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-[var(--accent-primary)]"
            >
              AW
            </span>
            <span className="font-display text-base font-bold tracking-tight whitespace-nowrap sm:text-lg">
              Arizal Winangun
            </span>
          </Link>

          {/* Desktop Primary Navigation (>= 1024px) */}
          <nav
            ref={desktopNavRef}
            aria-label="Primary"
            className="primary-nav relative hidden items-center gap-1 lg:flex"
          >
            <span
              ref={navPillRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 rounded-md bg-[var(--accent-bg)] opacity-0 duration-[var(--duration-base)] ease-out-quart motion-safe:transition-[clip-path,opacity] motion-reduce:transition-opacity"
            />
            {NAV_ITEMS.map((item) => {
              const label = t.nav[item.key];
              const isActive = pathname === '/' && activeSection === item.sectionId;
              return (
                <Link
                  key={item.key}
                  ref={(node) => {
                    navLinkRefs.current[item.sectionId] = node;
                  }}
                  href={item.href}
                  transitionTypes={routeTransitionTypes}
                  onClick={() => handleNavClick(item.sectionId)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`primary-nav-link relative z-10 inline-flex min-h-[36px] items-center rounded-md px-2.5 py-1.5 text-sm font-medium whitespace-nowrap no-underline ${
                    isActive
                      ? 'is-active'
                      : '[@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--bg-secondary)]/80'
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
              onClick={handleToggleLanguage}
              aria-label={
                language === 'en'
                  ? 'Language: EN. Switch to Indonesian'
                  : 'Bahasa: ID. Ganti ke Bahasa Inggris'
              }
              className="tactile-control inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-md border border-[var(--border-primary)] bg-[var(--bg-secondary)] px-2.5 text-xs font-mono font-medium text-[var(--text-primary)] lg:min-h-[36px] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--accent-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--accent-bg)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--accent-primary)]"
            >
              <span
                key={`lang-icon-${langSwapCount}`}
                className={
                  langSwapCount > 0
                    ? 'motion-icon-swap inline-flex items-center justify-center'
                    : 'inline-flex items-center justify-center'
                }
              >
                <Languages className="h-4 w-4 shrink-0" aria-hidden="true" />
              </span>
              <span
                key={`lang-text-${langSwapCount}`}
                className={
                  langSwapCount > 0
                    ? 'choreo-fade inline-block min-w-[2ch] text-center'
                    : 'inline-block min-w-[2ch] text-center'
                }
              >
                {language.toUpperCase()}
              </span>
            </button>

            {/* Accent Color Switcher */}
            <button
              type="button"
              onClick={handleToggleAccent}
              aria-label={
                language === 'id'
                  ? `Warna aksen: ${accentLabel}. Ganti ke ${nextAccentLabel}`
                  : `Accent color: ${accentLabel}. Switch to ${nextAccentLabel}`
              }
              className="tactile-control inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-md border border-[var(--border-primary)] bg-[var(--bg-secondary)] px-2.5 text-xs font-mono font-medium text-[var(--text-primary)] lg:min-h-[36px] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--accent-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--accent-bg)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--accent-primary)]"
            >
              <span
                key={`accent-dot-${accentSwapCount}`}
                aria-hidden="true"
                className={`inline-block h-3 w-3 shrink-0 rounded-full border border-[var(--border-primary)] bg-[var(--accent-primary)] ${
                  accentSwapCount > 0 ? 'motion-icon-swap' : ''
                }`}
              />
              <span
                key={`accent-label-${accentSwapCount}`}
                className={`hidden min-w-[6.5ch] text-left xl:inline ${
                  accentSwapCount > 0 ? 'choreo-fade' : ''
                }`}
              >
                {accentLabel}
              </span>
            </button>

            {/* Theme Switcher */}
            <button
              type="button"
              onClick={handleToggleTheme}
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
              className="tactile-control inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-primary)] bg-[var(--bg-secondary)] px-2 text-[var(--text-primary)] lg:min-h-[36px] lg:min-w-[36px] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--accent-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--accent-bg)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--accent-primary)]"
            >
              {mounted ? (
                <span
                  key={`theme-icon-${themeSwapCount}`}
                  className={
                    themeSwapCount > 0
                      ? 'motion-icon-swap inline-flex h-4 w-4 items-center justify-center'
                      : 'inline-flex h-4 w-4 items-center justify-center'
                  }
                >
                  {isDark ? (
                    <Sun className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Moon className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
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
              className="tactile-control inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-primary)] bg-[var(--bg-secondary)] text-[var(--text-primary)] lg:hidden [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--accent-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--accent-bg)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--accent-primary)]"
            >
              <span
                aria-hidden="true"
                className="relative inline-flex h-5 w-5 items-center justify-center"
              >
                <Menu
                  className={`absolute h-5 w-5 duration-[var(--duration-fast)] ease-out-quart motion-safe:transition-[transform,opacity] motion-reduce:transition-opacity ${
                    mobileOpen
                      ? 'opacity-0 motion-safe:[transform:scale(0.9)_rotate(12deg)]'
                      : 'opacity-100 motion-safe:[transform:scale(1)_rotate(0deg)]'
                  }`}
                />
                <X
                  className={`absolute h-5 w-5 duration-[var(--duration-fast)] ease-out-quart motion-safe:transition-[transform,opacity] motion-reduce:transition-opacity ${
                    mobileOpen
                      ? 'opacity-100 motion-safe:[transform:scale(1)_rotate(0deg)]'
                      : 'opacity-0 motion-safe:[transform:scale(0.9)_rotate(-12deg)]'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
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
                transitionTypes={routeTransitionTypes}
                onClick={() => handleNavClick(item.sectionId)}
                aria-current={isActive ? 'true' : undefined}
                className={`mobile-drawer-item tactile-link flex min-h-[44px] items-center justify-between rounded-md border px-3.5 py-2.5 text-sm font-medium no-underline ${
                  isActive
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-bg)] font-semibold text-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--border-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-primary)]"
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
