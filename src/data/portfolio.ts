export const PROFILE = {
  name: 'Akash Deshmukh',
  shortMark: 'AD',
  role: 'Software Engineer & Creative Technologist',
  headline: 'Building technology at the intersection of engineering and creativity.',
  intro:
    'Software engineer interested in data engineering, Android development, audio DSP, creative technology, and independent product development.',
  location: 'Pune, India',
  githubUrl: 'https://github.com/deshmukhakash1311-max',
  githubHandle: '@deshmukhakash1311-max',
  linkedinUrl: 'https://www.linkedin.com/in/akash-deshmukh-88205678/',
  linkedinLabel: 'linkedin.com/in/akash-deshmukh-88205678',
  email: 'deshmukh.akash@hotmail.com',
} as const;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Creative', href: '#creative' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
] as const;

export interface AboutPillar {
  index: string;
  title: string;
  accent: 'lime' | 'cyan';
  description: string;
  tags: string[];
}

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    index: '01',
    title: 'Data Engineering',
    accent: 'lime',
    description:
      'Building reliable data pipelines and analytical workflows with ETL architecture, PySpark, Python, and SQL.',
    tags: ['ETL', 'PySpark', 'Python', 'SQL'],
  },
  {
    index: '02',
    title: 'Android & Native DSP',
    accent: 'cyan',
    description:
      'Developing responsive Android applications in Kotlin alongside low-latency C++ engines for native audio processing and DSP.',
    tags: ['Kotlin', 'Android', 'C++', 'DSP'],
  },
  {
    index: '03',
    title: 'Independent Products',
    accent: 'lime',
    description:
      'Exploring software and product ideas end to end—from technical architecture and interactive interfaces to musical tools.',
    tags: ['Product Dev', 'Creative Tech', 'Systems'],
  },
];

export type ProjectArtworkKey =
  | 'sculptr'
  | 'grainwave'
  | 'quantforge'
  | 'smrti'
  | 'neontracker'
  | 'f6';

export interface ProjectItem {
  id: ProjectArtworkKey;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tags: string[];
  linkUrl: string;
  linkLabel: string;
  isDirectRepo: boolean;
  accent: 'lime' | 'cyan';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sculptr',
    title: 'SCULPTR',
    category: 'Musical Instrument · Android',
    description:
      'Android-based musical instrument and sampler focused on audio synthesis, granular processing, and tactile sound design.',
    highlights: ['Audio synthesis & sampling', 'Granular processing & sound design'],
    tags: ['Kotlin', 'C++', 'Android', 'DSP'],
    linkUrl: PROFILE.githubUrl,
    linkLabel: 'GitHub Profile',
    isDirectRepo: false,
    accent: 'lime',
  },
  {
    id: 'grainwave',
    title: 'Grainwave',
    category: 'Granular Synthesizer · Android',
    description:
      'Granular synthesis Android application pairing a native C++ audio engine with an interactive, performance-oriented music interface.',
    highlights: ['Native audio engine', 'Interactive music interface'],
    tags: ['Kotlin', 'C++', 'Granular DSP', 'Android'],
    linkUrl: 'https://github.com/deshmukhakash1311-max/grainwave',
    linkLabel: 'View Repository',
    isDirectRepo: true,
    accent: 'cyan',
  },
  {
    id: 'quantforge',
    title: 'QuantForge',
    category: 'Quantitative Research',
    description:
      'Quantitative research platform built for exploring and analyzing NIFTY 50 and BANK NIFTY market data with Python.',
    highlights: ['NIFTY 50 & BANK NIFTY research', 'Python & data analysis'],
    tags: ['Python', 'Data Analysis', 'Market Research'],
    linkUrl: PROFILE.githubUrl,
    linkLabel: 'GitHub Profile',
    isDirectRepo: false,
    accent: 'lime',
  },
  {
    id: 'smrti',
    title: 'Smrti',
    category: 'Knowledge Management',
    description:
      'Personal knowledge management and Second Brain project designed for capturing, connecting, and revisiting ideas over time.',
    highlights: ['Second Brain workflow', 'Structured personal knowledge'],
    tags: ['PKM', 'Second Brain', 'Software'],
    linkUrl: PROFILE.githubUrl,
    linkLabel: 'GitHub Profile',
    isDirectRepo: false,
    accent: 'cyan',
  },
  {
    id: 'neontracker',
    title: 'NeonTracker',
    category: 'Music Production Tool',
    description:
      'Music production and arrangement tool built around focused pattern workflows and creative electronic sequencing.',
    highlights: ['Arrangement workflow', 'Pattern-based music tool'],
    tags: ['Music Tech', 'Sequencing', 'Creative Tool'],
    linkUrl: PROFILE.githubUrl,
    linkLabel: 'GitHub Profile',
    isDirectRepo: false,
    accent: 'lime',
  },
  {
    id: 'f6',
    title: 'F6 FM Engine',
    category: 'Audio Synthesis · DSP',
    description:
      'FM synthesis engine development exploring operator modulation, harmonic shaping, and expressive digital sound generation.',
    highlights: ['FM synthesis architecture', 'Real-time DSP exploration'],
    tags: ['FM Synthesis', 'Audio DSP', 'Sound Design'],
    linkUrl: PROFILE.githubUrl,
    linkLabel: 'GitHub Profile',
    isDirectRepo: false,
    accent: 'cyan',
  },
];

export interface CreativeItem {
  code: string;
  title: string;
  description: string;
  accent: 'lime' | 'cyan';
}

export const CREATIVE_INTERESTS: CreativeItem[] = [
  {
    code: 'HW-01',
    title: 'Roland SP-404MKII',
    description:
      'Hands-on sampling, resampling, performance effects, and tactile beat-making workflows outside the screen.',
    accent: 'lime',
  },
  {
    code: 'SD-02',
    title: 'Sampling & Sound Design',
    description:
      'Transforming textures, field recordings, and raw source material into expressive sonic palettes.',
    accent: 'cyan',
  },
  {
    code: 'GR-03',
    title: 'Granular Synthesis',
    description:
      'Sculpting evolving clouds, micro-loops, and atmospheric motion from tiny slices of audio.',
    accent: 'lime',
  },
  {
    code: 'SY-04',
    title: 'Synthesizers & Electronic Music',
    description:
      'Exploring synthesis paradigms, modulation routing, rhythm, and electronic music production.',
    accent: 'cyan',
  },
  {
    code: 'CT-05',
    title: 'Creative Technology',
    description:
      'Blending code, interaction design, and signal processing to build expressive tools for makers and musicians.',
    accent: 'lime',
  },
  {
    code: 'EX-06',
    title: 'Hardware & Software Experiments',
    description:
      'Connecting dedicated music hardware ideas with native mobile instruments and custom DSP prototypes.',
    accent: 'cyan',
  },
];

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'lime' | 'cyan';
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'data',
    title: 'Data Engineering',
    subtitle: 'Pipelines, processing & analytics',
    accent: 'lime',
    items: ['Python', 'PySpark', 'SQL', 'ETL', 'Spark'],
  },
  {
    id: 'app',
    title: 'Application Development',
    subtitle: 'Mobile interfaces & native systems',
    accent: 'cyan',
    items: ['Kotlin', 'Android', 'Jetpack Compose', 'C++'],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Collaboration, containers & cloud data',
    accent: 'lime',
    items: ['Git', 'GitHub', 'Docker', 'Databricks'],
  },
  {
    id: 'creative',
    title: 'Creative Technology',
    subtitle: 'Audio engineering & sonic craft',
    accent: 'cyan',
    items: ['DSP', 'Granular Synthesis', 'Sampling', 'Sound Design'],
  },
];
