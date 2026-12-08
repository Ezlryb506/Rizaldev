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
    eyebrow: 'LAYANAN & KAPABILITAS',
    title: 'Pengembangan Web & Konsultasi Teknis',
    description:
      'Pengembangan aplikasi web terstruktur, digitalisasi sistem operasional internal, optimasi basis data, dan alur kerja rekayasa berbantuan AI sesuai kebutuhan nyata.',
    pageSubtitle:
      'Aplikasi web kustom berbasis Next.js/React, sistem internal perusahaan, integrasi API & basis data, serta alur kerja pengembangan AI berbasis spesifikasi.',
    keywordChips: [
      'Pembuatan Website Kustom',
      'Full-Stack Next.js',
      'PHP / CodeIgniter 3',
      'Desain Database & SQL',
      'Dokumentasi Teknis & UAT',
      'SEO & Performa Web',
      'Otomasi Coding AI',
      'Alur Kerja Antigravity',
    ],
    faqTitle: 'Pertanyaan Umum',
    faqDescription:
      'Jawaban ringkas seputar cakupan proyek, estimasi waktu, teknologi yang digunakan, optimasi SEO, dan penerapan alur kerja AI.',
    faqs: [
      {
        q: 'Berapa lama estimasi pengerjaan proyek web?',
        a: 'Landing page atau company profile terfokus umumnya memakan waktu 1–2 minggu. Aplikasi web full-stack kustom dan sistem alur kerja internal berkisar 2–6 minggu tergantung modul, peran pengguna, dan kompleksitas basis data.',
      },
      {
        q: 'Apakah optimasi SEO dan aksesibilitas sudah termasuk?',
        a: 'Ya. Setiap website publik dibangun dengan struktur HTML semantik, metadata lengkap, konfigurasi sitemap/robots, schema JSON-LD bila relevan, kontrol ramah keyboard, serta optimasi Core Web Vitals.',
      },
      {
        q: 'Bagaimana alat AI seperti Antigravity digunakan secara bertanggung jawab?',
        a: 'Proses selalu dimulai dari spesifikasi tertulis dan skema basis data. Antigravity dan alat LLM modern digunakan untuk mempercepat implementasi dan pengujian, lalu setiap perubahan diaudit langsung untuk keamanan dan kerapian kode.',
      },
      {
        q: 'Teknologi apa yang paling sering digunakan?',
        a: 'Utamanya Next.js, React, TypeScript, dan Tailwind CSS dengan PostgreSQL/Supabase untuk aplikasi web modern, serta PHP (CodeIgniter 3) dan MySQL untuk pengembangan maupun pemeliharaan sistem enterprise yang sudah berjalan.',
      },
    ],
    ctaBlock: {
      title: 'Butuh developer untuk proyek atau sistem berikutnya?',
      description:
        'Bagikan kebutuhan atau kendala alur kerja tim Anda. Saya siap membantu menyusun spesifikasi, arsitektur, dan rencana implementasi.',
      button: 'Diskusi via WhatsApp',
    },
    list: {
      webDev: {
        title: 'Aplikasi Web Kustom',
        description:
          'Aplikasi web end-to-end dan sistem internal bisnis dengan dashboard berbasis peran, skema database relasional yang rapi, serta dokumentasi UAT.',
        features: [
          'Next.js atau PHP (CodeIgniter 3)',
          'Hak akses & alur persetujuan berbasis peran',
          'Desain skema PostgreSQL / MySQL',
          'Dokumentasi PRD & UAT',
        ],
        scopeLabel: 'Cakupan: Full-Stack Delivery',
        timeline: '2–6 minggu',
      },
      frontend: {
        title: 'Frontend & Company Profile',
        description:
          'Landing page dan situs profil perusahaan yang cepat, responsif, menggunakan HTML semantik, komponen aksesibel, dan hierarki visual yang jelas.',
        features: [
          'UI responsif desktop & mobile',
          'SEO teknis & metadata terstruktur',
          'Dukungan dwibahasa (EN / ID)',
          'Kontrol interaktif yang aksesibel',
        ],
        scopeLabel: 'Cakupan: UI & SEO Build',
        timeline: '1–3 minggu',
      },
      integration: {
        title: 'Integrasi API, Database & Sistem',
        description:
          'Menghubungkan formulir web, basis data, dan layanan pihak ketiga menjadi alur operasional yang terintegrasi dengan validasi data yang kuat.',
        features: [
          'Integrasi RESTful API',
          'Optimasi query SQL',
          'Migrasi & sinkronisasi data',
          'Pemeliharaan sistem berjalan',
        ],
        scopeLabel: 'Cakupan: Backend & Data',
        timeline: '1–4 minggu',
      },
      consultation: {
        title: 'Otomasi Alur Kerja AI & Spesifikasi',
        description:
          'Pendampingan menyusun PRD, alur prompt, dan setup alat coding agentic seperti Antigravity agar tim pengembangan menghasilkan kode yang konsisten dan terverifikasi.',
        features: [
          'Desain alur kerja spec-to-code',
          'Setup Antigravity & agen IDE',
          'Daftar periksa verifikasi & review',
          'Serah terima dokumentasi tim',
        ],
        scopeLabel: 'Cakupan: Konsultasi & Setup',
        timeline: 'Fleksibel',
      },
      optimization: {
        title: 'Audit Performa, QA & SEO',
        description:
          'Mengidentifikasi query SQL lambat, pergeseran tata letak (CLS), celah aksesibilitas, dan hambatan Core Web Vitals pada aplikasi web yang sudah ada.',
        features: [
          'Perbaikan Core Web Vitals & CLS',
          'Tuning query basis data',
          'Skenario uji QA & perbaikan bug',
          'Audit structured data & metadata',
        ],
        scopeLabel: 'Cakupan: Audit & Perbaikan',
        timeline: '1–2 minggu',
      },
      designSystem: {
        title: 'Komponen UI & Design System',
        description:
          'Membangun sistem komponen Tailwind CSS dan TypeScript yang konsisten, aksesibel, mendukung tema terang/gelap, dan bebas kode CSS berlebihan.',
        features: [
          'Komponen antarmuka modular',
          'Token tema terang & gelap',
          'Kepatuhan kontras WCAG',
          'Dukungan prefers-reduced-motion',
        ],
        scopeLabel: 'Cakupan: Arsitektur Frontend',
        timeline: '1–3 minggu',
      },
    },
    advantages: {
      title: 'Prinsip Rekayasa',
      list: {
        specDriven: {
          title: 'Kejelasan Berbasis Spesifikasi',
          description:
            'Setiap pengerjaan dimulai dari kebutuhan yang jelas, kontrak data, dan kriteria penerimaan agar hasil sesuai target.',
        },
        quality: {
          title: 'Disiplin QA & UAT Produksi',
          description:
            'Pengalaman magang enterprise membiasakan penanganan kasus tepi, validasi ketat, dan uji penerimaan pengguna sebelum rilis.',
        },
        fullstack: {
          title: 'Kepemilikan Full-Stack',
          description:
            'Mulai dari tata letak antarmuka dan API TypeScript hingga skema basis data relasional serta deployment tetap selaras.',
        },
        automation: {
          title: 'Otomasi AI yang Terukur',
          description:
            'Antigravity dan alur kerja LLM memangkas pekerjaan repetitif sementara tinjauan arsitektur tetap dipegang penuh oleh engineer.',
        },
        security: {
          title: 'Kebersihan Keamanan & Privasi',
          description:
            'Validasi input, sanitasi output HTML, pembatasan peran akses, dan perlindungan data sensitif diterapkan sejak awal.',
        },
        maintainability: {
          title: 'Serah Terima yang Mudah Dirawat',
          description:
            'Kode TypeScript modular yang bersih, struktur folder jelas, dan dokumentasi teknis agar mudah dikembangkan tim Anda.',
        },
      },
    },
  },
};
