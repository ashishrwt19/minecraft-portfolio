import type { McMaterial } from '../utils/mcMaterials';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  company: string;
  year: string;
  role: string;
  category: 'Product & Mobile' | 'Enterprise Web' | 'Full-Stack Web' | 'Frontend & Mobile';
  stack: string[];
  summary: string;
  highlights: string[];
  url?: string;
  material: McMaterial;
  accentColor: string;
  featured?: boolean;
}

export interface ExperienceItem {
  chapter: string;
  biomeStratum: string;
  depthY: string;
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
  highlights: string[];
  stack: string[];
  material: McMaterial;
  oreColor: string;
  isCurrent?: boolean;
}

export interface SkillGroup {
  index: string;
  domain: string;
  tagline: string;
  material: McMaterial;
  accentColor: string;
  skills: string[];
}

export interface BiomeDefinition {
  id: string;
  slot: number;
  name: string;
  subtitle: string;
  sectionTitle: string;
  coords: { x: number; y: number; z: number };
  skyTop: string;
  skyBottom: string;
  fogColor: string;
  accent: string;
  surfaceMaterial: McMaterial;
  foliageMaterial: McMaterial;
  stoneMaterial: McMaterial;
  advancementTitle: string;
  advancementDesc: string;
}

export const BIOMES: BiomeDefinition[] = [
  {
    id: 'spawn',
    slot: 1,
    name: 'Overworld Plains',
    subtitle: 'WORLD SPAWN · OVERVIEW',
    sectionTitle: 'Spawn Point',
    coords: { x: 0, y: 64, z: 0 },
    skyTop: '#5b9eff',
    skyBottom: '#b8dcff',
    fogColor: '#98c7ff',
    accent: '#5ee84b',
    surfaceMaterial: 'grass',
    foliageMaterial: 'leaves',
    stoneMaterial: 'cobblestone',
    advancementTitle: 'Spawned Into The World!',
    advancementDesc: 'Arrived at Ashish Rawat’s Overworld Plains.',
  },
  {
    id: 'forest',
    slot: 2,
    name: 'Oak Library Village',
    subtitle: 'BIOME 02 · ORIGIN & EDUCATION',
    sectionTitle: 'About & Lore',
    coords: { x: 42, y: 68, z: -38 },
    skyTop: '#4e91e8',
    skyBottom: '#a7d9b8',
    fogColor: '#8dc4a5',
    accent: '#f5d24c',
    surfaceMaterial: 'dirt',
    foliageMaterial: 'wheat',
    stoneMaterial: 'bookshelf',
    advancementTitle: 'Getting Wood & Wisdom',
    advancementDesc: 'Explored the Oak Library & Education archives.',
  },
  {
    id: 'caverns',
    slot: 3,
    name: 'Deepslate Diamond Caverns',
    subtitle: 'BIOME 03 · CAREER CHRONICLE',
    sectionTitle: 'Experience',
    coords: { x: 18, y: -54, z: -78 },
    skyTop: '#101522',
    skyBottom: '#1f283d',
    fogColor: '#161c2b',
    accent: '#4aedd9',
    surfaceMaterial: 'gravel',
    foliageMaterial: 'moss',
    stoneMaterial: 'diamond_ore',
    advancementTitle: 'Diamonds!',
    advancementDesc: 'Descended to Y = -54 to mine Ashish’s career strata.',
  },
  {
    id: 'jungle',
    slot: 4,
    name: 'Lush Crafting Stronghold',
    subtitle: 'BIOME 04 · SKILLS & ARSENAL',
    sectionTitle: 'Tech Stack',
    coords: { x: -24, y: 58, z: -118 },
    skyTop: '#1d4d3e',
    skyBottom: '#357853',
    fogColor: '#255c44',
    accent: '#37eb7a',
    surfaceMaterial: 'moss',
    foliageMaterial: 'leaves',
    stoneMaterial: 'crafting_table',
    advancementTitle: 'Benchmarking',
    advancementDesc: 'Opened the Crafting Stronghold & Skill Inventory.',
  },
  {
    id: 'nether',
    slot: 5,
    name: 'The Nether Fortress',
    subtitle: 'BIOME 05 · SHIPPED PRODUCTS',
    sectionTitle: 'Projects',
    coords: { x: 666, y: 42, z: -158 },
    skyTop: '#2b090c',
    skyBottom: '#691818',
    fogColor: '#451012',
    accent: '#ff6f3c',
    surfaceMaterial: 'soulsand',
    foliageMaterial: 'wart',
    stoneMaterial: 'nether_bricks',
    advancementTitle: 'We Need to Go Deeper',
    advancementDesc: 'Entered the Nether Fortress of shipped production work.',
  },
  {
    id: 'end',
    slot: 6,
    name: 'The End Citadel',
    subtitle: 'BIOME 06 · BEACON & CONTACT',
    sectionTitle: 'Contact',
    coords: { x: 0, y: 80, z: -198 },
    skyTop: '#0b0714',
    skyBottom: '#1f1236',
    fogColor: '#150c26',
    accent: '#d07dff',
    surfaceMaterial: 'end_stone',
    foliageMaterial: 'chorus',
    stoneMaterial: 'beacon',
    advancementTitle: 'Free The End',
    advancementDesc: 'Reached the Emerald Beacon at the End Citadel.',
  },
];

export const SPLASH_TEXTS = [
  '100% Breakable Blocks!',
  'Polyglot Builder!',
  'Artist of the Year!',
  'Lead Engineer + PO!',
  'Shift+Click = Creative Break!',
  'Crafted with Three.js!',
];

export const CRAFTING_RECIPES = [
  {
    id: 'kpifire-suite',
    output: 'KPIFire Platform & Mobile',
    badge: 'Product + Full-Stack',
    description: 'Angular + Node.js + Expo/React Native + AI Workflows + DevOps.',
    grid: [
      'Angular', 'AI', 'Node.js',
      'Expo', 'PO', 'React Native',
      'TypeScript', 'DevOps', 'UX',
    ],
  },
  {
    id: 'enterprise-core',
    output: 'Enterprise Strategy Engine',
    badge: 'Vision Navigation · ActionStrategy',
    description: 'Modular Angular scorecards powered by resilient .NET / C# APIs & SQL.',
    grid: [
      'Angular', 'TS', 'RxJS',
      '.NET', 'C#', 'REST',
      'SQL', 'Auth', 'CI/CD',
    ],
  },
  {
    id: 'polyglot-web',
    output: 'Polyglot Web Ecosystem',
    badge: 'Rails · Nuxt 3 · Next.js',
    description: 'LinkScout (Rails), GrowSkills (Nuxt 3 + Zoom), and JustWines (Next.js).',
    grid: [
      'Rails', 'Vue 3', 'Nuxt 3',
      'React', 'Next.js', 'Tailwind',
      'Postgres', 'Zoom SDK', 'Kotlin',
    ],
  },
];

export const PROFILE = {
  name: 'Ashish Rawat',
  monogram: 'AR',
  role: 'Associate Lead Engineer & Product Owner',
  company: 'Appricus IT Solutions',
  location: 'Faridabad, Haryana, India',
  email: 'ashishrwt19@gmail.com',
  phone: '+91 8826002325',
  phoneHref: 'tel:+918826002325',
  socials: [
    { label: 'GitHub', href: 'https://github.com/ashishrwt19' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ashish-rawat-48301b114/' },
  ],
  hero: {
    eyebrow: 'ASSOCIATE LEAD ENGINEER · MODULE PRODUCT OWNER · POLYGLOT BUILDER',
    headlineTop: 'ASHISH',
    headlineBottom: 'RAWAT',
    italicTagline: 'Engineering polyglot systems — shaped with an artist’s eye.',
    summary:
      'Building enterprise web platforms, cross-platform mobile apps, and AI-era product workflows across Angular, Node.js, .NET, Ruby on Rails, and React Native at Appricus IT Solutions.',
  },
  about: {
    heading: 'From ink sketchbooks to full-stack production architecture.',
    paragraphs: [
      'Before writing my first line of code, I was sketching in monochrome — earning “Artist of the Year” in school and obsessing over composition, contrast, and structure. That same visual discipline now guides how I architect interfaces, lead engineering modules, and shape product decisions.',
      'Since 2023 at Appricus IT Solutions, I progressed from Software Developer to Associate Lead Engineer — shipping production systems across Angular, Node.js, .NET, Ruby on Rails, Expo/React Native, and DevOps pipelines. With the rise of AI, my craft evolved further into hybrid Product Ownership: owning core modules end-to-end inside platforms like KPIFire, from product strategy to shipped code.',
    ],
    metrics: [
      { value: '05+', label: 'Years Engineering', material: 'diamond_ore' as McMaterial },
      { value: '06+', label: 'Languages & Stacks', material: 'emerald_ore' as McMaterial },
      { value: 'Lead + PO', label: 'Module Ownership', material: 'gold_ore' as McMaterial },
      { value: 'Web · Mobile', label: 'Full-Lifecycle Delivery', material: 'grass' as McMaterial },
    ],
  },
  projects: [
    {
      id: 'kpifire',
      index: '01',
      title: 'KPIFire Platform & Mobile',
      subtitle: 'Strategy Execution, Continuous Improvement & Mobile Suite',
      company: 'Appricus IT Solutions',
      year: '2023 — Present',
      role: 'Associate Lead Engineer & Module Product Owner',
      category: 'Product & Mobile',
      stack: ['Angular', 'Node.js', 'Expo', 'React Native', 'AI Workflows', 'DevOps'],
      summary:
        'Enterprise strategy execution and Lean/Six Sigma project management platform serving global operational teams across web and mobile.',
      highlights: [
        'Serving as both Associate Lead Engineer and Module Product Owner — owning roadmap scoping, UX trade-offs, and technical architecture for key application modules.',
        'Engineered full-stack features across the Angular web platform and Node.js backend services.',
        'Built and shipped capabilities on the KPIFire mobile application using Expo and React Native.',
        'Integrated AI-assisted development and product workflows to accelerate iteration speed while maintaining high architectural rigor.',
      ],
      url: 'https://www.kpifire.com',
      material: 'obsidian',
      accentColor: '#ff7a3d',
      featured: true,
    },
    {
      id: 'vision-navigation',
      index: '02',
      title: 'Professional Growth Systems',
      subtitle: 'Vision Navigation® Strategic Alignment Platform',
      company: 'Appricus IT Solutions',
      year: '2023 — 2025',
      role: 'Full-Stack Engineer',
      category: 'Enterprise Web',
      stack: ['Angular', '.NET', 'C#', 'TypeScript', 'SQL'],
      summary:
        'Comprehensive organizational planning and Vision Navigation software helping leadership teams align goals, KPIs, and long-term transformation.',
      highlights: [
        'Developed modular Angular frontend interfaces for complex strategic planning hierarchies and scorecards.',
        'Contributed across the .NET backend layer, building resilient APIs and business logic for multi-tenant enterprise clients.',
        'Improved UI responsiveness and maintainability across legacy and modern feature views.',
      ],
      url: 'https://strategy.professionalgrowthsystems.com/Strategy/Login',
      material: 'nether_bricks',
      accentColor: '#f5b841',
      featured: true,
    },
    {
      id: 'actionstrategy',
      index: '03',
      title: 'ActionStrategy',
      subtitle: 'Executive Strategy & Execution Workbench',
      company: 'Appricus IT Solutions',
      year: '2023 — 2025',
      role: 'Full-Stack Engineer',
      category: 'Enterprise Web',
      stack: ['Angular', '.NET', 'TypeScript', 'REST APIs'],
      summary:
        'Structured strategic management software translating executive plans into measurable initiatives, accountability tracking, and real-time progress reporting.',
      highlights: [
        'Engineered interactive dashboard modules and reporting workflows in Angular backed by .NET services.',
        'Collaborated directly with product stakeholders to streamline complex execution workflows into clean, actionable interfaces.',
      ],
      url: 'https://actionstrategy.org',
      material: 'glowstone',
      accentColor: '#ffda66',
      featured: true,
    },
    {
      id: 'linkscout',
      index: '04',
      title: 'LinkScout.com',
      subtitle: 'Full-Stack Web Platform in Ruby on Rails',
      company: 'Appricus IT Solutions',
      year: '2023 — 2024',
      role: 'Full-Stack Developer',
      category: 'Full-Stack Web',
      stack: ['Ruby on Rails', 'PostgreSQL', 'JavaScript', 'HTML/CSS', 'DevOps'],
      summary:
        'Production web application engineered with Ruby on Rails — expanding polyglot fluency across MVC conventions, background processing, and rapid product delivery.',
      highlights: [
        'Built and maintained full-stack features end-to-end in Ruby on Rails.',
        'Adapted rapidly to Ruby idioms, ActiveRecord data modeling, and production deployment pipelines.',
      ],
      url: 'https://linkscout.com',
      material: 'wart',
      accentColor: '#ff4d4d',
      featured: true,
    },
    {
      id: 'growskills',
      index: '05',
      title: 'GrowSkills Ecosystem',
      subtitle: 'Web Portal, Live Console & Admin Suite',
      company: 'Vamani Overseas Pvt. Ltd.',
      year: '2022 — 2023',
      role: 'Sole Frontend Developer',
      category: 'Frontend & Mobile',
      stack: ['Nuxt 3', 'Nuxt.js', 'Vue.js', 'Zoom SDK', 'Zoho Chat', 'Bootstrap'],
      summary:
        'Three-application learning ecosystem — public web experience, live interactive console with Zoom integration, and a comprehensive Nuxt 3 admin panel.',
      highlights: [
        'Architected and delivered all three frontend applications as sole frontend developer while mentoring junior trainees.',
        'Integrated live Zoom sessions, Zoho Chat support, authentication flows, and responsive course management dashboards.',
      ],
      material: 'soulsand',
      accentColor: '#4be8b0',
    },
    {
      id: 'justwines-mobile',
      index: '06',
      title: 'JustWines CRM & Native Android',
      subtitle: 'Next.js Commerce Suite · Big Bliss & IPC Kotlin Apps',
      company: 'Vamani Overseas & Independent',
      year: '2021 — 2023',
      role: 'Frontend & Android Developer',
      category: 'Frontend & Mobile',
      stack: ['Next.js', 'React', 'Material UI', 'Tailwind', 'Kotlin', 'Retrofit'],
      summary:
        'Modern React/Next.js e-commerce and internal CRM tooling alongside native Android applications (Big Bliss & bilingual IPC legal reference app).',
      highlights: [
        'Delivered JustWines storefront (React) and JustWines CRM (Next.js, Material UI, Tailwind).',
        'Built native Kotlin Android apps leveraging Retrofit, OkHTTP, Glide, and clean RecyclerView architectures.',
      ],
      url: 'https://justwines.com.au/',
      material: 'netherrack',
      accentColor: '#f27999',
    },
  ] as ProjectItem[],
  experience: [
    {
      chapter: 'CH. 01',
      biomeStratum: 'Diamond & Emerald Vein',
      depthY: 'Y = -58',
      period: '2025 — PRESENT',
      role: 'Associate Lead Engineer & Module Product Owner',
      company: 'Appricus IT Solutions',
      location: 'India',
      isCurrent: true,
      description:
        'Promoted to Associate Lead Engineer, bridging technical leadership and hands-on Product Ownership in the AI era. Owning critical product modules within KPIFire while guiding architecture, code quality, and DevOps delivery.',
      highlights: [
        'Module Product Owner for core KPIFire capabilities — aligning business goals, UX design, and engineering execution.',
        'Leading cross-stack feature delivery spanning Angular, Node.js, and the Expo / React Native mobile app.',
        'Leveraging AI-augmented workflows for rapid prototyping, spec refinement, and engineering velocity.',
      ],
      stack: ['Product Ownership', 'Angular', 'Node.js', 'Expo / React Native', 'AI Workflows', 'DevOps'],
      material: 'diamond_ore',
      oreColor: '#4aedd9',
    },
    {
      chapter: 'CH. 02',
      biomeStratum: 'Gold & Redstone Seam',
      depthY: 'Y = -32',
      period: '2023 — 2025',
      role: 'Software Developer',
      company: 'Appricus IT Solutions',
      location: 'India',
      description:
        'Engineered diverse production software products across multiple languages and ecosystems — rapidly ramping across Ruby on Rails, .NET, Angular, Node.js, and React Native.',
      highlights: [
        'Shipped production work across LinkScout.com (Ruby on Rails), Professional Growth Systems / Vision Navigation (Angular & .NET), ActionStrategy (Angular & .NET), and KPIFire (Angular & Node.js).',
        'Contributed to KPIFire mobile application development with React Native & Expo.',
        'Gained hands-on DevOps experience supporting deployments, build pipelines, and production reliability.',
      ],
      stack: ['Ruby on Rails', 'Angular', '.NET', 'Node.js', 'React Native', 'DevOps'],
      material: 'gold_ore',
      oreColor: '#fcee4b',
    },
    {
      chapter: 'CH. 03',
      biomeStratum: 'Iron Ore Cavern',
      depthY: 'Y = 16',
      period: '2022 — 2023',
      role: 'Jr. Software Developer & Development Trainee',
      company: 'Vamani Overseas Pvt. Ltd.',
      location: 'Faridabad, India',
      description:
        'Started as a Development Trainee and rapidly stepped up as the sole frontend developer across multiple production web products while mentoring incoming trainees.',
      highlights: [
        'Built GrowSkills, GrowSkills Console, and GrowSkills Admin Panel with Vue.js, Nuxt.js, and Nuxt 3.',
        'Delivered JustWines and JustWines CRM using React, Next.js, Material UI, and Tailwind CSS.',
      ],
      stack: ['Nuxt 3', 'Vue.js', 'React', 'Next.js', 'Tailwind CSS', 'Material UI'],
      material: 'iron_ore',
      oreColor: '#e0b89c',
    },
    {
      chapter: 'CH. 04',
      biomeStratum: 'Surface Stone Quarry',
      depthY: 'Y = 48',
      period: '2021',
      role: 'Trainee Associate Engineer',
      company: 'Imicreation IT Services Pvt. Ltd.',
      location: 'India',
      description:
        'Laid the professional foundation of my web engineering career — mastering semantic HTML5, modern CSS architecture, and core JavaScript.',
      highlights: [
        'Built responsive web interfaces and honed UI precision from the ground up.',
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript'],
      material: 'cobblestone',
      oreColor: '#b5b5b5',
    },
  ] as ExperienceItem[],
  education: [
    {
      period: '2017 — 2021',
      degree: 'B.Tech in Information Technology',
      institution: 'Guru Jambheshwar University of Science & Technology (GJUST)',
      note: 'Core member of the Web Development Team for the Training & Placement Cell.',
      material: 'bookshelf' as McMaterial,
    },
    {
      period: '2014 — 2017',
      degree: 'Senior Secondary & High School',
      institution: 'Holy Child Public School, Faridabad',
      note: 'Awarded “Artist of the Year” at Annual Day · A-Grade in Cyber Olympiad for web creation.',
      material: 'oak_planks' as McMaterial,
    },
  ],
  skills: [
    {
      index: '01',
      domain: 'Frontend & Design Systems',
      tagline: 'Fluid interfaces built with editorial clarity and motion craft.',
      material: 'moss',
      accentColor: '#6be359',
      skills: [
        'Angular',
        'React',
        'Next.js',
        'Vue.js',
        'Nuxt 3',
        'TypeScript',
        'Tailwind CSS',
        'Material UI',
        'Vuetify',
        'Three.js / WebGL',
      ],
    },
    {
      index: '02',
      domain: 'Backend & Architecture',
      tagline: 'Polyglot server engineering across enterprise and startup stacks.',
      material: 'deepslate',
      accentColor: '#5ad2ff',
      skills: [
        'Node.js',
        '.NET / C#',
        'Ruby on Rails',
        'REST APIs',
        'MySQL / SQL',
        'PHP',
        'C++',
        'Authentication & Integrations',
      ],
    },
    {
      index: '03',
      domain: 'Mobile Engineering',
      tagline: 'Cross-platform & native mobile experiences built for real users.',
      material: 'oak_log',
      accentColor: '#f5b841',
      skills: [
        'React Native',
        'Expo',
        'Android (Kotlin)',
        'XML Layouts',
        'Retrofit & OkHTTP',
        'Firebase',
      ],
    },
    {
      index: '04',
      domain: 'Product, AI & DevOps',
      tagline: 'Owning outcomes from roadmap strategy to deployed infrastructure.',
      material: 'emerald_ore',
      accentColor: '#3ef09a',
      skills: [
        'Product Ownership',
        'Module Strategy',
        'AI-Assisted Workflows',
        'DevOps & CI/CD',
        'Git / GitHub / GitLab',
        'Jira & Agile Delivery',
        'Twilio & Analytics',
      ],
    },
  ] as SkillGroup[],
};
