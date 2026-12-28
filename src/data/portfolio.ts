export interface SocialLink {
  id: 'github' | 'linkedin' | 'leetcode' | 'email';
  label: string;
  handle: string;
  url: string;
  external: boolean;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  group: 'core' | 'exploration';
  priority: number;
  featured: boolean;
  timeframeNote?: string;
  statusNote: string;
  summary: string;
  engineeringFocus: string;
  features: string[];
  architectureNotes: string[];
  stack: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  visualType: 'jdready' | 'scribly' | 'veilswap' | 'karmaledger';
}

export interface SkillGroup {
  id: string;
  title: string;
  scope: 'primary' | 'supporting' | 'emerging' | 'previous' | 'studying';
  scopeLabel: string;
  description: string;
  skills: string[];
}

export interface LearningArea {
  id: string;
  index: string;
  title: string;
  focusLabel: string;
  description: string;
  topics: string[];
}

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  context: string;
  description: string;
  type: 'completed' | 'ongoing' | 'horizon';
}

/**
 * Resume configuration:
 * Place your latest tailored resume PDF at `/public/resume.pdf` before deployment.
 * You can replace that file anytime without changing any portfolio component.
 * Alternatively, update `url` below to point to a hosted PDF URL.
 */
export const RESUME_CONFIG = {
  url: '/resume.pdf',
  fileName: 'Khushi_Barnwal_Resume.pdf',
  lastUpdatedNote:
    'I keep my resume tailored for specific software engineering opportunities. Place your latest PDF at /public/resume.pdf to enable direct viewing and download here.',
};

export const PROFILE = {
  name: 'Khushi Barnwal',
  shortName: 'Khushi',
  primaryIdentity: 'Software Engineer | Backend & Full-Stack Development',
  headline: 'Building software. Understanding systems. Exploring what’s next.',
  heroDescription:
    'I’m Khushi, an aspiring software engineer focused on backend and full-stack development. I enjoy building practical applications, exploring emerging technologies, and understanding the engineering behind reliable software systems.',
  location: 'West Bengal, India',
  education: {
    degree: 'Bachelor of Technology (B.Tech), Information Technology',
    institution: 'Narula Institute of Technology',
    period: 'Aug 2024 – 2028',
    cgpa: '8.65 / 10',
    location: 'West Bengal, India',
  },
  contactCta:
    'Have an interesting project, an open-source opportunity, or simply want to talk about engineering? Let’s connect.',
  email: '1khushibarnwal.dev@gmail.com',
  githubUsername: '1khushibarnwal',
  leetcodeSolved: {
    total: 221,
    mediumHard: 61,
    language: 'Java',
  },
  tagline: 'Aspiring software engineer focused on backend systems, full-stack applications, and computer science fundamentals.',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/1khushibarnwal',
    url: 'https://github.com/1khushibarnwal',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/1khushibarnwal',
    url: 'https://www.linkedin.com/in/1khushibarnwal/',
    external: true,
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'leetcode.com/u/1khushibarnwal',
    url: 'https://leetcode.com/u/1khushibarnwal/',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    handle: '1khushibarnwal.dev@gmail.com',
    url: 'mailto:1khushibarnwal.dev@gmail.com',
    external: false,
  },
];

export const HERO_HIGHLIGHTS = [
  {
    label: 'Primary Focus',
    value: 'Backend & Full-Stack',
    detail: 'Node.js, Express, Next.js, MongoDB',
  },
  {
    label: 'Education',
    value: 'B.Tech IT · 8.65 CGPA',
    detail: 'Narula Institute of Technology (2024–2028)',
  },
  {
    label: 'Problem Solving',
    value: '221 LeetCode Solved',
    detail: '61 Medium/Hard in Java',
  },
  {
    label: 'Testing & Engineering',
    value: '81 Automated Tests',
    detail: '32 in JDReady · 49 in Scribly (Vitest)',
  },
];

export const HERO_ARCHITECTURE_LAYERS = [
  {
    id: 'client',
    step: '01',
    title: 'Client Interface',
    stack: 'React · Next.js · Tailwind CSS',
    note: 'Structured, responsive interfaces for document editing, job matching, and note organization.',
    example: 'Used across JDReady and Scribly',
  },
  {
    id: 'api',
    step: '02',
    title: 'API, Auth & Validation',
    stack: 'Node.js · Express · JWT · Zod',
    note: '15-minute access tokens, 7-day httpOnly refresh cookies, server-side revocation, and strict request validation.',
    example: '22 API route handlers in JDReady',
  },
  {
    id: 'data',
    step: '03',
    title: 'Data & Rate Limiting',
    stack: 'MongoDB · Mongoose · Redis · MySQL',
    note: 'Cached LLM evaluations keyed by user, resume, and JD, plus a Redis sliding-window limiter (10 req / 20s).',
    example: 'User-scoped queries & cache reuse',
  },
  {
    id: 'llm',
    step: '04',
    title: 'Applied LLM Pipeline',
    stack: 'Groq API · Multi-Sample Scoring',
    note: 'Takes the median of 3 Groq evaluation samples to limit outliers and degrades gracefully if a sample fails.',
    example: 'Practical AI integration, actively learning deeper ML',
  },
];

export const ABOUT_PARAGRAPHS = [
  'I enjoy understanding how software systems work beneath the surface — how an API validates input, how authentication tokens stay secure, how caching cuts unnecessary work, and how data models shape application behavior.',
  'My strongest direction is backend and full-stack development. I learn best by building end-to-end applications, debugging edge cases, writing automated tests, and revisiting technical decisions as projects grow.',
  'Earlier in my journey, I explored smart contract development with Solidity and Foundry through projects like VeilSwap and KarmaLedger. While I am not specializing in Web3, working in a strict, adversarial environment sharpened how I think about state invariants and security.',
  'Today, I focus on strengthening core computer science fundamentals, practicing Data Structures and Algorithms in Java, exploring distributed systems and backend architecture, and gradually learning AI/ML fundamentals. I am also eager to collaborate through open-source software and developer communities.',
];

export const ABOUT_PRINCIPLES = [
  {
    title: 'Build to understand',
    description: 'Turning documentation and concepts into deployed full-stack apps with real auth, validation, and storage.',
  },
  {
    title: 'Defend technical choices',
    description: 'Caching identical LLM requests, choosing median sampling for stability, and backing critical flows with tests.',
  },
  {
    title: 'Stay curious across layers',
    description: 'Moving steadily from web APIs into operating systems, DBMS, networking, and emerging AI engineering concepts.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Backend Development',
    scope: 'primary',
    scopeLabel: 'Core focus',
    description: 'Building RESTful services, route handlers, request validation, and reliable application logic.',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Mongoose', 'Zod'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    scope: 'primary',
    scopeLabel: 'Core focus',
    description: 'Creating clean, responsive product interfaces tied cleanly to backend workflows.',
    skills: ['React.js', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    id: 'databases',
    title: 'Databases & Caching',
    scope: 'primary',
    scopeLabel: 'Core focus',
    description: 'Designing user-scoped schemas, query caching, and sliding-window rate-limit state.',
    skills: ['MongoDB', 'MySQL', 'Redis (Upstash)'],
  },
  {
    id: 'auth-security',
    title: 'Authentication & Security',
    scope: 'primary',
    scopeLabel: 'Core focus',
    description: 'Protecting accounts and endpoints with stateless/stateful controls and safe defaults.',
    skills: ['JWT', 'Auth.js / NextAuth', 'bcrypt', 'Rate Limiting', 'httpOnly Cookies'],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    scope: 'supporting',
    scopeLabel: 'Hands-on',
    description: 'JavaScript across the full web stack, and Java primarily for algorithmic problem solving.',
    skills: ['JavaScript (ES6+)', 'Java (primarily for DSA)'],
  },
  {
    id: 'tools',
    title: 'Testing, Tools & Deployment',
    scope: 'supporting',
    scopeLabel: 'Hands-on',
    description: 'Daily workflow for testing, version control, CI checks, media storage, and deployment.',
    skills: [
      'Vitest',
      'Git',
      'GitHub Actions',
      'Postman',
      'Vercel',
      'Render',
      'Cloudinary',
      'MongoDB Atlas',
    ],
  },
  {
    id: 'ai-llm',
    title: 'AI & LLM Integration',
    scope: 'emerging',
    scopeLabel: 'Emerging interest',
    description: 'Integrating LLM APIs into full-stack apps while gradually studying underlying AI/ML fundamentals.',
    skills: [
      'Groq API',
      'LLM Integration',
      'AI-powered Document Processing',
      'Prompt Engineering Fundamentals',
    ],
  },
  {
    id: 'web3',
    title: 'Web3 & Blockchain',
    scope: 'previous',
    scopeLabel: 'Previous project experience',
    description: 'Hands-on smart contract work from earlier projects; not my current specialization.',
    skills: [
      'Solidity',
      'Foundry',
      'Ethereum',
      'Smart Contract Development',
      'EVM Fundamentals',
      'Uniswap V3 Concepts',
    ],
  },
  {
    id: 'cs-fundamentals',
    title: 'Computer Science Fundamentals',
    scope: 'studying',
    scopeLabel: 'Actively studying',
    description: 'Core academic and engineering subjects I am continuously revising and applying.',
    skills: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
      'Time & Space Complexity',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jdready',
    name: 'JDReady',
    category: 'AI-Powered Career Preparation Platform',
    group: 'core',
    priority: 1,
    featured: true,
    statusNote: 'Primary Full-Stack Project · Live & Tested',
    summary:
      'An AI-powered career preparation platform that helps job seekers analyze resumes against job descriptions, improve content, generate tailored documents, and practice for interviews.',
    engineeringFocus: 'Full-stack architecture, multi-sample LLM reliability, caching, and automated CI testing.',
    features: [
      'AI-powered resume and job description matching with improvement suggestions.',
      'Multi-sample evaluation taking the median of 3 Groq samples to reduce outlier variance, continuing if individual samples fail.',
      'MongoDB caching keyed by user, resume, and job description to avoid redundant LLM calls.',
      'AI-assisted resume editing, ATS-friendly resume builder, and PDF export.',
      'Cover letter generation, job comparison, and mock interview practice.',
    ],
    architectureNotes: [
      '22 API route handlers covering authentication, PDF/DOCX resume parsing, AI-assisted editing, and PDF export.',
      '32 Vitest tests across 5 AI and resume-processing modules.',
      'GitHub Actions workflow running linting, automated tests, and production builds.',
    ],
    stack: [
      'Next.js',
      'React',
      'JavaScript',
      'MongoDB',
      'Mongoose',
      'Auth.js',
      'Groq API',
      'Cloudinary',
      'Resend',
      'Vitest',
    ],
    githubUrl: 'https://github.com/1khushibarnwal/jd-ready',
    liveUrl: 'https://jd-ready.vercel.app',
    visualType: 'jdready',
  },
  {
    id: 'scribly',
    name: 'Scribly',
    category: 'Full-Stack Productivity Application',
    group: 'core',
    priority: 2,
    featured: true,
    statusNote: 'Primary Backend & Security Project · Live & Tested',
    summary:
      'A full-stack notes management and productivity platform designed to simplify personal knowledge organization with secure authentication, validation, rate limiting, and AI summarization.',
    engineeringFocus: 'Auth lifecycle security, Redis rate limiting, Zod validation, and backend test coverage.',
    features: [
      'Create, edit, search, tag, pin, and publicly share notes with Markdown editing and undo support.',
      'File uploads via Cloudinary, AI-powered note summarization, and PDF/TXT export.',
      '15-minute JWT access tokens paired with 7-day httpOnly refresh cookies and server-side revocation on logout.',
      'Account security with bcrypt password hashing, user-scoped queries, Zod validation, and hashed password-reset tokens.',
      'Redis-backed sliding-window rate limiter capping each client IP at 10 requests per 20 seconds.',
    ],
    architectureNotes: [
      '49 Vitest tests covering data models, Zod validators, authentication middleware, and validation middleware.',
      'Strict server-side validation and user-scoped data access across note operations.',
      'Clean separation between Express API routes, middleware, and React frontend.',
    ],
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Zod',
      'Redis (Upstash)',
      'Groq API',
      'Cloudinary',
      'Vitest',
    ],
    githubUrl: 'https://github.com/1khushibarnwal/scrribly',
    liveUrl: 'https://scrribly.vercel.app/',
    visualType: 'scribly',
  },
  {
    id: 'veilswap',
    name: 'VeilSwap',
    category: 'Blockchain Engineering Project',
    group: 'exploration',
    priority: 3,
    featured: false,
    statusNote: 'Previous Exploration · Smart Contracts',
    summary:
      'An intent-based decentralized trading system designed to reduce transaction-ordering risks using a commit-reveal mechanism and Uniswap V3 price checks.',
    engineeringFocus: 'Protocol design, state invariants, and property-based contract testing.',
    features: [
      'Commit-reveal based intent execution flow designed to mitigate MEV ordering risks.',
      'Uniswap V3 TWAP integration for reference pricing.',
      'Smart contracts written in Solidity targeting EVM execution.',
      'Foundry test suite covering unit, fuzz, and invariant tests.',
    ],
    architectureNotes: [
      'Built during an earlier hands-on exploration of blockchain engineering.',
      'Not an active specialization, retained as part of my broader engineering foundation.',
    ],
    stack: ['Solidity', 'Foundry', 'Ethereum', 'Uniswap V3', 'EVM'],
    githubUrl: 'https://github.com/1khushibarnwal/VeilSwap',
    liveUrl: null,
    visualType: 'veilswap',
  },
  {
    id: 'karmaledger',
    name: 'KarmaLedger',
    category: 'AI + Blockchain Project',
    group: 'exploration',
    priority: 4,
    featured: false,
    statusNote: 'Previous Exploration · Reputation & Attestation',
    summary:
      'A blockchain-based developer reputation system that converts developer activity into an explainable 0–1000 score and issues soulbound ERC-721 credentials.',
    engineeringFocus: 'Off-chain scoring, cryptographic signature verification, and on-chain credentials.',
    features: [
      'GitHub activity-based reputation scoring with an optional Codeforces performance bonus.',
      'Explainable composite score scaled between 0 and 1000.',
      'Backend/ML service signs computed scores before submission.',
      'Smart contract verifies authorized signatures and mints non-transferable soulbound ERC-721 tokens.',
    ],
    architectureNotes: [
      'Connects standard backend scoring services with cryptographic on-chain verification.',
      'Represents a cross-domain experiment rather than my primary current focus.',
    ],
    stack: ['Solidity', 'Ethereum', 'ERC-721', 'JavaScript', 'AI/ML Integration'],
    githubUrl: 'https://github.com/1khushibarnwal/karma-ledger',
    liveUrl: 'https://karmaledger.vercel.app/',
    visualType: 'karmaledger',
  },
];

export const LEARNING_AREAS: LearningArea[] = [
  {
    id: 'dsa',
    index: '01',
    title: 'Data Structures & Algorithms',
    focusLabel: 'Active daily practice',
    description:
      'Strengthening problem-solving intuition in Java by focusing on clean reasoning, edge cases, and time/space trade-offs.',
    topics: ['Java problem solving', 'Graphs & trees', 'Dynamic programming', 'Complexity analysis'],
  },
  {
    id: 'cs-core',
    index: '02',
    title: 'Computer Science Fundamentals',
    focusLabel: 'Core coursework & self-study',
    description:
      'Building a durable foundation in how computers, networks, and storage engines operate beneath high-level frameworks.',
    topics: [
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
      'Design & Analysis of Algorithms',
    ],
  },
  {
    id: 'backend-systems',
    index: '03',
    title: 'Backend & Systems Design',
    focusLabel: 'Long-term engineering direction',
    description:
      'Moving from working single-app APIs toward deeper thinking about architecture, reliability, and scaling trade-offs.',
    topics: [
      'Backend architecture',
      'API & database design',
      'Scalability fundamentals',
      'Distributed systems concepts',
    ],
  },
  {
    id: 'ai-ml',
    index: '04',
    title: 'AI & Machine Learning',
    focusLabel: 'Evolving area of curiosity',
    description:
      'Expanding beyond API integration to understand the principles, evaluation methods, and architectures behind modern intelligent systems.',
    topics: [
      'ML fundamentals',
      'Large Language Models',
      'Retrieval-Augmented Generation (RAG)',
      'AI agents & LLM evaluation',
    ],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'btech',
    period: 'Aug 2024 – Present',
    title: 'B.Tech in Information Technology',
    context: 'Narula Institute of Technology · CGPA 8.65/10',
    description:
      'Building core CS fundamentals across Operating Systems, DBMS, Computer Networks, OOP, and Design & Analysis of Algorithms alongside independent software projects.',
    type: 'ongoing',
  },
  {
    id: 'web3-exploration',
    period: 'Earlier Exploration',
    title: 'Smart Contracts & Hackathon Projects',
    context: 'Solidity · Foundry · EVM',
    description:
      'Explored decentralized systems by building VeilSwap and KarmaLedger, practicing fuzz/invariant testing and cryptographic attestation flows during independent and hackathon builds.',
    type: 'completed',
  },
  {
    id: 'fullstack-builds',
    period: 'Recent Builds',
    title: 'Full-Stack Applications & Engineering Rigor',
    context: 'JDReady & Scribly · Node.js, Express, Next.js, MongoDB, Redis',
    description:
      'Focused squarely on backend and full-stack software engineering — implementing auth token lifecycles, Zod validation, Redis sliding-window rate limiting, LLM caching, 81 Vitest tests, and GitHub Actions CI.',
    type: 'completed',
  },
  {
    id: 'dsa-practice',
    period: 'Ongoing',
    title: 'Consistent DSA & Problem Solving',
    context: 'Java · 221 LeetCode problems solved (61 Medium/Hard)',
    description:
      'Regularly practicing algorithmic thinking, pattern recognition, and complexity analysis in Java to prepare for technical engineering roles and fellowships.',
    type: 'ongoing',
  },
  {
    id: 'next-chapter',
    period: 'What’s Next',
    title: 'Open Source, Fellowships & Internships',
    context: 'MLH Fellowship · Software Engineering Internships · Community',
    description:
      'Reserved space for future open-source contributions, collaborative fellowship work, engineering internships, and technical writing as I grow with the developer community.',
    type: 'horizon',
  },
];
