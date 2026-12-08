import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import ServicesPageClient from '@/components/ServicesPageClient';
import { servicesTranslations } from '@/data/translations/services';
import type { SupportedLanguage } from '@/data/translations/types';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');

export const metadata: Metadata = {
  title: 'Services & Technical Consulting',
  description:
    'Custom Next.js/React web applications, internal business systems (PHP/CodeIgniter 3), API & database integration, and spec-driven AI development workflows by Arizal Winangun.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Services & Technical Consulting | Arizal Winangun',
    description:
      'Full-stack web development, database optimization, technical QA/SEO audits, and Antigravity AI coding workflows.',
    url: `${SITE_URL}/services`,
    type: 'website',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Services & Technical Consulting — Arizal Winangun',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services & Technical Consulting | Arizal Winangun',
    description:
      'Custom web applications, internal enterprise forms, SQL optimization, and AI-assisted delivery.',
    images: ['/opengraph-image'],
  },
};

export default async function ServicesPage() {
  const cookieStore = await cookies();
  const cookieLang = cookieStore.get('lang')?.value;
  const lang: SupportedLanguage =
    cookieLang === 'id' || cookieLang === 'en' ? cookieLang : 'en';
  const t = servicesTranslations[lang];

  const serviceList = Object.values(t.list);

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: serviceList.map((service, index) => ({
      '@type': 'Service',
      position: index + 1,
      name: service.title,
      description: service.description,
      areaServed: { '@type': 'Country', name: 'ID' },
      availableLanguage: ['id', 'en'],
      provider: {
        '@type': 'Person',
        name: 'Arizal Winangun',
        url: SITE_URL,
      },
      keywords: service.features.join(', '),
      url: `${SITE_URL}/services`,
    })),
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <ServicesPageClient />
    </>
  );
}
