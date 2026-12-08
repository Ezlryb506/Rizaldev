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
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Bootstrap',
    ],
    backend: [
      'PHP',
      'CodeIgniter 3',
      'Next.js App Router APIs',
      'RESTful APIs',
      'System Integration',
    ],
    languages: ['TypeScript', 'JavaScript', 'PHP', 'Java', 'Python', 'C++', 'SQL'],
    database: [
      'PostgreSQL',
      'Supabase',
      'MySQL',
      'Database Design',
      'Administration & Maintenance',
      'Query Optimization',
    ],
    ai: [
      'Antigravity',
      'Spec-to-Implementation Orchestration',
      'LLM Workflows',
      'GitHub Copilot',
      'Cursor',
      'Windsurf',
      'Prompt Engineering',
    ],
    engineering: [
      'Full-Stack Web Development',
      'PRD Authoring',
      'Technical Documentation',
      'Testing & UAT',
      'Bug Fixing',
      'Git & CI/CD (Vercel)',
    ],
    infrastructure: [
      'Switching, Routing & Wireless Networking',
      'IoT & Microcontrollers',
      'Computer Vision (YOLO)',
      'Microsoft Office Apps',
    ],
  },
  id: {
    frontend: [
      'Next.js',
      'React',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Bootstrap',
    ],
    backend: [
      'PHP',
      'CodeIgniter 3',
      'Next.js App Router API',
      'RESTful APIs',
      'Integrasi Sistem',
    ],
    languages: ['TypeScript', 'JavaScript', 'PHP', 'Java', 'Python', 'C++', 'SQL'],
    database: [
      'PostgreSQL',
      'Supabase',
      'MySQL',
      'Desain Basis Data',
      'Administrasi & Pemeliharaan',
      'Optimasi Query',
    ],
    ai: [
      'Antigravity',
      'Orkestrasi Spec-to-Implementation',
      'Alur Kerja LLM',
      'GitHub Copilot',
      'Cursor',
      'Windsurf',
      'Prompt Engineering',
    ],
    engineering: [
      'Full-Stack Web Development',
      'Penyusunan PRD',
      'Dokumentasi Teknis',
      'Pengujian & UAT',
      'Perbaikan Bug',
      'Git & CI/CD (Vercel)',
    ],
    infrastructure: [
      'Jaringan (Switching, Routing & Wireless)',
      'IoT & Mikrokontroler',
      'Computer Vision (YOLO)',
      'Microsoft Office Apps',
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
            'Use Antigravity, Cursor, Windsurf, and Copilot to scaffold typed modules, migrations, and UI components strictly against the specification.',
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
        backend: 'Backend & Integration',
        languages: 'Programming Languages',
        database: 'Databases & Optimization',
        ai: 'AI Coding Automation',
        engineering: 'Engineering & Delivery',
        infrastructure: 'Networking, Hardware & Office',
      },
      highlight: {
        title: 'Spec-Driven AI Coding Automation with Antigravity',
        description:
          'I pair structured PRD specifications, relational database design, and thorough UAT with modern agentic coding tools—including Antigravity, Cursor, Windsurf, and LLM workflows—so complex features move from requirement to verified, maintainable code without cutting engineering corners.',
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
            'Memakai Antigravity, Cursor, Windsurf, dan Copilot untuk membangun modul TypeScript, migrasi data, dan komponen UI sesuai spesifikasi.',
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
        backend: 'Backend & Integrasi',
        languages: 'Bahasa Pemrograman',
        database: 'Database & Optimasi',
        ai: 'AI Coding Automation',
        engineering: 'Engineering & Delivery',
        infrastructure: 'Jaringan, Hardware & Office',
      },
      highlight: {
        title: 'AI Coding Automation Berbasis Spesifikasi dengan Antigravity',
        description:
          'Saya menggabungkan PRD yang terukur, desain database relasional, dan pengujian UAT dengan alat coding AI modern seperti Antigravity, Cursor, Windsurf, dan workflow LLM—sehingga fitur kompleks selesai lebih cepat tanpa mengorbankan kualitas kode.',
      },
    },
  },
};
