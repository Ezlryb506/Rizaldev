import type {
  ProjectBaseItem,
  ProjectsTranslations,
  SupportedLanguage,
} from './types';

const baseProjects: readonly ProjectBaseItem[] = [
  {
    key: 'cv-attendance',
    image: '/images/projects/cv-attendance.svg',
    liveUrl: null,
    githubUrl: null,
    photosUrl: null,
    categoryKey: 'computer-vision',
    technologies: ['Python', 'YOLO', 'Computer Vision', 'Web App', 'Database'],
    featured: true,
  },
  {
    key: 'abadiJaya',
    image: '/images/AbadiJaya.png',
    liveUrl: 'https://abadi-jaya.vercel.app/',
    githubUrl: 'https://github.com/Ezlryb506/abadi_jaya',
    photosUrl:
      'https://drive.google.com/drive/folders/1IqnxKZGqdWI-9srEZzk2KcCYjjQJuGaB?usp=sharing',
    categoryKey: 'business-web',
    technologies: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'SEO',
      'Vercel',
    ],
    featured: true,
  },
  {
    key: 'quicktix',
    image: '/images/QuickTix.png',
    liveUrl: null,
    githubUrl:
      'https://github.com/Ezlryb506/QuickTix_Website-Penjualan-Tiket-Event',
    photosUrl:
      'https://drive.google.com/drive/folders/1CDYdGV0R5JF8vtm4JINs9v7taNE7z7eo?usp=sharing',
    categoryKey: 'web-app',
    technologies: [
      'PHP',
      'CodeIgniter 3',
      'MySQL',
      'JavaScript',
      'Bootstrap',
      'Ajax',
      'jQuery',
    ],
    featured: true,
  },
  {
    key: 'iot-distance',
    image: '/images/projects/iot-distance.svg',
    liveUrl: null,
    githubUrl: null,
    photosUrl: null,
    categoryKey: 'iot',
    technologies: ['C++', 'IoT', 'Microcontroller', 'Ultrasonic Sensor'],
    featured: true,
  },
  {
    key: 'denso-work-order',
    image: '/images/projects/denso-enterprise.svg',
    liveUrl: null,
    githubUrl: null,
    photosUrl: null,
    categoryKey: 'enterprise',
    technologies: ['Full-Stack Web', 'PHP / CI3', 'Database Design', 'Workflow Tracking'],
    featured: true,
    organization: 'PT Denso · Section Machinery',
  },
  {
    key: 'denso-quality-pass',
    image: '/images/projects/denso-enterprise.svg',
    liveUrl: null,
    githubUrl: null,
    photosUrl: null,
    categoryKey: 'enterprise',
    technologies: ['Approval Flow', 'Inspection Logs', 'SQL', 'UAT'],
    featured: true,
    organization: 'PT Denso · Section Machinery',
  },
  {
    key: 'denso-doc-handover',
    image: '/images/projects/denso-enterprise.svg',
    liveUrl: null,
    githubUrl: null,
    photosUrl: null,
    categoryKey: 'enterprise',
    technologies: ['Document Flow', 'Traceability', 'Access Control'],
    featured: true,
    organization: 'PT Denso · Section Machinery',
  },
  {
    key: 'denso-device-bring',
    image: '/images/projects/denso-enterprise.svg',
    liveUrl: null,
    githubUrl: null,
    photosUrl: null,
    categoryKey: 'enterprise',
    technologies: ['Internal Forms', 'Validation', 'Audit Trail'],
    featured: true,
    organization: 'PT Denso · System Development',
  },
  {
    key: 'denso-mutation-form',
    image: '/images/projects/denso-enterprise.svg',
    liveUrl: null,
    githubUrl: null,
    photosUrl: null,
    categoryKey: 'enterprise',
    technologies: ['HR Workflow', 'Multi-Stage Approval', 'SQL'],
    featured: true,
    organization: 'PT Denso · Section HR',
  },
  {
    key: 'denso-qc-qp',
    image: '/images/projects/denso-enterprise.svg',
    liveUrl: null,
    githubUrl: null,
    photosUrl: null,
    categoryKey: 'enterprise',
    technologies: ['SQL Optimization', 'Bug Fixing', 'System Maintenance'],
    featured: true,
    organization: 'PT Denso · Section QC & QP',
  },
  {
    key: 'denso-warehouse-qa',
    image: '/images/projects/denso-enterprise.svg',
    liveUrl: null,
    githubUrl: null,
    photosUrl: null,
    categoryKey: 'enterprise',
    technologies: ['QA Testing', 'UAT', 'Inventory Workflow', 'Documentation'],
    featured: true,
    organization: 'PT Denso · Warehouse / QA',
  },
];

export const projectsTranslations: Record<
  SupportedLanguage,
  ProjectsTranslations
> = {
  en: {
    eyebrow: 'SELECTED PROJECTS',
    title: 'Engineering & Web Systems',
    description:
      'Academic, client, and full-stack projects spanning real-time Computer Vision, production Next.js & CodeIgniter 3 web applications, and ultrasonic IoT hardware.',
    status: {
      enterprise: 'Internal · PT Denso',
      academic: 'Academic Project',
      live: 'Live Production',
      completed: 'Completed',
      prototype: 'Hardware Prototype',
    },
    categories: {
      enterprise: 'Enterprise (PT Denso)',
      'computer-vision': 'AI & Computer Vision',
      'business-web': 'Business Website',
      'web-app': 'Web Application',
      iot: 'IoT & Hardware',
    },
    features: 'Key Engineering Highlights',
    filters: {
      title: 'Filter Projects',
      searchPlaceholder: 'Search projects, stack, or keywords...',
      categoryLabel: 'Category',
      allCategories: 'All Categories',
      technologyLabel: 'Technology',
      clear: 'Clear Filters',
      empty: 'No projects match the active filters.',
    },
    actions: {
      viewLive: 'View Live',
      code: 'Source Code',
      viewPhotos: 'Gallery',
    },
    tooltips: {
      notDeployed: 'Internal or offline deployment',
      photosUnavailable: 'Project screenshots are unavailable publicly',
      privateOrOffline: 'Academic / offline repository',
    },
    cta: {
      title: 'Explore the Full Project Archive',
      description:
        'Filter projects by category, technology stack, or domain across web, AI vision, and embedded systems.',
      button: 'Open Project Archive',
    },
    back: {
      title: 'Ready to return to the overview?',
      button: 'Back to Home',
    },
    list: {
      'cv-attendance': {
        title: 'Computer Vision Automatic Attendance',
        status: 'academic',
        description:
          'Real-time camera-based face detection and automated attendance system powered by YOLO, integrated directly with a web dashboard and relational database.',
        features: [
          'Real-time camera stream inference using YOLO object/face detection',
          'Automated check-in timestamping with duplicate-entry safeguards',
          'Direct integration between Python inference pipeline and web database',
          'Web-based attendance log review and exportable reporting',
        ],
      },
      abadiJaya: {
        title: 'Abadi Jaya – Company Profile & Product Catalog',
        status: 'live',
        description:
          'High-speed, SEO-optimized business website featuring a structured product catalog, admin & user dashboards, service review system, and Supabase storage.',
        features: [
          'Product catalog and service showcase with search and category filtering',
          'Role-aware admin & user dashboards for catalog and content updates',
          'Supabase PostgreSQL database and media storage integration',
          'Programmatic SEO metadata and continuous deployment on Vercel',
        ],
      },
      quicktix: {
        title: 'QuickTix – Event Ticketing Platform',
        status: 'completed',
        description:
          'Full-stack event ticketing application built with PHP and CodeIgniter 3 featuring role-based dashboards, encrypted QR tickets, and real-time event management.',
        features: [
          'Dedicated admin and attendee dashboards with role-based access control',
          'Encrypted QR code generation and printable e-ticket validation',
          'Dynamic event search, checkout workflow, and Ajax status updates',
          'Relational MySQL schema designed for CPanel production hosting',
        ],
      },
      'iot-distance': {
        title: 'IoT Distance Detector Prototype',
        status: 'prototype',
        description:
          'Microcontroller-based ultrasonic distance detection prototype engineered in C++ with real-time echo timing, threshold calibration, and serial telemetry.',
        features: [
          'HC-SR04 ultrasonic pulse timing and distance calculation in C++',
          'Noise filtering and threshold calibration for reliable measurements',
          'Real-time status indicators and serial diagnostic output',
          'Modular hardware wiring designed for embedded monitoring use cases',
        ],
      },
      'denso-work-order': {
        title: 'Workshop Work Order Information System',
        status: 'enterprise',
        description:
          'End-to-end internal work order platform built for PT Denso Section Machinery to manage workshop requests, task assignments, progress tracking, and maintenance history.',
        features: [
          'Structured work order request intake and technician assignment flow',
          'Real-time status tracking from submission to completion sign-off',
          'Relational database schema built for maintenance history auditing',
        ],
      },
      'denso-quality-pass': {
        title: 'Machinery Quality Pass',
        status: 'enterprise',
        description:
          'Digital quality inspection and pass verification module enabling structured sign-offs and auditable machinery readiness checks at PT Denso.',
        features: [
          'Multi-checkpoint digital quality pass verification workflow',
          'Auditable inspection logs with reviewer timestamps and status',
          'Validated end-to-end via stakeholder UAT prior to rollout',
        ],
      },
      'denso-doc-handover': {
        title: 'Machinery Document Handover',
        status: 'enterprise',
        description:
          'Digitized technical document handover system between engineering and machinery teams with clear status traceability and access control.',
        features: [
          'Traceable document handover log across engineering divisions',
          'Role-based access permissions and submission confirmation',
          'Reduced manual paper tracking errors during equipment transfers',
        ],
      },
      'denso-device-bring': {
        title: 'SD Form – Device Bring In & Bring Out',
        status: 'enterprise',
        description:
          'Internal digital request and authorization form for tracking company and vendor devices entering and leaving PT Denso facilities.',
        features: [
          'Standardized bring-in / bring-out request validation rules',
          'Digital authorization approval chain with complete audit trail',
          'Searchable device movement log for System Development & security',
        ],
      },
      'denso-mutation-form': {
        title: 'SD Form – Employee Mutation Workflow',
        status: 'enterprise',
        description:
          'Electronic HR employee mutation system streamlining multi-stage approvals, data integrity checks, and structured internal reporting.',
        features: [
          'Multi-stage HR approval routing with clear pending/approved states',
          'Strict SQL data integrity validation across employee records',
          'Exportable mutation records for HR administration',
        ],
      },
      'denso-qc-qp': {
        title: 'QC & QP Maintenance & SQL Optimization',
        status: 'enterprise',
        description:
          'Ongoing maintenance, SQL query tuning, and stability fixes across PT Denso E-Doc Control, Suggestion System, and Quality Audit applications.',
        features: [
          'SQL query optimization for faster reporting and lower DB load',
          'Root-cause defect resolution across 3 core quality applications',
          'Production stability improvements without disrupting daily ops',
        ],
      },
      'denso-warehouse-qa': {
        title: 'Warehouse Stock IN/OUT QA & UAT',
        status: 'enterprise',
        description:
          'Structured Quality Assurance, test-case verification, and User Acceptance Testing (UAT) for Warehouse Stock IN/OUT inventory workflows.',
        features: [
          'Comprehensive test cases covering stock-in, stock-out, and edge cases',
          'Stakeholder UAT coordination and defect tracking before release',
          'Clear technical test documentation for release sign-off',
        ],
      },
    },
    all: baseProjects,
  },
  id: {
    eyebrow: 'PROYEK PILIHAN',
    title: 'Studi Kasus Web, Enterprise, AI & IoT',
    description:
      'Gabungan 7 sistem internal produksi di PT Denso, website bisnis Next.js & CodeIgniter 3, Computer Vision YOLO, serta prototipe IoT—geser untuk menjelajah.',
    status: {
      enterprise: 'Internal · PT Denso',
      academic: 'Proyek Akademik',
      live: 'Sudah Live',
      completed: 'Selesai',
      prototype: 'Prototipe Hardware',
    },
    categories: {
      enterprise: 'Enterprise (PT Denso)',
      'computer-vision': 'AI & Computer Vision',
      'business-web': 'Website Bisnis',
      'web-app': 'Aplikasi Web',
      iot: 'IoT & Hardware',
    },
    features: 'Fitur & Teknis Utama',
    filters: {
      title: 'Filter Proyek',
      searchPlaceholder: 'Cari nama proyek, teknologi, atau kata kunci...',
      categoryLabel: 'Kategori',
      allCategories: 'Semua Kategori',
      technologyLabel: 'Teknologi',
      clear: 'Reset Filter',
      empty: 'Belum ada proyek yang cocok dengan filter ini.',
    },
    actions: {
      viewLive: 'Buka Website',
      code: 'Lihat Kode',
      viewPhotos: 'Galeri',
    },
    tooltips: {
      notDeployed: 'Sistem internal atau berjalan offline',
      photosUnavailable: 'Dokumentasi foto belum dipublikasikan',
      privateOrOffline: 'Repositori privat / offline',
    },
    cta: {
      title: 'Ingin Lihat Semua Proyek?',
      description:
        'Filter seluruh portofolio berdasarkan kategori atau stack teknologi—dari web full-stack, AI vision, hingga hardware IoT.',
      button: 'Buka Arsip Proyek',
    },
    back: {
      title: 'Sudah selesai melihat proyek?',
      button: 'Kembali ke Beranda',
    },
    list: {
      'cv-attendance': {
        title: 'Computer Vision Automatic Attendance',
        status: 'academic',
        description:
          'Sistem absensi otomatis berbasis deteksi wajah real-time dengan kamera dan YOLO yang langsung tercatat ke aplikasi web dan database.',
        features: [
          'Deteksi wajah/objek real-time lewat kamera menggunakan model YOLO',
          'Pencatatan jam hadir otomatis dengan pengecekan agar tidak dobel',
          'Integrasi langsung dari pipeline Python ke database aplikasi web',
          'Halaman rekap absensi berbasis web lengkap dengan ekspor laporan',
        ],
      },
      abadiJaya: {
        title: 'Abadi Jaya – Company Profile & Katalog Produk',
        status: 'live',
        description:
          'Website company profile yang cepat dan SEO-friendly dengan katalog produk, dashboard admin & pengguna, fitur ulasan layanan, serta backend Supabase.',
        features: [
          'Katalog produk dan profil layanan dengan pencarian serta filter kategori',
          'Dashboard admin & pengguna dengan hak akses terpisah',
          'Database PostgreSQL dan penyimpanan media terintegrasi di Supabase',
          'Struktur SEO rapi dan deployment otomatis di Vercel',
        ],
      },
      quicktix: {
        title: 'QuickTix – Platform Tiketing Event',
        status: 'completed',
        description:
          'Aplikasi pemesanan tiket event berbasis PHP & CodeIgniter 3 dengan dashboard terpisah, e-ticket QR terenkripsi, dan manajemen event real-time.',
        features: [
          'Dashboard khusus admin dan peserta dengan kontrol akses berbasis peran',
          'Generate QR code terenkripsi dan validasi e-ticket siap cetak',
          'Pencarian event cepat, alur checkout, dan update status via Ajax',
          'Skema MySQL relasional yang ringan untuk hosting CPanel',
        ],
      },
      'iot-distance': {
        title: 'IoT Distance Detector Prototype',
        status: 'prototype',
        description:
          'Prototipe pendeteksi jarak ultrasonik berbasis mikrokontroler (C++) dengan pembacaan pantulan real-time, kalibrasi batas jarak, dan output telemetri serial.',
        features: [
          'Pembacaan pulsa sensor ultrasonik HC-SR04 dan hitung jarak di C++',
          'Filter noise dan kalibrasi ambang batas agar hasil tetap stabil',
          'Indikator status real-time dan log diagnostik lewat serial monitor',
          'Rangkaian hardware modular yang mudah disesuaikan untuk monitoring',
        ],
      },
      'denso-work-order': {
        title: 'Workshop Work Order Information System',
        status: 'enterprise',
        description:
          'Sistem informasi work order workshop end-to-end di PT Denso (Section Machinery) untuk mencatat permintaan perbaikan, pembagian tugas, progres, dan riwayat maintenance.',
        features: [
          'Pencatatan permintaan work order dan penugasan teknisi terstruktur',
          'Pantauan status real-time dari pengajuan hingga selesai',
          'Skema database relasional untuk audit riwayat pemeliharaan mesin',
        ],
      },
      'denso-quality-pass': {
        title: 'Machinery Quality Pass',
        status: 'enterprise',
        description:
          'Modul verifikasi kelulusan kualitas mesin secara digital di PT Denso agar proses sign-off lebih tertib dan riwayat inspeksi mudah diaudit.',
        features: [
          'Alur pengecekan kelulusan kualitas mesin bertahap secara digital',
          'Log inspeksi lengkap dengan waktu dan penanggung jawab',
          'Terverifikasi melalui UAT bersama tim pengguna sebelum rilis',
        ],
      },
      'denso-doc-handover': {
        title: 'Machinery Document Handover',
        status: 'enterprise',
        description:
          'Digitalisasi proses serah terima dokumen teknis antara tim engineering dan machinery di PT Denso dengan pelacakan status yang jelas.',
        features: [
          'Riwayat serah terima dokumen lintas divisi yang selalu terlacak',
          'Kontrol akses berbasis peran dan konfirmasi penerimaan',
          'Mengurangi risiko selisih dokumen manual saat perpindahan aset',
        ],
      },
      'denso-device-bring': {
        title: 'SD Form – Device Bring In & Bring Out',
        status: 'enterprise',
        description:
          'Formulir digital internal untuk pengajuan dan otorisasi perangkat yang masuk maupun keluar area perusahaan di PT Denso.',
        features: [
          'Validasi otomatis data perangkat keluar-masuk area pabrik',
          'Rantai persetujuan digital dengan audit trail lengkap',
          'Riwayat pencarian cepat untuk tim System Development & keamanan',
        ],
      },
      'denso-mutation-form': {
        title: 'SD Form – Mutasi Karyawan (HR)',
        status: 'enterprise',
        description:
          'Sistem alur digital mutasi karyawan untuk menyederhanakan persetujuan bertahap tim HR, validasi integritas data, dan pelaporan internal.',
        features: [
          'Alur approval bertahap HR dengan status tunggu/disetujui yang jelas',
          'Validasi integritas data SQL lintas tabel karyawan',
          'Rekap data mutasi siap pakai untuk administrasi HR',
        ],
      },
      'denso-qc-qp': {
        title: 'Maintenance & Optimasi QC/QP Systems',
        status: 'enterprise',
        description:
          'Perawatan rutin, optimasi query SQL, dan perbaikan bug pada aplikasi E-Doc Control, Suggestion System, dan Quality Audit di PT Denso.',
        features: [
          'Tuning query SQL untuk mempercepat akses laporan dan meringankan DB',
          'Perbaikan bug langsung pada 3 aplikasi inti divisi mutu',
          'Peningkatan stabilitas produksi tanpa mengganggu operasional harian',
        ],
      },
      'denso-warehouse-qa': {
        title: 'Warehouse Stock IN/OUT QA & UAT',
        status: 'enterprise',
        description:
          'Pengujian Quality Assurance terstruktur, verifikasi skenario uji, dan User Acceptance Testing (UAT) pada sistem stok masuk-keluar gudang.',
        features: [
          'Penyusunan test case lengkap untuk stok masuk, keluar, dan edge case',
          'Koordinasi UAT bersama user gudang dan pelacakan perbaikan bug',
          'Dokumentasi hasil uji teknis untuk persetujuan rilis',
        ],
      },
    },
    all: baseProjects,
  },
};
