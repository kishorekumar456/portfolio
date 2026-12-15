export type SkillCategory =
  | 'All'
  | 'Frontend & Design'
  | 'Backend & Databases'
  | 'AI & Automation'
  | 'CS & Tooling';

export type ProjectCategory = 'All' | 'AI & ML' | 'Full-Stack Web' | 'Accessibility';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  context: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  stack: string[];
  summary: string;
  highlights: string[];
  recognition: string;
  featured?: boolean;
  liveUrl?: string;
  repoUrl?: string;
  visualType: 'aquaguard' | 'voice-dining' | 'mern-portfolio' | 'lovable-v1';
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface ProfileLink {
  label: string;
  url: string;
  handle: string;
}

export const PROFILE = {
  name: 'Nagadevi M',
  role: 'B.E. Computer Science & Engineering Student',
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'nagadevim1302@gmail.com',
  phone: '+91 6369913005',
  phoneHref: 'tel:+916369913005',
  resumeUrl: '/assets/aistudio/Nagadevi_M_Resume__2__219b37c2.pdf',
  headline: 'Building AI systems and full-stack web products with measurable impact.',
  lead: 'Computer Science Engineering student at SNS College of Technology, MSME Idea Hackathon 6.0 Qualifier, Python Top 25% globally on TestDome, and 4x engineering and AI intern.',
};

export const KEY_METRICS = [
  { value: '9.13 / 10', label: 'Semester 2 CGPA', detail: '8.8 / 10 in Semester 1 · SNSCT' },
  { value: 'Top 25%', label: 'Global Python Score', detail: 'Verified via TestDome Assessment' },
  { value: '5 Roles', label: 'Internships & Leadership', detail: 'Full-Stack, AI, Design & Campus' },
  { value: 'Rs. 15L', label: 'MSME 6.0 Qualifier', detail: 'Potential seed funding · AquaGuard AI' },
];

export const CORE_TRAITS = [
  {
    number: '01',
    title: 'Problem Solver',
    description:
      'Consistent algorithmic practice across LeetCode, CodeChef, HackerRank, and Exercism paired with structured debugging in Python and TypeScript.',
  },
  {
    number: '02',
    title: 'AI & Automation Builder',
    description:
      'Hands-on experience integrating Speech-to-Text, NLP pipelines, predictive ML forecasting, and n8n workflow automation for real-world use cases.',
  },
  {
    number: '03',
    title: 'Collaborative Engineer',
    description:
      'Delivered remote full-stack milestones, NGO visual assets, and national symposium papers with cross-functional student and mentor teams.',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    role: 'Full Stack Web Development Intern',
    organization: 'Edufyi Tech Solutions (MSME, Govt. of India Regd.)',
    period: 'Apr – Jun 2026',
    summary:
      'Contributed to real-time full-stack web projects over two months, shipping assigned frontend and backend tasks on schedule in a remote engineering team.',
  },
  {
    role: 'Artificial Intelligence Intern',
    organization: 'Aptimark Solutions (MSME), Coimbatore',
    period: 'Jun 2026',
    summary:
      'Applied machine learning training to real-world AI workflows, collaborated closely with team members, and delivered technical documentation on schedule.',
  },
  {
    role: 'Artificial Intelligence Intern',
    organization: 'CodSoft (ISO 9001:2015 · MSME)',
    period: 'May 2026',
    summary:
      'Completed applied AI tasks and projects under industry mentorship, implementing machine learning concepts in a structured virtual engineering setting.',
  },
  {
    role: 'Campus Ambassador',
    organization: 'Elythra · Edufyi Tech Solutions',
    period: 'Mar 2026',
    summary:
      'Promoted EdTech programs across campus and drove peer enrollments in a performance-based stipend role demonstrating leadership and outreach.',
  },
  {
    role: 'Graphic Design Intern',
    organization: 'InAmigos Foundation (ISO, NITI Aayog ARPAN via Internshala)',
    period: 'Dec 2025 – Jan 2026',
    summary:
      'Competitively selected via Internshala to design visual communication assets for a Govt. of India CSR-registered NGO, delivering all milestones remotely.',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    degree: 'B.E., Computer Science & Engineering',
    institution: 'SNS College of Technology, Coimbatore',
    period: '2025 – 2029',
    score: 'CGPA: 8.8 / 10 (Semester 1) · 9.13 / 10 (Semester 2)',
  },
  {
    degree: 'Higher Secondary (11th & 12th) – State Board',
    institution: 'Theni District Government Model School',
    period: '2023 – 2025',
    score: '12th: 544 / 600 (90.7%) · 11th: 529 / 600 (88.1%)',
  },
  {
    degree: 'Secondary (10th) – State Board',
    institution: 'A.R. Government Girls Higher Secondary School, Cumbum',
    period: '2022 – 2023',
    score: '479 / 500 (95.8%)',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'MSME Idea Hackathon 6.0 — Qualifier',
    detail: 'AquaGuard AI project · Potential Rs. 15L seed funding (Aug 2026)',
  },
  {
    title: 'Python Top 25% Global & Scaler Excellence',
    detail: 'TestDome (Nov 2025) · Scaler Certificate of Excellence (Oct 2025) · IBM & CSC',
  },
  {
    title: 'Full Stack Web Development Completion',
    detail: 'Edufyi Tech Solutions · 2-month intensive internship certification (Apr – Jun 2026)',
  },
  {
    title: "National Symposium Paper Presentation — ELECT-ERA'26",
    detail: 'Coimbatore Institute of Technology (Govt. Aided), sponsored by Transient.AI (Feb 2026)',
  },
  {
    title: 'National Hackathons & Cybersecurity CTF',
    detail: "Summer Hackathon National (1,251+ participants) · EXPLOIT-X E2 CTF · Semmozhi CLASH Ideathon",
  },
  {
    title: 'Workshops & Civic Leadership',
    detail: 'AI Infrastructure (PSG Tech INFINITUM 2026) · n8n Workflow Automation · Mera Yuva Bharat',
  },
];

export const EXTRACURRICULARS = [
  'Silambam — Traditional martial art building focus, balance, and physical endurance',
  'Karate — Mental resilience, coordination, and composure under pressure',
  'Parai Percussion — Traditional cultural art emphasizing rhythm and teamwork',
  'Yoga — Completed 3-month structured course in mindfulness and self-discipline',
  'Campus Clubs — Active member of IMUN Club and ARTS WITH HEARTS Club at SNSCT',
];

export const SKILLS: SkillItem[] = [
  { name: 'React', category: 'Frontend & Design', context: 'Component architecture · Hooks · SPA UI' },
  { name: 'TypeScript', category: 'Frontend & Design', context: 'Type-safe React & Node.js applications' },
  { name: 'JavaScript', category: 'Frontend & Design', context: 'ES2022+ · Async workflows · DOM' },
  { name: 'Tailwind CSS', category: 'Frontend & Design', context: 'Responsive layout systems & tokens' },
  { name: 'HTML5 & CSS3', category: 'Frontend & Design', context: 'Semantic accessibility & modern grid' },
  { name: 'Graphic Design & Canva', category: 'Frontend & Design', context: 'Typography · Visual hierarchy · NGO media' },

  { name: 'Node.js & Express', category: 'Backend & Databases', context: 'REST APIs · Middleware · CORS & validation' },
  { name: 'MongoDB & Mongoose', category: 'Backend & Databases', context: 'Document schemas · Contact persistence' },
  { name: 'SQL & Database Design', category: 'Backend & Databases', context: 'Relational modeling & structured queries' },
  { name: 'REST API Architecture', category: 'Backend & Databases', context: 'Clean status codes & error handling' },

  { name: 'Python', category: 'AI & Automation', context: 'Top 25% Globally (TestDome) · ML & scripting' },
  { name: 'NLP & Speech-to-Text', category: 'AI & Automation', context: 'Voice command parsing & accessibility' },
  { name: 'Predictive ML Analytics', category: 'AI & Automation', context: 'Forecasting models · IoT telemetry' },
  { name: 'n8n Workflow Automation', category: 'AI & Automation', context: 'Automated multi-step integrations' },
  { name: 'Prompt Engineering', category: 'AI & Automation', context: 'AI-assisted development & rapid prototyping' },

  { name: 'Java', category: 'CS & Tooling', context: 'Object-oriented programming fundamentals' },
  { name: 'Data Structures & Algorithms', category: 'CS & Tooling', context: 'LeetCode · CodeChef · HackerRank' },
  { name: 'Git & GitHub', category: 'CS & Tooling', context: 'Version control & collaborative workflows' },
  { name: 'Vite & Vercel / Render', category: 'CS & Tooling', context: 'Modern build tooling & cloud deployment' },
];

export const PROFESSIONAL_SKILLS = [
  'Leadership',
  'Teamwork',
  'Communication',
  'Innovation',
  'Adaptability',
  'Deadline Management',
];

export const LANGUAGES = [
  { name: 'Tamil', level: 'Native' },
  { name: 'English', level: 'Professional' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aquaguard-ai',
    title: 'AquaGuard AI — Predictive Freshwater Conservation',
    subtitle: 'ML forecasting framework for AI data center cooling efficiency',
    category: 'AI & ML',
    year: '2026',
    stack: ['Python', 'IoT Telemetry', 'Machine Learning', 'Predictive Analytics'],
    summary:
      'Designed a predictive analytics framework using machine learning forecasting to minimize freshwater consumption in AI data center cooling loops.',
    highlights: [
      'Selected as Qualifier in MSME Idea Hackathon 6.0 (Aug 2026), competing for up to Rs. 15L seed funding for prototype development.',
      'Combines environmental IoT telemetry inputs with forecasting models to project water usage spikes ahead of peak compute loads.',
      'Built as Team 4 Mini Project at SNS College of Technology under the guidance of Mrs. Ragavi Priya S.',
    ],
    recognition: 'MSME Idea Hackathon 6.0 Qualifier · Potential Rs. 15L Seed Funding',
    featured: true,
    repoUrl: 'https://github.com/nagadevim1302-oss',
    visualType: 'aquaguard',
  },
  {
    id: 'voice-smart-dining',
    title: 'Voice-Controlled Smart Dining System',
    subtitle: 'Hands-free AI accessibility interface for specially-abled diners',
    category: 'Accessibility',
    year: 'Feb 2026',
    stack: ['Python', 'Speech-to-Text', 'NLP', 'Voice UI'],
    summary:
      'AI-powered accessibility solution enabling specially-abled users to browse restaurant menus and place customized food orders entirely through natural voice commands.',
    highlights: [
      'Uses Speech-to-Text transcription paired with NLP intent extraction to map spoken preferences to structured menu items.',
      "Presented as a technical paper at ELECT-ERA'26 National Symposium, Coimbatore Institute of Technology (Govt. Aided), sponsored by Transient.AI.",
      'Eliminates touch-screen barriers with clear conversational audio feedback and confirmation steps.',
    ],
    recognition: "Presented at ELECT-ERA'26 National Symposium · CIT",
    repoUrl: 'https://github.com/nagadevim1302-oss',
    visualType: 'voice-dining',
  },
  {
    id: 'mern-portfolio-api',
    title: 'Full-Stack Portfolio & MongoDB Contact API',
    subtitle: 'Decoupled React + Express + MongoDB architecture for Vercel & Render',
    category: 'Full-Stack Web',
    year: '2026',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'MongoDB', 'Mongoose'],
    summary:
      'Responsive personal portfolio engineered with React and TypeScript, paired with a production Express REST API that validates and persists contact inquiries in MongoDB.',
    highlights: [
      'Implements strict shared TypeScript input validation, rate limiting, and allowlisted CORS for decoupled frontend/backend hosting.',
      'Configured for zero-friction deployment across Vercel or Netlify (static React SPA) and Render (Express + MongoDB web service).',
      'Designed around accessible semantics, keyboard navigation, and responsive layouts from 390px mobile to 1440px desktop.',
    ],
    recognition: 'Production Architecture · Vercel / Netlify + Render Ready',
    repoUrl: 'https://github.com/nagadevim1302-oss',
    visualType: 'mern-portfolio',
  },
  {
    id: 'lovable-portfolio-v1',
    title: 'Personal Portfolio Website (v1 Live Edition)',
    subtitle: 'AI-assisted rapid web launch for recruiter outreach',
    category: 'Full-Stack Web',
    year: '2025',
    stack: ['React', 'Tailwind CSS', 'Lovable.app', 'Responsive Design'],
    summary:
      'Built and deployed a live foundational portfolio showcasing academic milestones, technical skills, and direct contact links to recruiters.',
    highlights: [
      'Shipped to production at nagadevi-creations.lovable.app using modern AI-assisted development workflows.',
      'Established clean visual structure for About, Skills, and Contact channels before evolving into this full-stack React + MongoDB edition.',
    ],
    recognition: 'Live Production Site · nagadevi-creations.lovable.app',
    liveUrl: 'https://nagadevi-creations.lovable.app/',
    visualType: 'lovable-v1',
  },
];

export const PROFILE_LINKS: ProfileLink[] = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/m-nagadevi', handle: 'in/m-nagadevi' },
  { label: 'GitHub', url: 'https://github.com/nagadevim1302-oss', handle: 'nagadevim1302-oss' },
  { label: 'LeetCode', url: 'https://leetcode.com/u/devi_1302', handle: 'devi_1302' },
  { label: 'CodeChef', url: 'https://www.codechef.com/users/nagadevi1318', handle: 'nagadevi1318' },
  { label: 'HackerRank', url: 'https://www.hackerrank.com/profile/nagadevim1302', handle: 'nagadevim1302' },
  { label: 'Exercism', url: 'https://exercism.org/profiles/nagadevimuthukumaran02-ai', handle: 'nagadevi' },
  { label: 'Portfolio v1', url: 'https://nagadevi-creations.lovable.app/', handle: 'lovable.app' },
];
