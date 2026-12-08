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
      academic: 'Academic Project',
      live: 'Live Production',
      completed: 'Completed',
      prototype: 'Hardware Prototype',
    },
    categories: {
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
    },
    all: baseProjects,
  },
  id: {
    eyebrow: 'PROYEK PILIHAN',
    title: 'Rekayasa Sistem & Aplikasi Web',
    description:
      'Kumpulan proyek akademik, klien, dan full-stack yang mencakup Computer Vision real-time, aplikasi web Next.js & CodeIgniter 3, serta prototipe IoT ultrasonik.',
    status: {
      academic: 'Proyek Akademik',
      live: 'Live Produksi',
      completed: 'Selesai',
      prototype: 'Prototipe Hardware',
    },
    categories: {
      'computer-vision': 'AI & Computer Vision',
      'business-web': 'Website Bisnis',
      'web-app': 'Aplikasi Web',
      iot: 'IoT & Perangkat Keras',
    },
    features: 'Sorotan Rekayasa Utama',
    filters: {
      title: 'Filter Proyek',
      searchPlaceholder: 'Cari proyek, teknologi, atau kata kunci...',
      categoryLabel: 'Kategori',
      allCategories: 'Semua Kategori',
      technologyLabel: 'Teknologi',
      clear: 'Reset Filter',
      empty: 'Tidak ada proyek yang sesuai dengan filter aktif.',
    },
    actions: {
      viewLive: 'Lihat Live',
      code: 'Kode Sumber',
      viewPhotos: 'Galeri',
    },
    tooltips: {
      notDeployed: 'Deployment internal atau offline',
      photosUnavailable: 'Dokumentasi foto belum tersedia secara publik',
      privateOrOffline: 'Repositori akademik / offline',
    },
    cta: {
      title: 'Jelajahi Arsip Proyek Lengkap',
      description:
        'Saring proyek berdasarkan kategori atau teknologi lintas pengembangan web, AI vision, dan sistem tertanam.',
      button: 'Buka Arsip Proyek',
    },
    back: {
      title: 'Sudah selesai meninjau proyek?',
      button: 'Kembali ke Beranda',
    },
    list: {
      'cv-attendance': {
        title: 'Computer Vision Automatic Attendance',
        status: 'academic',
        description:
          'Sistem presensi otomatis berbasis deteksi wajah real-time menggunakan kamera dan YOLO, terintegrasi langsung dengan aplikasi web dan basis data.',
        features: [
          'Inferensi kamera real-time menggunakan deteksi wajah/objek YOLO',
          'Pencatatan waktu kehadiran otomatis dengan validasi duplikasi',
          'Integrasi langsung antara pipeline Python dan database aplikasi web',
          'Tinjauan log presensi berbasis web dan ekspor laporan terstruktur',
        ],
      },
      abadiJaya: {
        title: 'Abadi Jaya – Company Profile & Katalog Produk',
        status: 'live',
        description:
          'Website profil perusahaan yang cepat dan ramah SEO dengan katalog produk terstruktur, dashboard admin & pengguna, sistem ulasan layanan, serta penyimpanan Supabase.',
        features: [
          'Katalog produk dan profil layanan dengan pencarian serta filter kategori',
          'Dashboard admin & pengguna berbasis peran untuk pengelolaan konten',
          'Integrasi basis data PostgreSQL dan penyimpanan media di Supabase',
          'Metadata SEO terstruktur dan deployment berkelanjutan di Vercel',
        ],
      },
      quicktix: {
        title: 'QuickTix – Platform Tiketing Event',
        status: 'completed',
        description:
          'Aplikasi pemesanan tiket event full-stack berbasis PHP dan CodeIgniter 3 dengan dashboard berbasis peran, QR ticket terenkripsi, dan manajemen event real-time.',
        features: [
          'Dashboard admin dan peserta terpisah dengan kontrol akses berbasis peran',
          'Pembuatan QR code terenkripsi dan validasi cetak e-ticket',
          'Pencarian event dinamis, alur checkout, dan pembaruan status via Ajax',
          'Skema relasional MySQL yang dioptimalkan untuk hosting produksi CPanel',
        ],
      },
      'iot-distance': {
        title: 'IoT Distance Detector Prototype',
        status: 'prototype',
        description:
          'Prototipe detektor jarak ultrasonik berbasis mikrokontroler dalam C++ dengan pembacaan waktu pantul real-time, kalibrasi ambang batas, dan telemetri serial.',
        features: [
          'Pengukuran durasi pulsa sensor ultrasonik HC-SR04 dan kalkulasi jarak C++',
          'Penyaringan derau dan kalibrasi ambang jarak untuk pembacaan stabil',
          'Indikator status real-time dan keluaran diagnostik serial',
          'Rangkaian perangkat keras modular untuk skenario pemantauan tertanam',
        ],
      },
    },
    all: baseProjects,
  },
};
