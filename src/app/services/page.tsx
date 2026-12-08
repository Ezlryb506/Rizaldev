import type { Metadata } from 'next';
import { cookies, headers } from 'next/headers';
import ServicesPageClient from '@/components/ServicesPageClient';
import { servicesTranslations } from '@/data/translations/services';
import type { SupportedLanguage } from '@/data/translations/types';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Layanan Pengembangan Web & Konsultasi Teknis',
  description:
    'Jasa pembuatan website Next.js/React, sistem internal PHP/CodeIgniter 3, integrasi API & database, serta workflow AI coding oleh Arizal Winangun.',
  alternates: {
    canonical: '/services',
    languages: {
      en: '/services?lang=en',
      id: '/services?lang=id',
      'x-default': '/services',
    },
  },
  openGraph: {
    title: 'Layanan Pengembangan Web & Konsultasi Teknis | Arizal Winangun',
    description:
      'Pengembangan aplikasi web full-stack, optimasi database, audit teknis & SEO, serta otomasi coding AI dengan Antigravity.',
    url: `${SITE_URL}/services`,
    type: 'website',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Layanan & Konsultasi Teknis — Arizal Winangun',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Layanan Pengembangan Web & Konsultasi Teknis | Arizal Winangun',
    description:
      'Aplikasi web kustom, sistem internal perusahaan, optimasi SQL, dan delivery berbasis AI.',
    images: ['/opengraph-image'],
  },
};

export default async function ServicesPage() {
  const headerStore = await headers();
  const headerLang = headerStore.get('x-lang');
  const cookieStore = await cookies();
  const cookieLang = cookieStore.get('lang')?.value;
  const resolved = headerLang || cookieLang;
  const lang: SupportedLanguage =
    resolved === 'id' || resolved === 'en' ? resolved : 'en';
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
      areaServed: [
        { '@type': 'Country', name: 'ID' },
        { '@type': 'Place', name: 'Worldwide' },
      ],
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

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
    ],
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <ServicesPageClient />
    </>
  );
}
