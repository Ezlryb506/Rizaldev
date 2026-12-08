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
    eyebrow: 'TEKNOLOGI & ALUR KERJA AI',
    workflow: {
      title: 'Alur Kerja Rekayasa Berbantuan AI (6 Tahap)',
      description:
        'Proses terstruktur dari spesifikasi hingga produksi yang memadukan kejelasan PRD, pengawasan arsitektur manusia, dan otomasi coding agentic Antigravity.',
      list: [
        {
          key: 'specification',
          icon: 'Target',
          title: '1. Analisis Kebutuhan & Spesifikasi PRD',
          description:
            'Menerjemahkan kebutuhan operasional menjadi PRD yang jelas, kriteria penerimaan, skenario batas, dan kontrak data sebelum menulis kode.',
        },
        {
          key: 'architecture',
          icon: 'Layout',
          title: '2. Arsitektur Sistem & Basis Data',
          description:
            'Merancang skema relasional, batas API, izin akses berbasis peran, serta struktur UI aksesibel yang mudah dipelihara.',
        },
        {
          key: 'implementation',
          icon: 'Code2',
          title: '3. Implementasi Agentic dengan Antigravity',
          description:
            'Memanfaatkan Antigravity, Cursor, Windsurf, dan Copilot untuk membangun modul bertipe kuat, migrasi data, dan komponen UI sesuai spesifikasi.',
        },
        {
          key: 'review',
          icon: 'Wrench',
          title: '4. Tinjauan Kode & Refactoring Manusia',
          description:
            'Mengaudit setiap perubahan untuk keamanan, efisiensi query SQL, penanganan kasus tepi, semantik aksesibilitas, dan kerapian struktur kode.',
        },
        {
          key: 'verification',
          icon: 'SearchCheck',
          title: '5. Verifikasi Otomatis, QA & UAT',
          description:
            'Memastikan TypeScript strict, linting, build produksi, performa web, serta skenario UAT pengguna berjalan tuntas sebelum rilis.',
        },
        {
          key: 'handover',
          icon: 'BookOpen',
          title: '6. Deployment & Serah Terima Dokumentasi',
          description:
            'Meluncurkan aplikasi ke produksi melalui CI/CD bersama dokumentasi teknis dan panduan operasional agar mudah dirawat tim.',
        },
      ],
    },
    techStack: {
      title: 'Keahlian, Stack & Otomasi AI',
      description:
        'Kerangka kerja web full-stack, bahasa pemrograman inti, basis data relasional, praktik rekayasa enterprise, jaringan, serta otomasi coding AI.',
      actions: {
        viewWorkflow: 'Alur Kerja AI (6 Tahap)',
        viewTechStack: 'Stack Teknis',
      },
      categories: {
        frontend: 'Frontend & Antarmuka Web',
        backend: 'Backend & Integrasi',
        languages: 'Bahasa Pemrograman',
        database: 'Basis Data & Optimasi',
        ai: 'Otomasi Coding AI',
        engineering: 'Rekayasa & Pengiriman',
        infrastructure: 'Jaringan, Perangkat Keras & Office',
      },
      highlight: {
        title: 'Otomasi Coding AI Berbasis Spesifikasi dengan Antigravity',
        description:
          'Saya memadukan penyusunan PRD terstruktur, desain basis data relasional, dan pengujian UAT menyeluruh bersama alat coding agentic modern—termasuk Antigravity, Cursor, Windsurf, dan alur kerja LLM—agar fitur kompleks tersampaikan dengan rapi, terverifikasi, dan mudah dipelihara.',
      },
    },
  },
};
