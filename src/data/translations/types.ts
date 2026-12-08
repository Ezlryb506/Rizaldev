export type SupportedLanguage = 'en' | 'id';

export type ProjectCategoryKey =
  | 'enterprise'
  | 'computer-vision'
  | 'business-web'
  | 'web-app'
  | 'iot';

export interface NavTranslations {
  about: string;
  experience: string;
  projects: string;
  stack: string;
  credentials: string;
  services: string;
  contact: string;
}

export interface CoreTranslations {
  nav: NavTranslations;
  hero: {
    availabilityBadge: string;
    greeting: string;
    name: string;
    role: string;
    specialization: string;
    aiWorkflows: string;
    description: string;
    dossier: {
      label: string;
      status: string;
      domainsLabel: string;
      domains: readonly string[];
      stackLabel: string;
      stack: readonly string[];
      locationLabel: string;
      locationValue: string;
    };
    highlights: readonly {
      value: string;
      label: string;
    }[];
    cta: {
      primary: string;
      secondary: string;
      waMessage: string;
    };
  };
  footer: {
    brand: {
      tagline: string;
      description: string;
    };
    links: {
      quickLinks: string;
      services: string;
      contact: string;
    };
    servicesList: readonly string[];
    availability: string;
    copyright: string;
    builtWith: string;
    backToTop: string;
  };
}

export interface ExperienceDeliverable {
  id: string;
  name: string;
  section: string;
  summary: string;
  tags: readonly string[];
}

export interface ExperienceTranslations {
  eyebrow: string;
  title: string;
  description: string;
  internship: {
    role: string;
    company: string;
    period: string;
    location: string;
    summary: string;
    deliverablesTitle: string;
    deliverables: readonly ExperienceDeliverable[];
  };
  education: {
    label: string;
    degree: string;
    institution: string;
    period: string;
    gpaLabel: string;
    gpaValue: string;
    highlights: readonly string[];
  };
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  domain: 'java' | 'networking' | 'hardware';
}

export interface CredentialsTranslations {
  eyebrow: string;
  title: string;
  description: string;
  certificationsTitle: string;
  certifications: readonly CertificationItem[];
  languagesTitle: string;
  languages: readonly {
    name: string;
    level: string;
    detail: string;
  }[];
}

export interface ProjectBaseItem {
  key: string;
  image: string;
  liveUrl: string | null;
  githubUrl: string | null;
  photosUrl: string | null;
  categoryKey: ProjectCategoryKey;
  technologies: readonly string[];
  featured: boolean;
  organization?: string;
}

export interface ProjectLocalizedEntry {
  title: string;
  status: string;
  description: string;
  features: readonly string[];
}

export interface ProjectsTranslations {
  eyebrow: string;
  title: string;
  description: string;
  status: {
    enterprise: string;
    academic: string;
    live: string;
    completed: string;
    prototype: string;
  };
  categories: Record<ProjectCategoryKey, string>;
  features: string;
  filters: {
    title: string;
    searchPlaceholder: string;
    categoryLabel: string;
    allCategories: string;
    technologyLabel: string;
    clear: string;
    empty: string;
  };
  actions: {
    viewLive: string;
    code: string;
    viewPhotos: string;
  };
  tooltips: {
    notDeployed: string;
    photosUnavailable: string;
    privateOrOffline: string;
  };
  cta: {
    title: string;
    description: string;
    button: string;
  };
  back: {
    title: string;
    button: string;
  };
  list: Record<string, ProjectLocalizedEntry>;
  all: readonly ProjectBaseItem[];
}

export interface TechStackTranslations {
  eyebrow: string;
  workflow: {
    title: string;
    description: string;
    list: readonly {
      key: string;
      icon: string;
      title: string;
      description: string;
    }[];
  };
  techStack: {
    title: string;
    description: string;
    actions: {
      viewWorkflow: string;
      viewTechStack: string;
    };
    categories: {
      frontend: string;
      backend: string;
      languages: string;
      database: string;
      ai: string;
      engineering: string;
      infrastructure: string;
    };
    highlight: {
      title: string;
      description: string;
    };
  };
}

export interface ServicesTranslations {
  eyebrow: string;
  title: string;
  description: string;
  pageSubtitle: string;
  keywordChips: readonly string[];
  faqTitle: string;
  faqDescription: string;
  faqs: readonly { q: string; a: string }[];
  ctaBlock: {
    title: string;
    description: string;
    button: string;
  };
  list: Record<
    'webDev' | 'frontend' | 'integration' | 'consultation' | 'optimization' | 'designSystem',
    {
      title: string;
      description: string;
      features: readonly string[];
      scopeLabel: string;
      timeline: string;
    }
  >;
  advantages: {
    title: string;
    list: Record<
      'specDriven' | 'quality' | 'fullstack' | 'automation' | 'security' | 'maintainability',
      { title: string; description: string }
    >;
  };
}

export interface ContactTranslations {
  eyebrow: string;
  title: string;
  description: string;
  methods: {
    whatsapp: { title: string; description: string; action: string };
    email: { title: string; description: string; action: string };
  };
  details: {
    location: string;
    phone: string;
    email: string;
  };
  form: {
    title: string;
    description: string;
    fields: {
      name: string;
      email: string;
      company: string;
      budget: string;
      timeline: string;
      message: string;
    };
    placeholders: {
      name: string;
      email: string;
      company: string;
      budget: string;
      timeline: string;
      message: string;
    };
    actions: {
      send: string;
      sending: string;
      whatsapp: string;
      alternative: string;
      sendViaGmail: string;
    };
    success: { title: string; description: string };
    errors: {
      failedTitle: string;
      failedDescription: string;
      unexpectedTitle: string;
    };
  };
}

export interface FullTranslationSchema {
  core: CoreTranslations;
  experience: ExperienceTranslations;
  credentials: CredentialsTranslations;
  projects: ProjectsTranslations;
  techStack: TechStackTranslations;
  services: ServicesTranslations;
  contact: ContactTranslations;
}
