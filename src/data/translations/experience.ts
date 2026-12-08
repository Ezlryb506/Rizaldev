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
    title: 'Pengiriman Sistem Enterprise & Fondasi Akademik',
    description:
      'Pengalaman rekayasa perangkat lunak produksi untuk operasional manufaktur di PT Denso Manufacturing Indonesia, didukung fondasi kuat di bidang Teknik Informatika.',
    internship: {
      role: 'Full Stack Developer (System Development)',
      company: 'PT Denso Manufacturing Indonesia',
      period: 'Desember 2025 – September 2026',
      location: 'Operasional Manufaktur · Indonesia',
      summary:
        'Merancang, mengembangkan, memelihara, dan menguji aplikasi web internal untuk divisi Machinery, System Development, HR, QC & QP, serta Warehouse. Menangani alur kerja end-to-end mulai dari analisis kebutuhan, penyusunan PRD, perancangan database, optimasi query, hingga pengujian UAT dan perbaikan bug.',
      deliverablesTitle: '7 Sistem Produksi & Kontribusi Rekayasa',
      deliverables: [
        {
          id: 'workshop-work-order',
          name: 'Workshop Work Order Information System',
          section: 'Section Machinery',
          summary:
            'Membangun sistem informasi work order workshop end-to-end untuk mengelola permintaan pengerjaan, penugasan, pemantauan progres, dan riwayat pemeliharaan.',
          tags: ['Full-Stack Web', 'Desain Database', 'Pelacakan Alur Kerja'],
        },
        {
          id: 'machinery-quality-pass',
          name: 'Machinery Quality Pass',
          section: 'Section Machinery',
          summary:
            'Mengembangkan modul verifikasi kelulusan kualitas mesin secara digital dengan persetujuan terstruktur dan catatan inspeksi yang dapat diaudit.',
          tags: ['Alur Persetujuan', 'Log Inspeksi', 'UAT'],
        },
        {
          id: 'machinery-document-handover',
          name: 'Machinery Document Handover',
          section: 'Section Machinery',
          summary:
            'Mendigitalkan proses serah terima dokumen teknis antar tim engineering dan machinery dengan keterlacakan status yang jelas.',
          tags: ['Alur Dokumen', 'Traceability', 'Kontrol Akses'],
        },
        {
          id: 'sd-form-device-bring',
          name: 'SD Form – Device Bring In & Bring Out',
          section: 'Section System Development',
          summary:
            'Mengimplementasikan formulir digital internal untuk pengajuan dan otorisasi perangkat yang masuk dan keluar area perusahaan.',
          tags: ['Formulir Internal', 'Validasi Data', 'Audit Trail'],
        },
        {
          id: 'sd-form-mutation',
          name: 'SD Form – Mutation Form',
          section: 'Section HR',
          summary:
            'Membangun alur digital mutasi karyawan untuk menyederhanakan persetujuan bertahap HR, validasi integritas data, dan pelaporan.',
          tags: ['Alur Kerja HR', 'Persetujuan Bertahap', 'SQL'],
        },
        {
          id: 'qc-qp-maintenance',
          name: 'Maintenance & Optimization: E-Doc Control, Suggestion System & Quality Audit',
          section: 'Section QC & QP',
          summary:
            'Memelihara sistem mutu inti serta melakukan optimasi query SQL, perbaikan bug, dan peningkatan stabilitas pada E-Doc Control, Suggestion System, dan Quality Audit.',
          tags: ['Optimasi Query', 'Perbaikan Bug', 'Pemeliharaan Sistem'],
        },
        {
          id: 'warehouse-stock-qa-uat',
          name: 'Warehouse Stock IN/OUT QA & UAT',
          section: 'Warehouse / QA',
          summary:
            'Melaksanakan Quality Assurance terstruktur, verifikasi skenario uji, dan User Acceptance Testing (UAT) pada alur inventori Warehouse Stock IN/OUT sebelum rilis.',
          tags: ['Pengujian QA', 'UAT', 'Dokumentasi Teknis'],
        },
      ],
    },
    education: {
      label: 'LATAR BELAKANG AKADEMIK',
      degree: 'S1 Teknik Informatika',
      institution: 'Universitas Bani Saleh',
      period: '2022 – 2026',
      gpaLabel: 'IPK Kumulatif',
      gpaValue: '3.76 / 4.00',
      highlights: [
        'Berfokus pada rekayasa web full-stack, arsitektur basis data relasional, jaringan komputer, dan sistem cerdas terapan.',
        'Membangun prototipe akademik yang mengintegrasikan presensi Computer Vision (YOLO) real-time ke aplikasi web/database serta sensor jarak IoT ultrasonik.',
        'Menyelesaikan sertifikasi industri di bidang pemrograman Java (Oracle Academy) dan rekayasa jaringan (Cisco CCNAv7 & VSGA).',
      ],
    },
  },
};
