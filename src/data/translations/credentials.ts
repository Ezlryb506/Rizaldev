import type { CredentialsTranslations, SupportedLanguage } from './types';

export const credentialsTranslations: Record<
  SupportedLanguage,
  CredentialsTranslations
> = {
  en: {
    eyebrow: 'CREDENTIALS & LANGUAGES',
    title: 'Verified Certifications & Communication',
    description:
      'Formal training across Java software engineering, Cisco enterprise networking, IT hardware fundamentals, and national network administration competency.',
    certificationsTitle: 'Certifications (6)',
    certifications: [
      {
        id: 'oracle-java-programming',
        title: 'Java Programming',
        issuer: 'Oracle Academy',
        date: 'Sep 2026',
        domain: 'java',
      },
      {
        id: 'cisco-ccna-srwe',
        title: 'CCNAv7: Switching, Routing, and Wireless Essentials',
        issuer: 'Cisco Networking Academy',
        date: 'Sep 2024',
        domain: 'networking',
      },
      {
        id: 'oracle-java-fundamental',
        title: 'Java Fundamental',
        issuer: 'Oracle Academy',
        date: 'Aug 2024',
        domain: 'java',
      },
      {
        id: 'cisco-ccna-itn',
        title: 'CCNAv7: Introduction to Networks',
        issuer: 'Cisco Networking Academy',
        date: 'Mar 2024',
        domain: 'networking',
      },
      {
        id: 'vsga-jna',
        title: 'Junior Network Administrator',
        issuer: 'VSGA',
        date: 'Feb 2024 – Feb 2027',
        domain: 'networking',
      },
      {
        id: 'cisco-it-essentials',
        title: 'IT Essentials: PC Hardware and Software',
        issuer: 'Cisco Networking Academy',
        date: 'Mar 2023',
        domain: 'hardware',
      },
    ],
    languagesTitle: 'Languages',
    languages: [
      {
        name: 'Indonesian',
        level: 'Professional / Native',
        detail:
          'Fluent in stakeholder interviews, PRD authoring, UAT facilitation, and cross-department engineering communication.',
      },
      {
        name: 'English',
        level: 'Basic',
        detail:
          'Comfortable reading technical documentation, codebases, specifications, and collaborating in written workflows.',
      },
    ],
  },
  id: {
    eyebrow: 'SERTIFIKASI & BAHASA',
    title: 'Kredensial Terverifikasi & Bahasa',
    description:
      'Sertifikasi resmi di bidang rekayasa perangkat lunak Java, jaringan enterprise Cisco, dasar perangkat keras IT, serta kompetensi nasional administrasi jaringan.',
    certificationsTitle: 'Sertifikasi (6)',
    certifications: [
      {
        id: 'oracle-java-programming',
        title: 'Java Programming',
        issuer: 'Oracle Academy',
        date: 'Sep 2026',
        domain: 'java',
      },
      {
        id: 'cisco-ccna-srwe',
        title: 'CCNAv7: Switching, Routing, and Wireless Essentials',
        issuer: 'Cisco Networking Academy',
        date: 'Sep 2024',
        domain: 'networking',
      },
      {
        id: 'oracle-java-fundamental',
        title: 'Java Fundamental',
        issuer: 'Oracle Academy',
        date: 'Aug 2024',
        domain: 'java',
      },
      {
        id: 'cisco-ccna-itn',
        title: 'CCNAv7: Introduction to Networks',
        issuer: 'Cisco Networking Academy',
        date: 'Mar 2024',
        domain: 'networking',
      },
      {
        id: 'vsga-jna',
        title: 'Junior Network Administrator',
        issuer: 'VSGA',
        date: 'Feb 2024 – Feb 2027',
        domain: 'networking',
      },
      {
        id: 'cisco-it-essentials',
        title: 'IT Essentials: PC Hardware and Software',
        issuer: 'Cisco Networking Academy',
        date: 'Mar 2023',
        domain: 'hardware',
      },
    ],
    languagesTitle: 'Kemampuan Bahasa',
    languages: [
      {
        name: 'Bahasa Indonesia',
        level: 'Profesional / Penutur Asli',
        detail:
          'Fasih dalam wawancara kebutuhan pengguna, penyusunan PRD, fasilitasi UAT, dan komunikasi lintas departemen.',
      },
      {
        name: 'Bahasa Inggris',
        level: 'Dasar',
        detail:
          'Terbiasa membaca dokumentasi teknis, basis kode, spesifikasi sistem, serta berkomunikasi melalui tulisan teknis.',
      },
    ],
  },
};
