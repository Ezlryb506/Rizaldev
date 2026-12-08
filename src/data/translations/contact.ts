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
    title: 'Mari Diskusikan Proyek atau Peluang Kerja',
    description:
      'Sedang mencari Full-Stack Developer untuk tim Anda atau butuh bantuan membangun aplikasi web? Hubungi saya lewat formulir di bawah, email, atau WhatsApp.',
    methods: {
      whatsapp: {
        title: 'Chat WhatsApp',
        description: 'Respons cepat untuk diskusi awal & atur jadwal',
        action: 'Chat via WhatsApp',
      },
      email: {
        title: 'Kirim Email',
        description: 'Cocok untuk kirim detail spesifikasi, job desc, atau proposal',
        action: 'Tulis Email',
      },
    },
    details: {
      location: 'Berbasis di Indonesia · Siap Kerja Remote Global',
      phone: '+62 888 0963 5936',
      email: 'arijalwinangun@gmail.com',
    },
    form: {
      title: 'Kirim Pesan Langsung',
      description:
        'Ceritakan singkat kebutuhan proyek, lowongan, atau target waktu Anda—saya usahakan membalas dalam 24 jam.',
      fields: {
        name: 'Nama Lengkap *',
        email: 'Alamat Email *',
        company: 'Perusahaan / Organisasi',
        budget: 'Estimasi Anggaran (Opsional)',
        timeline: 'Target Waktu',
        message: 'Ceritakan Kebutuhan Anda *',
      },
      placeholders: {
        name: 'Nama lengkap Anda',
        email: 'nama@perusahaan.com',
        company: 'Nama perusahaan atau tim',
        budget: 'Mis. Kustom / Bisa didiskusikan',
        timeline: 'Mis. 2–4 minggu, Full-time, Fleksibel',
        message:
          'Ceritakan singkat masalah yang ingin diatasi, fitur yang dibutuhkan, atau detail posisi yang ditawarkan...',
      },
      actions: {
        send: 'Kirim Pesan',
        sending: 'Mengirim...',
        whatsapp: 'Kirim via WhatsApp',
        alternative: 'atau',
        sendViaGmail: 'Kirim via Gmail',
      },
      success: {
        title: 'Pesan terkirim',
        description:
          'Terima kasih sudah menghubungi. Pesan Anda sudah masuk dan akan saya balas maksimal dalam 24 jam.',
      },
      errors: {
        failedTitle: 'Pesan belum berhasil dikirim',
        failedDescription: 'Silakan coba sebentar lagi atau hubungi langsung lewat WhatsApp/Email.',
        unexpectedTitle: 'Terjadi kendala tak terduga',
      },
    },
  },
};
