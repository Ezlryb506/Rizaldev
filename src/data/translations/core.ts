import type { CoreTranslations, SupportedLanguage } from './types';

export const coreTranslations: Record<SupportedLanguage, CoreTranslations> = {
  en: {
    nav: {
      about: 'Overview',
      experience: 'Experience',
      projects: 'Projects',
      stack: 'Stack',
      credentials: 'Credentials',
      services: 'Services',
      contact: 'Contact',
    },
    hero: {
      availabilityBadge: 'Open for Full-Stack Roles & Consulting',
      greeting: "Hello, I'm",
      name: 'Arizal Winangun',
      role: 'Full-Stack Developer & Systems Engineer',
      specialization: 'Integrating enterprise web systems with',
      aiWorkflows: 'AI Coding Automation (Antigravity)',
      description:
        'Informatics Engineering graduate from Universitas Bani Saleh (GPA 3.76/4.00) with hands-on System Development experience at PT Denso Manufacturing Indonesia. I build reliable internal web platforms, Computer Vision and IoT prototypes, and accelerate spec-driven delivery with Antigravity and modern LLM engineering workflows.',
      dossier: {
        label: 'ENGINEERING DOSSIER · 2026',
        status: 'Available for Hire & Projects',
        domainsLabel: 'Core Domains',
        domains: [
          'Enterprise Web Systems',
          'Full-Stack & Databases',
          'Computer Vision & IoT',
          'AI Coding Automation',
        ],
        stackLabel: 'Primary Stack',
        stack: [
          'Next.js',
          'TypeScript',
          'PHP / CI3',
          'PostgreSQL',
          'MySQL',
          'Python / YOLO',
          'Antigravity',
        ],
        locationLabel: 'Location',
        locationValue: 'Indonesia · Remote Worldwide',
      },
      highlights: [
        {
          value: '3.76 / 4.00',
          label: 'GPA · S1 Teknik Informatika',
        },
        {
          value: '7',
          label: 'Enterprise Systems at PT Denso',
        },
        {
          value: '6',
          label: 'Oracle, Cisco & VSGA Certifications',
        },
      ],
      cta: {
        primary: 'Discuss a Project or Role',
        secondary: 'View Experience',
        waMessage:
          "Hi Arizal, I'd like to discuss a software engineering opportunity or web development project.",
      },
    },
    footer: {
      brand: {
        tagline:
          'Full-Stack Developer & Systems Engineer · AI Coding Automation',
        description:
          'Building maintainable web systems, database-backed enterprise workflows, and practical Computer Vision and IoT solutions. Available for engineering teams and client projects worldwide.',
      },
      links: {
        quickLinks: 'Navigation',
        services: 'Capabilities',
        contact: 'Direct Contact',
      },
      servicesList: [
        'Custom Web Applications',
        'Internal & Enterprise Forms',
        'Database Design & Optimization',
        'AI-Assisted Spec Delivery',
      ],
      availability: 'Open for full-time roles & freelance work',
      copyright: 'All rights reserved.',
      builtWith: 'Built with Next.js, TypeScript & Antigravity workflows',
      backToTop: 'Back to top',
    },
  },
  id: {
    nav: {
      about: 'Ringkasan',
      experience: 'Pengalaman',
      projects: 'Proyek',
      stack: 'Teknologi',
      credentials: 'Sertifikasi',
      services: 'Layanan',
      contact: 'Kontak',
    },
    hero: {
      availabilityBadge: 'Terbuka untuk Peran Full-Stack & Konsultasi',
      greeting: 'Halo, saya',
      name: 'Arizal Winangun',
      role: 'Full-Stack Developer & Systems Engineer',
      specialization: 'Memadukan sistem web enterprise dengan',
      aiWorkflows: 'Otomasi Coding AI (Antigravity)',
      description:
        'Lulusan S1 Teknik Informatika Universitas Bani Saleh (IPK 3,76/4,00) dengan pengalaman System Development di PT Denso Manufacturing Indonesia. Saya membangun aplikasi web internal yang andal, prototipe Computer Vision & IoT, serta mempercepat pengembangan berbasis spesifikasi menggunakan Antigravity dan alur kerja rekayasa LLM modern.',
      dossier: {
        label: 'PROFIL REKAYASA · 2026',
        status: 'Siap Bergabung & Proyek',
        domainsLabel: 'Fokus Utama',
        domains: [
          'Sistem Web Enterprise',
          'Full-Stack & Basis Data',
          'Computer Vision & IoT',
          'Otomasi Coding AI',
        ],
        stackLabel: 'Teknologi Inti',
        stack: [
          'Next.js',
          'TypeScript',
          'PHP / CI3',
          'PostgreSQL',
          'MySQL',
          'Python / YOLO',
          'Antigravity',
        ],
        locationLabel: 'Lokasi',
        locationValue: 'Indonesia · Tersedia Global',
      },
      highlights: [
        {
          value: '3.76 / 4.00',
          label: 'IPK · S1 Teknik Informatika',
        },
        {
          value: '7',
          label: 'Sistem Enterprise di PT Denso',
        },
        {
          value: '6',
          label: 'Sertifikasi Oracle, Cisco & VSGA',
        },
      ],
      cta: {
        primary: 'Diskusi Proyek atau Karier',
        secondary: 'Lihat Pengalaman',
        waMessage:
          'Halo Arizal, saya ingin mendiskusikan peluang kerja atau proyek pengembangan perangkat lunak.',
      },
    },
    footer: {
      brand: {
        tagline:
          'Full-Stack Developer & Systems Engineer · Otomasi Coding AI',
        description:
          'Membangun sistem web yang mudah dipelihara, alur kerja enterprise berbasis database, serta solusi praktis Computer Vision dan IoT. Tersedia untuk tim rekayasa dan proyek klien di seluruh dunia.',
      },
      links: {
        quickLinks: 'Navigasi',
        services: 'Kapabilitas',
        contact: 'Kontak Langsung',
      },
      servicesList: [
        'Aplikasi Web Kustom',
        'Sistem & Form Internal Enterprise',
        'Desain & Optimasi Basis Data',
        'Pengembangan Berbasis Spesifikasi AI',
      ],
      availability: 'Terbuka untuk peran full-time & proyek freelance',
      copyright: 'Semua hak dilindungi.',
      builtWith: 'Dibangun dengan Next.js, TypeScript & alur kerja Antigravity',
      backToTop: 'Kembali ke atas',
    },
  },
};
