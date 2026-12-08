import type { ContactTranslations, SupportedLanguage } from './types';

export const contactTranslations: Record<
  SupportedLanguage,
  ContactTranslations
> = {
  en: {
    eyebrow: 'CONTACT & INQUIRY',
    title: "Let's Discuss Your Role or Project",
    description:
      'Open to Full-Stack / Systems Engineering opportunities as well as freelance web development and AI workflow consulting. Reach out via the form below, email, or WhatsApp.',
    methods: {
      whatsapp: {
        title: 'WhatsApp Consultation',
        description: 'Direct chat for quick scope checks and scheduling',
        action: 'Chat on WhatsApp',
      },
      email: {
        title: 'Email Discussion',
        description: 'Best for detailed specs, job descriptions, or RFPs',
        action: 'Compose Email',
      },
    },
    details: {
      location: 'Based in Indonesia, Available Worldwide',
      phone: '+62 888 0963 5936',
      email: 'arijalwinangun@gmail.com',
    },
    form: {
      title: 'Send a Direct Message',
      description:
        'Share your project requirements, role details, or timeline and I will respond within 24 hours.',
      fields: {
        name: 'Full Name *',
        email: 'Email Address *',
        company: 'Company / Organization',
        budget: 'Estimated Budget (Optional)',
        timeline: 'Target Timeline',
        message: 'Project or Role Details *',
      },
      placeholders: {
        name: 'Your full name',
        email: 'you@company.com',
        company: 'Company or team name',
        budget: 'e.g., Custom / To be discussed',
        timeline: 'e.g., 2–4 weeks, Full-time onboarding, Flexible',
        message:
          'Briefly describe the problem, system requirements, or role scope you would like to discuss...',
      },
      actions: {
        send: 'Send Message',
        sending: 'Sending...',
        whatsapp: 'Send via WhatsApp',
        alternative: 'or',
        sendViaGmail: 'Send via Gmail',
      },
      success: {
        title: 'Message sent successfully',
        description:
          'Thank you for reaching out. I will review your note and reply within 24 hours.',
      },
      errors: {
        failedTitle: 'Failed to send message',
        failedDescription: 'Please try again shortly or use WhatsApp/Email directly.',
        unexpectedTitle: 'Unexpected error occurred',
      },
    },
  },
  id: {
    eyebrow: 'KONTAK & KOLABORASI',
    title: 'Diskusikan Peluang Kerja atau Proyek Anda',
    description:
      'Terbuka untuk peluang karier Full-Stack / Systems Engineering maupun proyek pengembangan web freelance dan otomasi alur kerja AI. Hubungi melalui formulir, email, atau WhatsApp.',
    methods: {
      whatsapp: {
        title: 'Konsultasi WhatsApp',
        description: 'Komunikasi langsung untuk diskusi cepat & penjadwalan',
        action: 'Chat via WhatsApp',
      },
      email: {
        title: 'Diskusi Email',
        description: 'Ideal untuk detail spesifikasi, tawaran kerja, atau proposal',
        action: 'Tulis Email',
      },
    },
    details: {
      location: 'Berbasis di Indonesia, Tersedia di Seluruh Dunia',
      phone: '+62 888 0963 5936',
      email: 'arijalwinangun@gmail.com',
    },
    form: {
      title: 'Kirim Pesan Langsung',
      description:
        'Bagikan kebutuhan proyek, informasi posisi kerja, atau target waktu Anda—saya akan merespons dalam 24 jam.',
      fields: {
        name: 'Nama Lengkap *',
        email: 'Alamat Email *',
        company: 'Perusahaan / Organisasi',
        budget: 'Estimasi Anggaran (Opsional)',
        timeline: 'Target Waktu',
        message: 'Detail Proyek atau Peran *',
      },
      placeholders: {
        name: 'Nama lengkap Anda',
        email: 'nama@perusahaan.com',
        company: 'Nama perusahaan atau tim',
        budget: 'Mis. Kustom / Didiskusikan bersama',
        timeline: 'Mis. 2–4 minggu, Rekrutmen full-time, Fleksibel',
        message:
          'Jelaskan secara singkat masalah yang ingin diselesaikan, kebutuhan sistem, atau cakupan peran...',
      },
      actions: {
        send: 'Kirim Pesan',
        sending: 'Mengirim...',
        whatsapp: 'Kirim via WhatsApp',
        alternative: 'atau',
        sendViaGmail: 'Kirim via Gmail',
      },
      success: {
        title: 'Pesan berhasil dikirim',
        description:
          'Terima kasih telah menghubungi saya. Saya akan meninjau pesan Anda dan membalas dalam 24 jam.',
      },
      errors: {
        failedTitle: 'Gagal mengirim pesan',
        failedDescription: 'Silakan coba beberapa saat lagi atau hubungi langsung via WhatsApp/Email.',
        unexpectedTitle: 'Terjadi kesalahan tak terduga',
      },
    },
  },
};
