import type { SupportedLanguage, TechStackTranslations } from './types';

export type TechCategoryKey =
  keyof TechStackTranslations['techStack']['categories'];

export const techStackSkills: Record<
  SupportedLanguage,
  Record<TechCategoryKey, readonly string[]>
> = {
  en: {
    frontend: [
      'Next.js',
      'React',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Bootstrap',
      'HTML5 & CSS3',
    ],
    backend: [
      'PHP',
      'CodeIgniter 3',
      'Next.js API Routes',
      'RESTful APIs',
      'System Integration',
    ],
    database: [
      'Microsoft SQL Server',
      'PostgreSQL',
      'MySQL',
      'Supabase',
      'Database Design',
      'Query Optimization',
    ],
    ai: [
      'Antigravity',
      'Agentic Coding',
      'LLM Workflows',
      'Prompt Engineering',
    ],
    engineering: [
      'Git & CI/CD (Vercel)',
      'PRD Authoring',
      'Technical Docs',
      'Testing & UAT',
    ],
    infrastructure: [
      'Python',
      'Java',
      'C++',
      'Computer Vision (YOLO)',
      'IoT & Microcontrollers',
      'Networking',
    ],
  },
  id: {
    frontend: [
      'Next.js',
      'React',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Bootstrap',
      'HTML5 & CSS3',
    ],
    backend: [
      'PHP',
      'CodeIgniter 3',
      'Next.js API Routes',
      'RESTful APIs',
      'Integrasi Sistem',
    ],
    database: [
      'Microsoft SQL Server',
      'PostgreSQL',
      'MySQL',
      'Supabase',
      'Desain Basis Data',
      'Optimasi Query',
    ],
    ai: [
      'Antigravity',
      'Agentic Coding',
      'Alur Kerja LLM',
      'Prompt Engineering',
    ],
    engineering: [
      'Git & CI/CD (Vercel)',
      'Penyusunan PRD',
      'Dokumentasi Teknis',
      'Pengujian & UAT',
    ],
    infrastructure: [
      'Python',
      'Java',
      'C++',
      'Computer Vision (YOLO)',
      'IoT & Mikrokontroler',
      'Jaringan (Cisco)',
    ],
  },
};

export const techStackTranslations: Record<
  SupportedLanguage,
  TechStackTranslations
> = {
  en: {
    eyebrow: 'TECHNICAL STACK & AI WORKFLOW',
    workflow: {
      title: '6-Stage AI-Assisted Engineering Workflow',
      description:
        'A structured spec-to-production workflow combining PRD clarity, human architectural oversight, and Antigravity agentic coding automation.',
      list: [
        {
          key: 'specification',
          icon: 'Target',
          title: '1. Requirements & PRD Specification',
          description:
            'Translate business and operational goals into explicit PRDs, acceptance criteria, edge cases, and data contracts before writing code.',
        },
        {
          key: 'architecture',
          icon: 'Layout',
          title: '2. System & Database Architecture',
          description:
            'Design relational schemas, API boundaries, role permissions, and accessible UI structure aligned with maintainability and performance.',
        },
        {
          key: 'implementation',
          icon: 'Code2',
          title: '3. Antigravity & Agentic Implementation',
          description:
            'Use Antigravity agentic coding workflows to scaffold typed modules, database migrations, and UI components strictly against the specification.',
        },
        {
          key: 'review',
          icon: 'Wrench',
          title: '4. Human Review & Refactoring',
          description:
            'Audit every generated diff for security, SQL query efficiency, edge-case handling, accessibility semantics, and clean repository conventions.',
        },
        {
          key: 'verification',
          icon: 'SearchCheck',
          title: '5. Automated Checks, QA & UAT',
          description:
            'Validate TypeScript strictness, linting, production builds, Core Web Vitals, and stakeholder UAT test scripts prior to release.',
        },
        {
          key: 'handover',
          icon: 'BookOpen',
          title: '6. Deployment & Documentation Handover',
          description:
            'Ship to production with CI/CD, operational runbooks, technical documentation, and clear handover notes for ongoing team maintenance.',
        },
      ],
    },
    techStack: {
      title: 'Skills, Stack & AI Automation',
      description:
        'Full-stack web frameworks, core programming languages, relational databases, enterprise engineering practices, networking, and AI coding automation.',
      actions: {
        viewWorkflow: 'AI Workflow (6 Stages)',
        viewTechStack: 'Technical Stack',
      },
      categories: {
        frontend: 'Frontend & Web UI',
        backend: 'Backend & APIs',
        database: 'Databases',
        ai: 'AI & Automation',
        engineering: 'Engineering & Delivery',
        infrastructure: 'Systems, IoT & Other',
      },
      highlight: {
        title: 'Spec-Driven AI Coding Automation with Antigravity',
        description:
          'I pair structured PRD specifications, relational database design, and thorough UAT with Antigravity agentic coding workflows—so complex features move from requirement to verified, maintainable code without cutting engineering corners.',
      },
    },
  },
  id: {
    eyebrow: 'TEKNOLOGI & WORKFLOW AI',
    workflow: {
      title: 'Cara Kerja Berbasis AI (6 Tahap)',
      description:
        'Alur kerja rapi dari spesifikasi hingga rilis produksi—menggabungkan kejelasan PRD, kontrol arsitektur engineer, dan kecepatan otomasi Antigravity.',
      list: [
        {
          key: 'specification',
          icon: 'Target',
          title: '1. Analisis Kebutuhan & PRD',
          description:
            'Memetakan target bisnis ke dokumen PRD yang jelas, kriteria selesai, edge case, dan struktur data sebelum mulai coding.',
        },
        {
          key: 'architecture',
          icon: 'Layout',
          title: '2. Arsitektur Sistem & Database',
          description:
            'Menyusun skema relasional, kontrak API, pembagian hak akses, serta struktur UI yang cepat dan mudah dikembangkan.',
        },
        {
          key: 'implementation',
          icon: 'Code2',
          title: '3. Implementasi dengan Antigravity',
          description:
            'Memakai workflow agentic coding Antigravity untuk membangun modul terstruktur, migrasi database, dan komponen UI sesuai spesifikasi.',
        },
        {
          key: 'review',
          icon: 'Wrench',
          title: '4. Code Review & Refactoring',
          description:
            'Memeriksa langsung setiap perubahan kode untuk keamanan, kecepatan query SQL, penanganan error, aksesibilitas, dan kerapian struktur.',
        },
        {
          key: 'verification',
          icon: 'SearchCheck',
          title: '5. Automated Check, QA & UAT',
          description:
            'Memastikan TypeScript strict, lint, build produksi, Core Web Vitals, dan skenario UAT pengguna lolos tuntas sebelum rilis.',
        },
        {
          key: 'handover',
          icon: 'BookOpen',
          title: '6. Deployment & Serah Terima',
          description:
            'Merilis aplikasi lewat CI/CD lengkap dengan dokumentasi teknis dan panduan operasional agar mudah dirawat tim Anda.',
        },
      ],
    },
    techStack: {
      title: 'Stack Teknologi & Otomasi AI',
      description:
        'Framework web full-stack, bahasa pemrograman inti, database relasional, praktik engineering perusahaan, jaringan, hingga AI coding automation.',
      actions: {
        viewWorkflow: 'Workflow AI (6 Tahap)',
        viewTechStack: 'Stack Teknis',
      },
      categories: {
        frontend: 'Frontend & Web UI',
        backend: 'Backend & API',
        database: 'Database',
        ai: 'AI & Otomasi',
        engineering: 'Engineering & Delivery',
        infrastructure: 'Sistem, IoT & Lainnya',
      },
      highlight: {
        title: 'AI Coding Automation Berbasis Spesifikasi dengan Antigravity',
        description:
          'Saya menggabungkan PRD yang terukur, desain database relasional, dan pengujian UAT dengan workflow agentic coding Antigravity—sehingga fitur kompleks selesai lebih cepat tanpa mengorbankan kualitas kode.',
      },
    },
  },
};
