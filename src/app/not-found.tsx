'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, FolderGit2, Home, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { contactTranslations } from '@/data/translations/contact';

export default function NotFoundPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const contact = contactTranslations[language] || contactTranslations.en;
  const phoneDigits = contact.details.phone.replace(/\D/g, '');
  const waMessage =
    language === 'id'
      ? 'Halo Arizal, saya menemukan halaman 404 di portofolio Anda dan ingin menanyakan informasi lebih lanjut.'
      : 'Hi Arizal, I reached a 404 page on your portfolio and would like to get in touch.';
  const waHref = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(waMessage)}`;

  const copy =
    language === 'id'
      ? {
          eyebrow: 'KESALAHAN 404 · RUTE TIDAK DITEMUKAN',
          title: 'Halaman Tidak Ditemukan',
          description:
            'Alamat yang Anda tuju tidak tersedia atau telah dipindahkan. Silakan kembali ke beranda atau jelajahi arsip proyek.',
          home: 'Kembali ke Beranda',
          projects: 'Arsip Proyek',
          back: 'Halaman Sebelumnya',
          contact: 'Hubungi via WhatsApp',
        }
      : {
          eyebrow: 'ERROR 404 · ROUTE NOT FOUND',
          title: 'Page Not Found',
          description:
            'The route you requested does not exist or may have moved. Return to the portfolio overview or browse the project archive.',
          home: 'Back to Home',
          projects: 'Browse Projects',
          back: 'Go Back',
          contact: 'Chat on WhatsApp',
        };

  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  };

  return (
    <section
      aria-labelledby="not-found-heading"
      className="flex min-h-[calc(100vh-16rem)] items-center py-16 md:py-24"
    >
      <div className="container">
        <div className="editorial-card mx-auto max-w-2xl p-8 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
            <span className="section-eyebrow">{copy.eyebrow}</span>
            <span className="inline-flex h-11 items-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3.5 font-mono text-lg font-bold text-[var(--accent-primary)]">
              404
            </span>
          </div>

          <h1
            id="not-found-heading"
            className="mt-6 font-display text-[clamp(1.875rem,1.4rem+2vw,2.75rem)] leading-[1.12] font-extrabold text-[var(--text-primary)]"
          >
            {copy.title}
          </h1>
          <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[var(--text-secondary)]">
            {copy.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-6">
            <Link
              href="/"
              className="project-btn primary min-h-[44px] px-5 py-2.5 text-sm no-underline"
            >
              <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.home}</span>
            </Link>

            <Link
              href="/projects"
              className="project-btn secondary min-h-[44px] px-5 py-2.5 text-sm no-underline"
            >
              <FolderGit2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.projects}</span>
            </Link>

            <button
              type="button"
              onClick={handleBack}
              className="project-btn secondary min-h-[44px] px-4 py-2.5 text-sm"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.back}</span>
            </button>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn secondary min-h-[44px] px-4 py-2.5 text-sm no-underline"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.contact}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
