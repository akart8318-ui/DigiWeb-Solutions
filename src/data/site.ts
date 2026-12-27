export type TeamId = 'digital' | 'developer';

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  teams: TeamId[];
  developerRole?: string;
  digitalRole?: string;
  skills: string[];
  summary: string;
  /** Replace with an image path (e.g. "/team/aayush.jpg") when ready */
  photoUrl?: string;
}

export interface TechCategory {
  id: string;
  title: string;
  summary: string;
  items: string[];
  layerLabel: string;
}

export interface GrowthCategory {
  id: string;
  title: string;
  summary: string;
  items: string[];
  accentNote: string;
}

export interface WorkSample {
  id: string;
  title: string;
  category: 'Digital & Growth' | 'Video & Reels' | 'Web & AI';
  clientLabel: string;
  scope: string;
  deliverables: string[];
  stack: string[];
  status: 'Sample slot — replace with live project';
  liveUrl?: string;
}

export interface NavLinkItem {
  label: string;
  to: string;
  hash?: string;
}

export const SITE_CONFIG = {
  companyName: 'DigiWeb Solutions',
  tagline: 'Digital Marketing & Full-Stack Web Development',
  year: 2026,
  contact: {
    email: 'digiwebsolutions9@gmail.com',
    phone: '7607161608',
    phoneDisplay: '+91 7607161608',
    phoneHref: 'tel:+917607161608',
    whatsapp: '7307672926',
    whatsappDisplay: '+91 7307672926',
    whatsappHref:
      'https://wa.me/917307672926?text=Hi%20DigiWeb%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20project%20or%20campaign.',
    location: null as string | null,
    instagramHandle: '@digiwebsolutions9',
    instagramUrl: 'https://www.instagram.com/digiwebsolutions9/',
    /** Only Instagram is kept as requested (GitHub, LinkedIn, YouTube removed) */
    socials: [
      {
        label: 'Instagram',
        handle: '@digiwebsolutions9',
        url: 'https://www.instagram.com/digiwebsolutions9/',
      },
    ],
  },
};

/** Multi-page + home section navigation */
export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Marketing', to: '/', hash: 'digital-growth' },
  { label: 'Web & AI', to: '/', hash: 'tech-stack' },
  { label: 'About', to: '/about' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact', to: '/contact' },
];

export const BRAND_MARK_PARTS = [
  {
    id: 'reach',
    title: 'The Curve — Marketing Reach',
    team: 'Team Digital',
    description:
      'The sweeping D arc represents the audience reach our marketing team builds through Meta Ads, Google Ads, SEO, Reels, video production, and local visibility.',
  },
  {
    id: 'signal',
    title: 'The Orange Block — The Signal',
    team: 'Cross-Team Bridge',
    description:
      'The signal links creative marketing directly to product engineering—keeping ad creatives, landing pages, tracking, and conversion flows aligned under one team.',
  },
  {
    id: 'interface',
    title: 'Top Block — Interface',
    team: 'Team Developer',
    description:
      'Fast, mobile-first frontends built with React, Next.js, TypeScript, and Tailwind CSS so ad traffic lands on pages that load smoothly and convert.',
  },
  {
    id: 'data',
    title: 'Bottom Block — Logic & Data',
    team: 'Team Developer',
    description:
      'Backend APIs, authentication, payments, databases, and AI workflows that capture leads, power automation, and keep growth measurable.',
  },
];

export const CREATIVE_TOOLS_ROW_1 = [
  { name: 'Premiere Pro', focus: 'Video Editing' },
  { name: 'After Effects', focus: 'Motion Graphics' },
  { name: 'DaVinci Resolve', focus: 'Color & Finishing' },
  { name: 'Final Cut Pro', focus: 'Post-Production' },
  { name: 'CapCut', focus: 'Short-Form Reels' },
];

export const CREATIVE_TOOLS_ROW_2 = [
  { name: 'Adobe Illustrator', focus: 'Vector & Brand Assets' },
  { name: 'Adobe Photoshop', focus: 'Imaging & Creatives' },
  { name: 'Canva', focus: 'Social Templates' },
  { name: 'Figma', focus: 'UI & Layout Design' },
];

export const DIGITAL_GROWTH_CATEGORIES: GrowthCategory[] = [
  {
    id: 'seo',
    title: 'SEO & Analytics',
    accentNote: 'Organic Reach',
    summary:
      'Technical foundations, keyword planning, and measurement tools to track organic reach and search rankings.',
    items: [
      'Search Engine Optimization (SEO)',
      'Technical SEO & On-Page SEO',
      'Keyword Research & Competitor Analysis',
      'Google Analytics 4',
      'Google Search Console',
      'SEMrush & Ahrefs',
    ],
  },
  {
    id: 'social',
    title: 'Social Media Marketing',
    accentNote: 'Audience Growth',
    summary: 'Consistent publishing, audience strategy, and Meta channel management across platforms.',
    items: [
      'Social Media Management',
      'Instagram & Facebook Marketing',
      'Content Strategy & Planning',
      'Social Media Advertising',
      'Meta Business Suite',
    ],
  },
  {
    id: 'paid',
    title: 'Paid Advertising',
    accentNote: 'Targeted Ads',
    summary: 'Search and social ad campaigns configured with clear conversion tracking and tuning.',
    items: [
      'Google Ads Campaign Management',
      'Meta Ads Campaign Management',
      'PPC & Conversion Tracking',
      'Campaign Performance Optimization',
    ],
  },
  {
    id: 'content',
    title: 'Content & Creative Marketing',
    accentNote: 'In-House Production',
    summary: 'On-brand visuals, ad creatives, and vertical video crafted directly by our team.',
    items: [
      'Canva & Adobe Photoshop',
      'Social Media Creatives',
      'Video Editing & Reels',
      'Brand Identity & Content Creation',
    ],
  },
  {
    id: 'automation',
    title: 'Marketing Automation',
    accentNote: 'Connected Leads',
    summary: 'Connected lead capture, CRM routing, and automated follow-up sequences.',
    items: [
      'Email Marketing',
      'Lead Generation',
      'CRM Integration',
      'Zapier & Make Automation',
    ],
  },
  {
    id: 'local',
    title: 'Local Business Marketing',
    accentNote: 'Local Visibility',
    summary: 'Visibility on local search results, maps, and customer review channels.',
    items: [
      'Google Business Profile Optimization',
      'Local SEO',
      'Reputation Management',
      'Local Search Visibility',
    ],
  },
];

export const WEB_TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    layerLabel: 'Interface Block',
    summary: 'Responsive, fast-loading interfaces built for desktop and mobile browsers.',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'TypeScript',
      'Responsive Design',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    layerLabel: 'Logic & APIs',
    summary: 'Server-side APIs, user authentication, and checkout flows built for reliability.',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Python',
      'Java',
      'Authentication',
      'Payment Integration',
    ],
  },
  {
    id: 'database',
    title: 'Database & Cloud',
    layerLabel: 'Data Block',
    summary: 'Structured databases, version control, and repeatable cloud deployments.',
    items: [
      'MongoDB',
      'MySQL',
      'PostgreSQL',
      'Firebase',
      'Vercel',
      'Git',
      'GitHub',
      'Cloud Deployment',
    ],
  },
  {
    id: 'design-ux',
    title: 'Design & User Experience',
    layerLabel: 'Conversion UX',
    summary: 'Clean landing pages, search-friendly markup, and mobile-first user journeys.',
    items: [
      'Figma',
      'UI/UX Design',
      'Landing Pages',
      'SEO Optimization',
      'Website Performance',
      'Mobile-First Design',
    ],
  },
  {
    id: 'ai',
    title: 'AI & Automation',
    layerLabel: 'Orange Signal',
    summary: 'Practical AI assistants and automated workflows connected directly to your app.',
    items: [
      'AI Chatbot Integration',
      'OpenAI API',
      'AI Automation',
      'AI-powered Web Apps',
      'Workflow Automation',
    ],
  },
];

export const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Strategy & Positioning',
    digitalTrack: 'Audience profile, content angles, ad channels, and SEO keyword targets.',
    devTrack: 'Sitemap, conversion landing pages, data model, and API scope.',
    outcome: 'One shared campaign + website brief.',
  },
  {
    step: '02',
    title: 'Produce & Build',
    digitalTrack: 'Video shoots, editing, AI video, graphics, Reels, and ad creatives.',
    devTrack: 'Frontend UI, backend APIs, database setup, and AI integrations.',
    outcome: 'Campaign assets ready alongside the live site.',
  },
  {
    step: '03',
    title: 'Launch & Amplify',
    digitalTrack: 'Reels rollouts, Meta Ads, Google Ads, and Google Business updates.',
    devTrack: 'Cloud deployment, technical SEO, GA4, and Search Console tracking.',
    outcome: 'Traffic and tracking go live together.',
  },
  {
    step: '04',
    title: 'Track & Optimize',
    digitalTrack: 'Conversion tracking reviews, creative refreshes, and ad tuning.',
    devTrack: 'Page speed improvements, CRM/Zapier flows, and feature updates.',
    outcome: 'Continuous alignment between reach and product.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'aayush',
    name: 'Aayush',
    initials: 'AA',
    teams: ['digital', 'developer'],
    digitalRole: 'Video Shooting, Editing, Graphic Design & AI Video',
    developerRole: 'Full-Stack Developer',
    skills: ['Video Shooting', 'Video Editing', 'Graphic Design', 'AI Video', 'Full Stack'],
    summary:
      'The signal linking both teams—producing visual, video, and AI video assets while building full-stack web applications.',
  },
  {
    id: 'sahil',
    name: 'Sahil',
    initials: 'SH',
    teams: ['digital'],
    digitalRole: 'Meta Ads & Social Media Specialist',
    skills: ['Meta Ads', 'Instagram & Facebook', 'Social Platforms', 'Campaign Setup'],
    summary: 'Runs Meta advertising campaigns and manages promotion across social media platforms.',
  },
  {
    id: 'supriya',
    name: 'Supriya',
    initials: 'SU',
    teams: ['digital'],
    digitalRole: 'Marketing Strategist',
    skills: ['Marketing Strategy', 'SEO & Content', 'Campaign Planning', 'Growth'],
    summary: 'Plans marketing direction, campaign messaging, and audience growth initiatives.',
  },
  {
    id: 'ayushman',
    name: 'Ayushman',
    initials: 'AY',
    teams: ['digital'],
    digitalRole: 'Reels Manager',
    skills: ['Reels Management', 'Short-Form Content', 'Publishing', 'Social Formats'],
    summary: 'Manages short-form Reels calendars, formatting, and consistent channel output.',
  },
  {
    id: 'rupesh',
    name: 'Rupesh',
    initials: 'RU',
    teams: ['developer'],
    developerRole: 'Frontend & Backend Developer',
    skills: ['Frontend', 'Backend', 'REST APIs', 'UI Implementation'],
    summary: 'Builds responsive user interfaces paired with structured server-side logic and APIs.',
  },
  {
    id: 'saloni',
    name: 'Saloni',
    initials: 'SA',
    teams: ['developer'],
    developerRole: 'AI Integration & Database Specialist',
    skills: ['AI Integration', 'OpenAI API', 'Database Architecture', 'Workflow Automation'],
    summary: 'Connects practical AI features and organizes reliable database layers for web applications.',
  },
  {
    id: 'ateek',
    name: 'Ateek',
    initials: 'AT',
    teams: ['developer'],
    developerRole: 'Full-Stack Developer',
    skills: ['Full Stack', 'Frontend', 'Backend', 'Deployment'],
    summary: 'Delivers end-to-end web features from interface components through backend services.',
  },
  {
    id: 'vanya',
    name: 'Vanya',
    initials: 'VA',
    teams: ['developer'],
    developerRole: 'Database Specialist',
    skills: ['Database Design', 'MongoDB', 'MySQL', 'PostgreSQL'],
    summary: 'Structures data models, queries, and storage reliability across client projects.',
  },
  {
    id: 'karthik',
    name: 'Karthik',
    initials: 'KA',
    teams: ['developer'],
    developerRole: 'Full-Stack Developer',
    skills: ['Full Stack', 'JavaScript', 'APIs', 'Performance'],
    summary: 'Develops complete web applications and maintains fast, responsive user flows.',
  },
];

export const WORK_SAMPLES: WorkSample[] = [
  {
    id: 'sample-growth-campaign',
    title: 'Meta Ads, Google Ads & Local SEO Campaign',
    category: 'Digital & Growth',
    clientLabel: 'Sample Slot 01',
    scope:
      'Replace this slot with a real paid media, local SEO, or analytics-backed marketing campaign run by Team Digital.',
    deliverables: [
      'Meta & Google Ads setup',
      'GA4 & conversion tracking',
      'Keyword & local SEO plan',
      'CRM & Zapier lead routing',
    ],
    stack: ['Meta Business Suite', 'Google Ads', 'GA4', 'Search Console', 'SEMrush'],
    status: 'Sample slot — replace with live project',
  },
  {
    id: 'sample-video-reels',
    title: 'Brand Video, Reels & AI Visual Suite',
    category: 'Video & Reels',
    clientLabel: 'Sample Slot 02',
    scope:
      'Replace this slot with finished Reels, ad edits, brand graphics, or AI-generated video pieces produced in-house.',
    deliverables: [
      'On-location shoot & cut',
      'Motion graphics titles',
      'Short-form Reels batch',
      'Social media creative pack',
    ],
    stack: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Photoshop', 'Canva'],
    status: 'Sample slot — replace with live project',
  },
  {
    id: 'sample-web-platform',
    title: 'Full-Stack Web Platform & AI Assistant',
    category: 'Web & AI',
    clientLabel: 'Sample Slot 03',
    scope:
      'Replace this slot with a live client website, custom dashboard, or AI-enabled web app built by Team Developer.',
    deliverables: [
      'Responsive React/Next.js frontend',
      'REST API & authentication',
      'Database schema & cloud deploy',
      'AI chatbot workflow',
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'OpenAI API'],
    status: 'Sample slot — replace with live project',
  },
];

export const SERVICE_OPTIONS = [
  'Digital Marketing & Meta Ads',
  'Video, Reels & Creative Design',
  'SEO, Analytics & Local Visibility',
  'Full-Stack Website & AI Integration',
  'Both Digital Marketing & Website',
];

export const COMPANY_VALUES = [
  {
    title: 'Marketing and code stay aligned',
    description:
      'Your ads, landing pages, tracking, and database are planned by one team so leads do not get lost between agencies.',
  },
  {
    title: 'Creative work produced in-house',
    description:
      'Video shooting, editing, motion graphics, AI video, Reels management, and brand graphics are handled directly by our specialists.',
  },
  {
    title: 'Honest reporting & tracking',
    description:
      'Every campaign is built with GA4, Google Search Console, and conversion tracking so decisions rest on real numbers.',
  },
  {
    title: 'Practical AI & automation',
    description:
      'From AI chatbots and OpenAI workflows to CRM, Zapier, and Make automation, we connect tools that save manual follow-up work.',
  },
];
