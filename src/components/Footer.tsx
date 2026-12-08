'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Github, Linkedin, Mail, MessageCircle, MapPin, ArrowUp } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { coreTranslations } from '@/data/translations/core';
import { contactTranslations } from '@/data/translations/contact';
import type { NavTranslations } from '@/data/translations/types';

const SECTION_HREF_MAP: Record<keyof NavTranslations, string> = {
  about: '/#hero',
  experience: '/#experience',
  projects: '/#projects',
  stack: '/#stack',
  credentials: '/#credentials',
  services: '/#services',
  contact: '/#contact',
};

const Footer = () => {
  const { language } = useLanguage();
  const pathname = usePathname();
  const t = coreTranslations[language] || coreTranslations.en;
  const contactDetails = (contactTranslations[language] || contactTranslations.en).details;
  const currentYear = new Date().getFullYear();
  const routeTransitionTypes = pathname !== '/' ? ['nav-back'] : undefined;

  const emailAddress = contactDetails.email || 'arijalwinangun@gmail.com';
  const phoneDisplay = contactDetails.phone || '+62 888 0963 5936';
  const waHref = `https://wa.me/${phoneDisplay.replace(/\D/g, '')}`;

  const socialLinks = [
    {
      name: 'GitHub',
      href: 'https://github.com/Ezlryb506',
      label: 'GitHub profile (Ezlryb506)',
      icon: <Github className="h-4 w-4" aria-hidden="true" />,
      external: true,
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/arizal-winangun-319a67386/',
      label: 'LinkedIn profile (Arizal Winangun)',
      icon: <Linkedin className="h-4 w-4" aria-hidden="true" />,
      external: true,
    },
    {
      name: 'Email',
      href: `mailto:${emailAddress}`,
      label: `Send email to ${emailAddress}`,
      icon: <Mail className="h-4 w-4" aria-hidden="true" />,
      external: false,
    },
    {
      name: 'WhatsApp',
      href: waHref,
      label: 'Contact via WhatsApp',
      icon: <MessageCircle className="h-4 w-4" aria-hidden="true" />,
      external: true,
    },
  ];

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="mt-20 border-t border-[var(--border-primary)]/70 bg-[var(--bg-secondary)] py-14 shadow-[0_-1px_0_var(--border-subtle)]">
      <div className="container">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_1fr_1.2fr]">
          {/* Column 1: Brand Summary & Socials */}
          <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-1">
            <div>
              <Link
                href="/#hero"
                transitionTypes={routeTransitionTypes}
                className="group tactile-link inline-flex items-center gap-2 rounded-md font-display text-xl font-bold tracking-tight text-[var(--text-primary)] no-underline [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--accent-primary)]"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-bg)] font-mono text-xs font-bold text-[var(--accent-primary)] transition-[border-color,background-color] duration-[var(--duration-fast)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-[var(--accent-primary)]"
                >
                  AW
                </span>
                <span>Arizal Winangun</span>
              </Link>
              <p className="mt-2 font-mono text-xs font-medium text-[var(--accent-primary)]">
                {t.footer.brand.tagline}
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                {t.footer.brand.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  className="tactile-control inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-primary)] bg-[var(--bg-tertiary)] text-[var(--text-secondary)] sm:min-h-[40px] sm:min-w-[40px] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--accent-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--accent-bg)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--accent-primary)] motion-safe:[@media(hover:hover)_and_(pointer:fine)]:hover:[transform:translate3d(0,-1.5px,0)]"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="flex flex-col gap-3">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase">
              {t.footer.links.quickLinks}
            </h2>
            <ul className="flex flex-col gap-1.5">
              {(Object.entries(t.nav) as Array<[keyof NavTranslations, string]>).map(
                ([key, label]) => (
                  <li key={key}>
                    <Link
                      href={SECTION_HREF_MAP[key]}
                      transitionTypes={routeTransitionTypes}
                      className="tactile-link inline-flex min-h-[32px] items-center rounded-sm text-sm text-[var(--text-secondary)] no-underline [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--accent-primary)] motion-safe:[@media(hover:hover)_and_(pointer:fine)]:hover:[transform:translate3d(2px,0,0)]"
                    >
                      {label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Column 3: Capabilities */}
          <div className="flex flex-col gap-3">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase">
              {t.footer.links.services}
            </h2>
            <ul className="flex flex-col gap-2">
              {t.footer.servicesList.map((service) => (
                <li
                  key={service}
                  className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                  />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="flex flex-col gap-3">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase">
              {t.footer.links.contact}
            </h2>
            <div className="flex flex-col gap-2.5 text-sm">
              <a
                href={`mailto:${emailAddress}`}
                className="tactile-link inline-flex min-h-[32px] items-center gap-2 rounded-sm text-[var(--text-secondary)] no-underline decoration-[var(--accent-border)] underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--accent-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:underline"
              >
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <span className="break-all">{emailAddress}</span>
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-link inline-flex min-h-[32px] items-center gap-2 rounded-sm text-[var(--text-secondary)] no-underline decoration-[var(--accent-border)] underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--accent-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:underline"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>{phoneDisplay}</span>
              </a>
              <div className="inline-flex min-h-[32px] items-center gap-2 text-[var(--text-secondary)]">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>Indonesia</span>
              </div>
              <div className="status-pill mt-1 w-fit px-3 py-1 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--accent-primary)]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-primary)]"
                />
                <span>{t.footer.availability}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1">
            <p className="text-sm text-[var(--text-secondary)]">
              &copy; {currentYear} Arizal Winangun. {t.footer.copyright}
            </p>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              {t.footer.builtWith}
            </p>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="group tactile-control inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-primary)] bg-[var(--bg-primary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--accent-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--accent-bg)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--accent-primary)]"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp
              className="h-4 w-4 motion-safe:transition-[transform] motion-safe:duration-[var(--duration-fast)] motion-safe:ease-out-quart motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:[transform:translate3d(0,-2px,0)]"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
