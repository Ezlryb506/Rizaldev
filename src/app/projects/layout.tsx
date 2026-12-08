import type { Metadata } from 'next';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');

export const metadata: Metadata = {
  title: 'Projects Archive',
  description:
    'Selected engineering and web systems by Arizal Winangun: Computer Vision YOLO attendance, Next.js & TypeScript business platforms, PHP CodeIgniter 3 ticketing, and C++ ultrasonic IoT prototypes.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: 'Projects Archive | Arizal Winangun',
    description:
      'Filterable archive of full-stack web applications, Computer Vision (YOLO), and IoT hardware projects by Arizal Winangun.',
    url: `${SITE_URL}/projects`,
    type: 'website',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Projects Archive — Arizal Winangun',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects Archive | Arizal Winangun',
    description:
      'Full-stack Next.js, PHP/CodeIgniter 3, Computer Vision (YOLO), and IoT engineering projects.',
    images: ['/opengraph-image'],
  },
};

export default function ProjectsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
