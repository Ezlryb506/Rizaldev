import type { ServicesTranslations, SupportedLanguage } from './types';

export const servicesTranslations: Record<
  SupportedLanguage,
  ServicesTranslations
> = {
  en: {
    eyebrow: 'SERVICES & CAPABILITIES',
    title: 'Freelance Engineering & Consulting',
    description:
      'Structured web development, internal system digitization, database optimization, and AI-assisted engineering workflows tailored to real operational requirements.',
    pageSubtitle:
      'Custom Next.js/React web applications, internal business systems, API & database integration, and spec-driven AI development workflows.',
    keywordChips: [
      'Custom Web Development',
      'Full-Stack Next.js',
      'PHP / CodeIgniter 3',
      'Database Design & SQL',
      'Technical Documentation & UAT',
      'SEO & Performance',
      'AI Coding Automation',
      'Antigravity Workflows',
    ],
    faqTitle: 'Frequently Asked Questions',
    faqDescription:
      'Practical answers regarding project scope, timelines, technical stack, SEO fundamentals, and AI-assisted delivery.',
    faqs: [
      {
        q: 'How long does a typical web project take?',
        a: 'Focused landing pages or company profiles typically take 1–2 weeks. Custom full-stack web applications and internal workflow systems usually take 2–6 weeks depending on modules, roles, and database complexity.',
      },
      {
        q: 'Are SEO and accessibility included by default?',
        a: 'Yes. Every public-facing web build uses semantic HTML landmarks, clean metadata, sitemap/robots setup, structured JSON-LD where appropriate, keyboard-accessible controls, and Core Web Vitals optimization.',
      },
      {
        q: 'How do you use AI tools like Antigravity responsibly?',
        a: 'I start with written specifications and database schemas, use Antigravity and modern LLM tools to accelerate implementation and test generation, and personally audit every diff for security, correctness, and maintainability.',
      },
      {
        q: 'Which technologies do you build with?',
        a: 'Primarily Next.js, React, TypeScript, and Tailwind CSS with PostgreSQL/Supabase for modern web apps, as well as PHP (CodeIgniter 3) and MySQL for maintaining or extending existing enterprise systems.',
      },
    ],
    ctaBlock: {
      title: 'Need a reliable engineer for your next build?',
      description:
        'Share your requirements or workflow bottlenecks. I can help map the specification, architecture, and delivery plan.',
      button: 'Discuss via WhatsApp',
    },
    list: {
      webDev: {
        title: 'Custom Web Applications',
        description:
          'End-to-end web applications and internal business systems with role-based dashboards, clean relational schemas, and documented UAT.',
        features: [
          'Next.js or PHP (CodeIgniter 3)',
          'Role-based access & workflows',
          'PostgreSQL / MySQL schema design',
          'PRD & UAT documentation',
        ],
        scopeLabel: 'Scope: Full-Stack Delivery',
        timeline: '2–6 weeks',
      },
      frontend: {
        title: 'Frontend & Company Profiles',
        description:
          'Fast, responsive landing pages and company profile websites built with semantic HTML, accessible components, and clear visual hierarchy.',
        features: [
          'Responsive desktop & mobile UI',
          'Technical SEO & metadata',
          'Bilingual (EN / ID) support',
          'Accessible interactive controls',
        ],
        scopeLabel: 'Scope: UI & SEO Build',
        timeline: '1–3 weeks',
      },
      integration: {
        title: 'API, Database & System Integration',
        description:
          'Connect existing web forms, databases, and third-party services into cohesive operational flows with reliable validation and error handling.',
        features: [
          'RESTful API integration',
          'SQL query optimization',
          'Data migration & synchronization',
          'Legacy system maintenance',
        ],
        scopeLabel: 'Scope: Backend & Data',
        timeline: '1–4 weeks',
      },
      consultation: {
        title: 'AI Workflow & Spec Automation',
        description:
          'Practical guidance on structuring PRDs, prompt pipelines, and Antigravity/LLM coding workflows so engineering teams ship cleaner code consistently.',
        features: [
          'Spec-to-code workflow design',
          'Antigravity & IDE agent setup',
          'Verification & review checklists',
          'Team documentation handover',
        ],
        scopeLabel: 'Scope: Advisory & Setup',
        timeline: 'Flexible',
      },
      optimization: {
        title: 'Performance, QA & SEO Audits',
        description:
          'Diagnose slow SQL queries, layout shifts, accessibility gaps, and Core Web Vitals bottlenecks across existing web applications.',
        features: [
          'Core Web Vitals & CLS fixes',
          'Database query tuning',
          'QA test cases & bug fixing',
          'Structured data & metadata audit',
        ],
        scopeLabel: 'Scope: Audit & Remediation',
        timeline: '1–2 weeks',
      },
      designSystem: {
        title: 'UI Components & Design Systems',
        description:
          'Establish consistent, accessible Tailwind CSS and TypeScript UI primitives with clean light/dark theming and zero layout bloat.',
        features: [
          'Reusable component primitives',
          'Light & dark theme tokens',
          'WCAG contrast compliance',
          'Reduced-motion support',
        ],
        scopeLabel: 'Scope: Frontend Architecture',
        timeline: '1–3 weeks',
      },
    },
    advantages: {
      title: 'Engineering Principles',
      list: {
        specDriven: {
          title: 'Spec-Driven Clarity',
          description:
            'Every build starts with clear requirements, data contracts, and acceptance criteria so expectations stay aligned.',
        },
        quality: {
          title: 'Production QA & UAT Discipline',
          description:
            'Enterprise internship experience means edge cases, validation, and user acceptance testing are built into delivery.',
        },
        fullstack: {
          title: 'Full-Stack Ownership',
          description:
            'From UI layout and TypeScript APIs to relational database design and deployment, every layer stays cohesive.',
        },
        automation: {
          title: 'Practical AI Automation',
          description:
            'Antigravity and LLM coding workflows eliminate repetitive boilerplate while keeping human architectural review in charge.',
        },
        security: {
          title: 'Security & Privacy Hygiene',
          description:
            'Input validation, HTML/output sanitization, role boundaries, and least-privilege handling from day one.',
        },
        maintainability: {
          title: 'Maintainable Handover',
          description:
            'Clean modular TypeScript, clear folder boundaries, and technical documentation your team can extend confidently.',
        },
      },
    },
  },
  id: {
    eyebrow: 'LAYANAN & KONSULTASI',
    title: 'Jasa Pembuatan Website & Sistem Web',
    description:
      'Membantu bisnis dan tim operasional membangun aplikasi web kustom, sistem internal perusahaan, optimasi database, hingga penerapan workflow AI coding yang terukur.',
    pageSubtitle:
      'Aplikasi web Next.js/React, sistem internal PHP/CodeIgniter 3, integrasi API & database SQL, serta workflow AI coding berbasis spesifikasi.',
    keywordChips: [
      'Jasa Pembuatan Website',
      'Full-Stack Next.js',
      'PHP / CodeIgniter 3',
      'Desain Database & SQL',
      'Dokumentasi PRD & UAT',
      'SEO Teknis & Performa',
      'AI Coding Automation',
      'Workflow Antigravity',
    ],
    faqTitle: 'Pertanyaan yang Sering Diajukan',
    faqDescription:
      'Jawaban singkat seputar cakupan layanan, estimasi pengerjaan, teknologi, SEO teknis, dan cara kerja AI.',
    faqs: [
      {
        q: 'Berapa lama waktu pengerjaan proyek website?',
        a: 'Landing page atau company profile biasanya selesai dalam 1–2 minggu. Untuk aplikasi web full-stack atau sistem internal perusahaan, estimasinya 2–6 minggu tergantung jumlah modul, hak akses, dan kompleksitas database.',
      },
      {
        q: 'Apakah SEO teknis dan kecepatan website sudah termasuk?',
        a: 'Ya. Setiap website publik dibangun dengan HTML semantik, metadata lengkap, sitemap/robots.txt, schema JSON-LD, aksesibilitas keyboard, serta optimasi Core Web Vitals agar cepat dan mudah terindeks Google.',
      },
      {
        q: 'Bagaimana peran AI seperti Antigravity dalam pengerjaan proyek?',
        a: 'Pengerjaan selalu dimulai dari spesifikasi tertulis dan desain database. Antigravity dan alat AI modern membantu mempercepat implementasi serta pengujian, lalu setiap baris kode tetap saya review manual demi keamanan dan kestabilan.',
      },
      {
        q: 'Teknologi apa yang paling sering dipakai?',
        a: 'Next.js, React, TypeScript, dan Tailwind CSS dengan PostgreSQL/Supabase untuk aplikasi web modern, serta PHP (CodeIgniter 3) dan MySQL untuk pengembangan atau maintenance sistem internal yang sudah berjalan.',
      },
    ],
    ctaBlock: {
      title: 'Punya rencana proyek web atau butuh developer di tim Anda?',
      description:
        'Ceritakan kebutuhan atau kendala sistem Anda. Kita bisa mulai dari diskusi santai untuk menyusun spesifikasi, arsitektur, dan estimasi pengerjaan.',
      button: 'Konsultasi via WhatsApp',
    },
    list: {
      webDev: {
        title: 'Aplikasi Web Kustom & Sistem Internal',
        description:
          'Pembuatan aplikasi web end-to-end untuk kebutuhan operasional bisnis—lengkap dengan dashboard berbasis peran, database relasional rapi, dan pengujian UAT.',
        features: [
          'Next.js atau PHP (CodeIgniter 3)',
          'Hak akses & alur approval bertahap',
          'Desain database PostgreSQL / MySQL',
          'Dokumentasi PRD & pengujian UAT',
        ],
        scopeLabel: 'Cakupan: Full-Stack Delivery',
        timeline: '2–6 minggu',
      },
      frontend: {
        title: 'Company Profile & Landing Page SEO',
        description:
          'Website profil bisnis yang cepat, responsif di semua layar, ramah mesin pencari Google, dan punya tampilan editorial yang meyakinkan.',
        features: [
          'Desain responsif desktop & mobile',
          'SEO teknis & metadata terstruktur',
          'Dukungan dua bahasa (ID / EN)',
          'Interaksi halus & ramah aksesibilitas',
        ],
        scopeLabel: 'Cakupan: UI & SEO Build',
        timeline: '1–3 minggu',
      },
      integration: {
        title: 'Integrasi API, Database & Maintenance',
        description:
          'Menghubungkan form web, database, dan layanan eksternal jadi satu alur kerja otomatis dengan validasi data yang kuat dan query yang ringan.',
        features: [
          'Integrasi RESTful API',
          'Optimasi query SQL yang lambat',
          'Migrasi & sinkronisasi data',
          'Perawatan & perbaikan bug rutin',
        ],
        scopeLabel: 'Cakupan: Backend & Data',
        timeline: '1–4 minggu',
      },
      consultation: {
        title: 'Setup Workflow AI Coding & PRD',
        description:
          'Membantu tim menyusun PRD, aturan prompt, dan setup alat coding AI seperti Antigravity agar proses coding lebih cepat tanpa mengorbankan standar kode.',
        features: [
          'Alur kerja spec-to-code yang terukur',
          'Setup Antigravity & agen IDE',
          'Checklist review & verifikasi kualitas',
          'Panduan pemakaian untuk tim',
        ],
        scopeLabel: 'Cakupan: Konsultasi & Setup',
        timeline: 'Fleksibel',
      },
      optimization: {
        title: 'Audit Performa, QA & SEO Teknis',
        description:
          'Menemukan dan membereskan query SQL lambat, layout shift (CLS), celah aksesibilitas, serta kendala SEO teknis pada website yang sudah berjalan.',
        features: [
          'Optimasi Core Web Vitals & CLS',
          'Tuning performa query database',
          'Skenario uji QA & perbaikan bug',
          'Audit structured data & metadata SEO',
        ],
        scopeLabel: 'Cakupan: Audit & Perbaikan',
        timeline: '1–2 minggu',
      },
      designSystem: {
        title: 'Komponen UI & Design System',
        description:
          'Menyusun pustaka komponen Tailwind CSS dan TypeScript yang konsisten, mendukung tema terang/gelap, dan mudah dipakai ulang oleh tim frontend.',
        features: [
          'Komponen UI modular siap pakai',
          'Token tema terang & gelap',
          'Kontras warna standar WCAG',
          'Mendukung prefers-reduced-motion',
        ],
        scopeLabel: 'Cakupan: Frontend Architecture',
        timeline: '1–3 minggu',
      },
    },
    advantages: {
      title: 'Cara Saya Bekerja',
      list: {
        specDriven: {
          title: 'Jelas Sejak Awal (Spec-Driven)',
          description:
            'Setiap proyek dimulai dari kebutuhan yang disepakati, struktur data, dan target selesai agar tidak melebar di tengah jalan.',
        },
        quality: {
          title: 'Terbiasa Standar QA & UAT',
          description:
            'Pengalaman membangun sistem internal manufaktur melatih ketelitian pada validasi input, edge case, dan uji UAT sebelum tayang.',
        },
        fullstack: {
          title: 'Eksekusi Full-Stack Menyeluruh',
          description:
            'Tampilan frontend, API TypeScript/PHP, desain database, sampai deployment dikerjakan selaras dalam satu kendali.',
        },
        automation: {
          title: 'AI Cepat, Kontrol Tetap di Engineer',
          description:
            'Antigravity dan workflow LLM memangkas tugas repetitif, sementara keputusan arsitektur dan kualitas kode tetap diawasi penuh.',
        },
        security: {
          title: 'Keamanan & Privasi Terjaga',
          description:
            'Validasi input, sanitasi data, pembatasan hak akses, serta perlindungan data sensitif diterapkan sejak baris pertama.',
        },
        maintainability: {
          title: 'Rapi & Mudah Dilanjutkan Tim',
          description:
            'Struktur kode TypeScript yang bersih, folder terorganisir, dan dokumentasi teknis lengkap agar mudah dikembangkan ke depan.',
        },
      },
    },
  },
};
