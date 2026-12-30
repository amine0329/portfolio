export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  status: 'Live';
  category: string;
  year: string;
  role: string;
  client: string;
  summary: string;
  overview: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  palette: {
    bg: string;
    accent: string;
    secondary: string;
    ink: string;
  };
  artworkType: 'khatwa' | 'portfolio';
}

export interface ServiceItem {
  index: string;
  title: string;
  tags: string[];
  description: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  institution: string;
  note: string;
}

export interface TestimonialItem {
  initials: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  sampleLabel: string;
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  badge?: string;
  highlighted?: boolean;
  priceLabel: string;
  features: string[];
  ctaText: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: 'MAF',
  fullName: 'Mohamed Amine Fakir',
  heroHeadline: "Hey, I’m Mohamed Amine Fakir",
  heroSubtitle:
    'Computer Science Engineering Student & Web Developer. Building full-stack web applications and installable PWAs with React, TypeScript, and Supabase.',
  heroMicroLabel: 'FULL-STACK WEB DEVELOPER · COMPUTER SCIENCE ENGINEERING',
  email: 'aminefakir308@gmail.com',
  githubUrl: 'https://github.com/amine0329',
  linkedinUrl: 'https://www.linkedin.com/in/amine-fakir-1441b3395/',
  portfolioLiveUrl: 'https://portfolio-amine-9ea4.vercel.app',
  availability: 'Open to Internships & Collaborations',
  location: 'Casablanca, Morocco',
};

export const CHARACTER_QUIPS = [
  'Building full-stack PWAs with React & Supabase!',
  'psst… try the Coffee Rush game below!',
  'TypeScript strict mode = zero surprises.',
  'EMSI CS Engineering · Casablanca.',
  'Check out Khatwa — multi-horizon goal PWA!',
  'Dark or Light mode? Toggle in the header!',
];

export const STACK_MARQUEE = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Supabase',
  'PostgreSQL',
  'Vite',
  'PWA',
  'Vercel',
  'Git / GitHub',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'khatwa',
    index: '01',
    title: 'Khatwa — Multi-Horizon Goal & Execution PWA',
    status: 'Live',
    category: 'Full-Stack Productivity PWA',
    year: '2026',
    role: 'Full-Stack Developer',
    client: 'Flagship Production Build',
    summary:
      'Full-stack productivity web app and installable PWA that bridges 5-to-10-year visions down to annual, monthly, weekly, and daily tasks using a Just-in-Time planning engine.',
    overview:
      'Khatwa connects long-term life visions to daily execution without overwhelming the user. It combines a hierarchical goal cascade, smart task rollover, a 4-step interactive onboarding wizard, and daily streak tracking—backed by Supabase authentication and PostgreSQL Row Level Security (RLS).',
    highlights: [
      'Hierarchical Goal Engine with Auto-Progress Cascade & Smart Rollover',
      '4-Step Interactive Onboarding Wizard & Daily Streak Tracking',
      'Full-Stack Auth & PostgreSQL Database protected with Row Level Security (RLS)',
      'Installable Progressive Web App (PWA) built via collaborative Git workflow',
    ],
    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Vite',
      'PWA',
      'Vercel',
    ],
    liveUrl: 'https://khatwa-dun.vercel.app',
    githubUrl: 'https://github.com/amine0329/khatwa',
    palette: {
      bg: '#14171D',
      accent: '#FF5A36',
      secondary: '#34D399',
      ink: '#F7F5F0',
    },
    artworkType: 'khatwa',
  },
  {
    id: 'personal-portfolio',
    index: '02',
    title: 'Personal Portfolio',
    status: 'Live',
    category: 'Interactive Developer Portfolio',
    year: '2026',
    role: 'Designer & Full-Stack Developer',
    client: 'Personal Brand',
    summary:
      'Minimalist responsive developer portfolio built with modern web technologies and deployed on Vercel.',
    overview:
      'An interactive character-driven developer portfolio featuring real-time cursor-tracking SVG animation, persistent Light & Dark mode theming, Web Audio API synthesized sound effects, and a playable 30-second Canvas mini-game.',
    highlights: [
      'Interactive SVG mascot with smooth cursor-tracking eyes & confetti reactions',
      'Persistent Light / Dark / System theme switcher with zero-flash load',
      'Web Audio API sound synthesizer with global SOUND ON / OFF toggle',
      'Playable 30-second Coffee Rush HTML5 Canvas mini-game',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite', 'Vercel'],
    liveUrl: 'https://portfolio-amine-9ea4.vercel.app',
    githubUrl: 'https://github.com/amine0329',
    palette: {
      bg: '#1B1E26',
      accent: '#FF5A36',
      secondary: '#38BDF8',
      ink: '#F5F5F7',
    },
    artworkType: 'portfolio',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Full-Stack Web Apps',
    tags: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
    description:
      'End-to-end web applications with type-safe frontends, auth, and Row Level Security.',
  },
  {
    index: '02',
    title: 'Installable PWAs',
    tags: ['Offline-ready', 'Vite', 'Fast UI', 'Vercel'],
    description:
      'App-like Progressive Web Apps engineered for speed, mobile installability, and reliability.',
  },
  {
    index: '03',
    title: 'Frontend & UI Systems',
    tags: ['Tailwind CSS', 'Responsive layouts', 'Dark/Light themes'],
    description:
      'Clean, accessible component libraries with thoughtful Light & Dark theme systems.',
  },
  {
    index: '04',
    title: 'Interactive Prototypes',
    tags: ['Animations', 'Micro-interactions', 'WebGL/Canvas'],
    description:
      'Playful Framer Motion choreography, custom SVG rigs, and interactive Canvas experiences.',
  },
  {
    index: '05',
    title: 'Git Workflows & Collaboration',
    tags: ['Modular architecture', 'Code reviews', 'Deployment'],
    description:
      'Structured branching, clean PR reviews, and automated CI/CD deployment to Vercel.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2026 — PRESENT',
    role: 'Computer Science Engineering Student (Informatique)',
    institution: 'EMSI (Anfa Campus, Casablanca)',
    note: 'Pursuing engineering studies in computer science, software architecture, and full-stack web development.',
  },
  {
    period: '2026',
    role: 'Baccalauréat (15/20)',
    institution: 'Lycée Imam Ghazali',
    note: 'Graduated with strong foundations in mathematics, logic, and scientific problem solving.',
  },
  {
    period: '2026',
    role: 'Foundational C & Unix Shell Training',
    institution: '42/1337 Piscine-style modules (Shell00, C00–C03)',
    note: 'Hands-on systems programming covering Unix shell scripting, pointers, memory, and algorithmic rigor.',
  },
];

export const SKILLS = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Supabase',
  'PostgreSQL',
  'Vite',
  'PWA',
  'Vercel',
  'Git / GitHub',
  'C Programming',
];

export const LANGUAGES = ['Arabic', 'French', 'English'];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    initials: 'YK',
    name: 'Youssef K.',
    role: 'Full-Stack Collaborator',
    company: 'Khatwa Sprint',
    sampleLabel: 'Sample Collaborator Feedback',
    quote:
      'Amine structured our Supabase RLS policies and React goal cascade cleanly so the whole team could ship features fast without merge conflicts.',
  },
  {
    initials: 'SB',
    name: 'Salma B.',
    role: 'Product Design Peer',
    company: 'EMSI Tech Club',
    sampleLabel: 'Sample Collaborator Feedback',
    quote:
      'He sweats the micro-interactions—from responsive PWA install flows to dark mode contrast—while keeping the TypeScript codebase super readable.',
  },
  {
    initials: 'MR',
    name: 'Mehdi R.',
    role: 'Engineering Mentor',
    company: 'Peer Code Review',
    sampleLabel: 'Sample Collaborator Feedback',
    quote:
      'Strong fundamentals from C and Unix shell carry straight into his web work: clean Git commits, modular components, and zero-fluff execution.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'per-day',
    name: 'Per Day',
    tagline: 'Focused sprints for landing pages & features',
    priceLabel: 'Ask for price',
    features: [
      'Fixed number of concepts',
      'Fixed revisions',
      'Fixed price guarantee',
    ],
    ctaText: 'Book now',
  },
  {
    id: 'per-month',
    name: 'Per Month',
    tagline: 'Dedicated creative & engineering partner',
    badge: 'POPULAR',
    highlighted: true,
    priceLabel: 'Ask for price',
    features: [
      'Unlimited concepts',
      'Unlimited revisions',
      'Pause anytime',
    ],
    ctaText: 'Book now',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What services do you offer?',
    answer:
      'I build full-stack web applications, installable PWAs, responsive React + TypeScript UI systems with Dark/Light themes, and interactive prototypes.',
  },
  {
    question: 'Are you open to internships and collaborations?',
    answer:
      'Yes! I am actively open to software/web development internships, creative engineering collaborations, and exciting full-stack projects.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'A focused portfolio or interactive landing page typically takes 1–2 weeks. Full-stack web apps and PWAs with auth and database schemas usually take 3–6 weeks.',
  },
  {
    question: 'Which tools and stack do you use?',
    answer:
      'My core stack is React, TypeScript, Tailwind CSS, Vite, Supabase, PostgreSQL, PWA APIs, Vercel for deployment, and Git / GitHub for collaboration.',
  },
  {
    question: 'Do you provide ongoing support and PWA updates?',
    answer:
      'Yes—through the Per Month plan or ongoing collaboration, I handle feature iterations, database updates, performance tuning, and PWA maintenance.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Use the contact form below to share your project or internship details, or email me directly at aminefakir308@gmail.com.',
  },
];
