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
      about: 'Beranda',
      experience: 'Pengalaman',
      projects: 'Proyek',
      stack: 'Teknologi',
      credentials: 'Sertifikasi',
      services: 'Layanan',
      contact: 'Kontak',
    },
    hero: {
      availabilityBadge: 'Tersedia untuk Posisi Full-Stack & Proyek Web',
      greeting: 'Halo, saya',
      name: 'Arizal Winangun',
      role: 'Full-Stack Developer & Systems Engineer',
      specialization: 'Membangun aplikasi web bisnis yang cepat dan rapi dengan',
      aiWorkflows: 'AI Coding Automation (Antigravity)',
      description:
        'Lulusan S1 Teknik Informatika Universitas Bani Saleh (IPK 3,76/4,00) dengan pengalaman langsung membangun 7 sistem internal di PT Denso Manufacturing Indonesia. Saya terbiasa menangani aplikasi web full-stack, prototipe Computer Vision & IoT, hingga mempercepat pengerjaan produk lewat workflow Antigravity dan AI modern.',
      dossier: {
        label: 'RINGKASAN PROFIL · 2026',
        status: 'Siap Kerja Full-Time & Freelance',
        domainsLabel: 'Bidang Keahlian',
        domains: [
          'Sistem Web Perusahaan',
          'Full-Stack & Database',
          'Computer Vision & IoT',
          'AI Coding Automation',
        ],
        stackLabel: 'Stack Utama',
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
        locationValue: 'Indonesia · Remote Global',
      },
      highlights: [
        {
          value: '3.76 / 4.00',
          label: 'IPK · S1 Teknik Informatika',
        },
        {
          value: '7',
          label: 'Sistem Internal di PT Denso',
        },
        {
          value: '6',
          label: 'Sertifikasi Oracle, Cisco & VSGA',
        },
      ],
      cta: {
        primary: 'Diskusi Proyek atau Rekrutmen',
        secondary: 'Lihat Pengalaman',
        waMessage:
          'Halo Arizal, saya ingin berdiskusi soal peluang kerja atau proyek pembuatan website/sistem.',
      },
    },
    footer: {
      brand: {
        tagline:
          'Full-Stack Developer & Systems Engineer · AI Coding Automation',
        description:
          'Membantu bisnis dan tim teknologi membangun aplikasi web yang cepat, sistem internal berbasis database, serta solusi Computer Vision & IoT yang siap pakai.',
      },
      links: {
        quickLinks: 'Navigasi',
        services: 'Layanan',
        contact: 'Kontak Langsung',
      },
      servicesList: [
        'Aplikasi Web Kustom (Next.js / CI3)',
        'Sistem & Form Internal Perusahaan',
        'Desain & Optimasi Database SQL',
        'Workflow AI Coding Berbasis Spesifikasi',
      ],
      availability: 'Terbuka untuk kerja full-time & proyek freelance',
      copyright: 'Hak cipta dilindungi.',
      builtWith: 'Dibuat dengan Next.js, TypeScript & workflow Antigravity',
      backToTop: 'Kembali ke atas',
    },
  },
};
