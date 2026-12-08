import type { ExperienceTranslations, SupportedLanguage } from './types';

export const experienceTranslations: Record<
  SupportedLanguage,
  ExperienceTranslations
> = {
  en: {
    eyebrow: 'EXPERIENCE & EDUCATION',
    title: 'Enterprise Delivery & Academic Foundation',
    description:
      'Production software engineering experience across manufacturing operations at PT Denso Manufacturing Indonesia, grounded in a strong Computer Science & Informatics background.',
    internship: {
      role: 'Full Stack Developer (System Development)',
      company: 'PT Denso Manufacturing Indonesia',
      period: 'December 2025 – September 2026',
      location: 'Manufacturing Operations · Indonesia',
      summary:
        'Designed, developed, maintained, and tested internal web applications supporting Machinery, System Development, HR, QC & QP, and Warehouse divisions. Handled end-to-end delivery from requirement analysis, PRD authoring, and database design to query optimization, UAT execution, and bug resolution.',
      deliverablesTitle: '7 Production Systems & Engineering Deliverables',
      deliverables: [
        {
          id: 'workshop-work-order',
          name: 'Workshop Work Order Information System',
          section: 'Section Machinery',
          summary:
            'Built an end-to-end work order tracking system to manage workshop requests, task assignments, progress statuses, and maintenance records.',
          tags: ['Full-Stack Web', 'Database Design', 'Workflow Tracking'],
        },
        {
          id: 'machinery-quality-pass',
          name: 'Machinery Quality Pass',
          section: 'Section Machinery',
          summary:
            'Developed a digital quality inspection and pass verification module enabling structured sign-offs and auditable machinery readiness checks.',
          tags: ['Approval Flow', 'Inspection Logs', 'UAT'],
        },
        {
          id: 'machinery-document-handover',
          name: 'Machinery Document Handover',
          section: 'Section Machinery',
          summary:
            'Digitized technical document handover workflows between engineering and machinery teams with clear traceability and status tracking.',
          tags: ['Document Flow', 'Traceability', 'Access Control'],
        },
        {
          id: 'sd-form-device-bring',
          name: 'SD Form – Device Bring In & Bring Out',
          section: 'Section System Development',
          summary:
            'Implemented an internal digital request and authorization form for tracking devices entering and leaving company facilities.',
          tags: ['Internal Forms', 'Validation', 'Audit Trail'],
        },
        {
          id: 'sd-form-mutation',
          name: 'SD Form – Mutation Form',
          section: 'Section HR',
          summary:
            'Engineered an electronic employee mutation workflow streamlining multi-step HR approvals, data integrity checks, and reporting.',
          tags: ['HR Workflow', 'Multi-Stage Approval', 'SQL'],
        },
        {
          id: 'qc-qp-maintenance',
          name: 'Maintenance & Optimization: E-Doc Control, Suggestion System & Quality Audit',
          section: 'Section QC & QP',
          summary:
            'Maintained core quality applications and delivered SQL query optimization, defect fixes, and stability improvements across E-Doc Control, Suggestion System, and Quality Audit.',
          tags: ['Query Optimization', 'Bug Fixing', 'System Maintenance'],
        },
        {
          id: 'warehouse-stock-qa-uat',
          name: 'Warehouse Stock IN/OUT QA & UAT',
          section: 'Warehouse / QA',
          summary:
            'Executed structured Quality Assurance, test case verification, and User Acceptance Testing (UAT) for Warehouse Stock IN/OUT inventory workflows prior to release.',
          tags: ['QA Testing', 'UAT', 'Technical Documentation'],
        },
      ],
    },
    education: {
      label: 'ACADEMIC BACKGROUND',
      degree: 'S1 Teknik Informatika (Bachelor of Informatics Engineering)',
      institution: 'Universitas Bani Saleh',
      period: '2022 – 2026',
      gpaLabel: 'Cumulative GPA',
      gpaValue: '3.76 / 4.00',
      highlights: [
        'Focused on full-stack web engineering, relational database architecture, computer networks, and applied intelligent systems.',
        'Developed academic prototypes combining real-time Computer Vision (YOLO) attendance with web/database integration and ultrasonic IoT sensing.',
        'Completed industry-aligned credentials in Java programming (Oracle Academy) and network engineering (Cisco CCNAv7 & VSGA).',
      ],
    },
  },
  id: {
    eyebrow: 'PENGALAMAN & PENDIDIKAN',
    title: 'Pengalaman Sistem Enterprise & Latar Akademik',
    description:
      'Terjun langsung membangun dan merawat aplikasi web internal skala manufaktur di PT Denso Manufacturing Indonesia, ditopang fondasi kuat Teknik Informatika.',
    internship: {
      role: 'Full Stack Developer (System Development)',
      company: 'PT Denso Manufacturing Indonesia',
      period: 'Desember 2025 – September 2026',
      location: 'Operasional Manufaktur · Indonesia',
      summary:
        'Merancang, membangun, merawat, dan menguji aplikasi web internal untuk divisi Machinery, System Development, HR, QC & QP, hingga Warehouse. Terlibat penuh dari awal hingga rilis—mulai dari diskusi kebutuhan user, penulisan PRD, desain database, optimasi query SQL, sampai pengujian UAT dan perbaikan bug.',
      deliverablesTitle: '7 Sistem Internal yang Dikerjakan',
      deliverables: [
        {
          id: 'workshop-work-order',
          name: 'Workshop Work Order Information System',
          section: 'Section Machinery',
          summary:
            'Membangun sistem informasi work order workshop dari nol untuk mencatat permintaan perbaikan, pembagian tugas, pantauan progres, dan riwayat maintenance.',
          tags: ['Full-Stack Web', 'Desain Database', 'Workflow Tracking'],
        },
        {
          id: 'machinery-quality-pass',
          name: 'Machinery Quality Pass',
          section: 'Section Machinery',
          summary:
            'Membuat modul pengecekan dan persetujuan kualitas mesin secara digital agar proses sign-off lebih tertib dan riwayat inspeksi mudah diaudit.',
          tags: ['Alur Approval', 'Log Inspeksi', 'UAT'],
        },
        {
          id: 'machinery-document-handover',
          name: 'Machinery Document Handover',
          section: 'Section Machinery',
          summary:
            'Mendigitalkan proses serah terima dokumen teknis antara tim engineering dan machinery supaya status setiap dokumen selalu jelas dan terlacak.',
          tags: ['Alur Dokumen', 'Traceability', 'Kontrol Akses'],
        },
        {
          id: 'sd-form-device-bring',
          name: 'SD Form – Device Bring In & Bring Out',
          section: 'Section System Development',
          summary:
            'Menghadirkan formulir digital internal untuk pengajuan dan persetujuan keluar-masuk perangkat di area perusahaan secara rapi.',
          tags: ['Form Internal', 'Validasi Data', 'Audit Trail'],
        },
        {
          id: 'sd-form-mutation',
          name: 'SD Form – Mutation Form',
          section: 'Section HR',
          summary:
            'Merancang alur digital mutasi karyawan agar proses approval bertahap di tim HR berjalan lebih cepat, akurat, dan mudah direkap.',
          tags: ['Workflow HR', 'Approval Bertahap', 'SQL'],
        },
        {
          id: 'qc-qp-maintenance',
          name: 'Maintenance & Optimization: E-Doc Control, Suggestion System & Quality Audit',
          section: 'Section QC & QP',
          summary:
            'Merawat sistem mutu harian sekaligus mengoptimalkan query SQL, membereskan bug, dan meningkatkan kestabilan E-Doc Control, Suggestion System, dan Quality Audit.',
          tags: ['Optimasi Query', 'Bug Fixing', 'Maintenance Sistem'],
        },
        {
          id: 'warehouse-stock-qa-uat',
          name: 'Warehouse Stock IN/OUT QA & UAT',
          section: 'Warehouse / QA',
          summary:
            'Menjalankan pengujian QA terstruktur, pengecekan skenario uji, dan User Acceptance Testing (UAT) pada sistem stok masuk-keluar gudang sebelum tayang.',
          tags: ['QA Testing', 'UAT', 'Dokumentasi Teknis'],
        },
      ],
    },
    education: {
      label: 'PENDIDIKAN',
      degree: 'S1 Teknik Informatika',
      institution: 'Universitas Bani Saleh',
      period: '2022 – 2026',
      gpaLabel: 'IPK Kumulatif',
      gpaValue: '3.76 / 4.00',
      highlights: [
        'Fokus pada pengembangan web full-stack, perancangan database relasional, jaringan komputer, dan sistem cerdas terapan.',
        'Membangun proyek akademik absensi otomatis berbasis Computer Vision (YOLO) yang terhubung ke web/database serta prototipe sensor jarak IoT ultrasonik.',
        'Meraih sertifikasi resmi industri di pemrograman Java (Oracle Academy) dan jaringan komputer (Cisco CCNAv7 & VSGA).',
      ],
    },
  },
};
