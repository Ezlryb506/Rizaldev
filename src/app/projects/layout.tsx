import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Arsip Proyek & Studi Kasus',
  description:
    'Kumpulan proyek web, Computer Vision (YOLO), dan IoT karya Arizal Winangun: Next.js, TypeScript, PHP/CodeIgniter 3, Python, dan C++.',
  alternates: {
    canonical: '/projects',
    languages: {
      en: '/projects?lang=en',
      id: '/projects?lang=id',
      'x-default': '/projects',
    },
  },
  openGraph: {
    title: 'Arsip Proyek & Studi Kasus | Arizal Winangun',
    description:
      'Eksplorasi proyek aplikasi web full-stack, Computer Vision (YOLO), dan prototipe IoT oleh Arizal Winangun.',
    url: `${SITE_URL}/projects`,
    type: 'website',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Arsip Proyek — Arizal Winangun',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arsip Proyek & Studi Kasus | Arizal Winangun',
    description:
      'Proyek web Next.js, PHP/CodeIgniter 3, Computer Vision (YOLO), dan IoT karya Arizal Winangun.',
    images: ['/opengraph-image'],
  },
};

export default function ProjectsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const collectionLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Projects Archive — Arizal Winangun',
    url: `${SITE_URL}/projects`,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Arizal Winangun Portfolio',
      url: SITE_URL,
    },
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {children}
    </>
  );
}
