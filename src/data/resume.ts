export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  year: string;
  repoUrl: string;
  summary: string;
  highlights: string[];
  stack: string[];
  architecture: {
    stage: string;
    detail: string;
  }[];
  metricLabel: string;
  metricValue: string;
}

export interface ExperienceItem {
  id: string;
  num: string;
  company: string;
  role: string;
  period: string;
  year: string;
  location: string;
  bullets: string[];
  stack: string[];
}

export interface AchievementItem {
  id: string;
  tag: string;
  title: string;
  organization: string;
  year: string;
  description: string;
  highlightMetric: string;
  link?: string;
}

export interface CodingProfileItem {
  id: string;
  platform: string;
  metric: string;
  subtext: string;
  year: string;
  url: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  badge: string;
  year: string;
  credentialId: string;
  category: 'AI & Data' | 'Engineering';
  driveUrl: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface SkillGroup {
  category: string;
  code: string;
  items: string[];
}

export const PROFILE = {
  firstName: 'Abhinav',
  lastName: 'Praveen',
  fullName: 'Abhinav Praveen',
  role: 'AI & Data Science Undergraduate · Full-Stack & LLM Engineer',
  location: 'Coimbatore, India',
  college: 'Sri Eshwar College of Engineering',
  summary:
    'B.Tech. AI & Data Science undergraduate skilled in Python, Java, SQL, and full-stack development. Experienced in building data-driven applications and AI-powered solutions, with interests in machine learning, LLMs, and cloud technologies.',
  phoneDisplay: '+91 9789764427',
  phoneHref: 'tel:+919789764427',
  email: 'abhinavpraveen.2024aids@sece.ac.in',
  github: 'https://github.com/Abhinav-Praveen004',
  linkedin: 'https://www.linkedin.com/in/abhinav-praveen-65951433b/',
  photoUrl: '/images/abhinav-profile.jpg',
  resumeUrl: '/Abhinav_Praveen_Resume.pdf',
  availability: 'Available for AI & Full-Stack Internships',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'athletehub',
    num: '01',
    title: 'AthleteHub',
    subtitle: 'AI-Powered Sports Talent Assessment Platform',
    year: '2026',
    repoUrl: 'https://github.com/Abhinav-Praveen004/AthletePulse-Final.git',
    summary:
      'Built an AI-powered sports recruitment platform with automated video analysis, talent leaderboards, community engagement, and trainer scouting dashboards.',
    highlights: [
      'AI-driven video assessment & automated athlete scoring pipeline',
      'Trainer discovery, shortlisting & scouting dashboards',
      'OCR-based certificate verification & role-based RLS access',
    ],
    stack: ['React', 'TypeScript', 'Supabase', 'Google Gemini', 'AI Video Analysis'],
    architecture: [
      { stage: '01 Ingest', detail: 'Athlete video upload & Supabase Storage' },
      { stage: '02 Vision AI', detail: 'Google Gemini biomechanical scoring' },
      { stage: '03 Verify', detail: 'AI/OCR credential checks & RLS auth' },
      { stage: '04 Scout', detail: 'Real-time leaderboards & trainer connect' },
    ],
    metricLabel: 'Domain',
    metricValue: 'Sports AI & Scouting',
  },
  {
    id: 'legalmind-ai',
    num: '02',
    title: 'LegalMind AI',
    subtitle: 'AI-Powered Legal Document Analyser',
    year: '2026',
    repoUrl: 'https://github.com/Abhinav-Praveen004/LegalMind--AI.git',
    summary:
      'Developed a multi-agent legal analysis system using LangGraph, Gemini 2.5 Flash, FastAPI, Next.js, and ChromaDB for contract risk analysis and RAG-based document querying.',
    highlights: [
      'Multi-agent orchestration via LangGraph state workflows',
      'Vector indexing & contextual retrieval with ChromaDB RAG',
      'Automated contract clause risk scoring & interactive Q&A',
    ],
    stack: ['LangGraph', 'Gemini 2.5 Flash', 'FastAPI', 'Next.js', 'ChromaDB'],
    architecture: [
      { stage: '01 Parse', detail: 'Contract chunking & vector embeddings' },
      { stage: '02 Index', detail: 'ChromaDB semantic retrieval layer' },
      { stage: '03 Agents', detail: 'LangGraph + Gemini 2.5 Flash audit' },
      { stage: '04 Surface', detail: 'FastAPI streaming to Next.js UI' },
    ],
    metricLabel: 'Architecture',
    metricValue: 'Multi-Agent RAG',
  },
  {
    id: 'learnflow',
    num: '03',
    title: 'LearnFlow',
    subtitle: 'AI-Powered Adaptive Learning Platform',
    year: '2026',
    repoUrl: 'https://github.com/Abhinav-Praveen004/LearnFlow-AI.git',
    summary:
      'Built a full-stack AI learning platform with adaptive course generation, real-time tutoring, multimodal study tools, secure authentication, and interactive dashboards.',
    highlights: [
      'Dynamic curriculum & adaptive module generation',
      'Real-time AI tutoring paired with multimodal study tools',
      'Secure authentication & interactive progress dashboards',
    ],
    stack: ['React', 'Full-Stack', 'Adaptive AI', 'Multimodal', 'JWT Auth'],
    architecture: [
      { stage: '01 Profile', detail: 'Learner goals & skill baseline' },
      { stage: '02 Generate', detail: 'Adaptive structured course graph' },
      { stage: '03 Tutor', detail: 'Real-time multimodal Q&A assistant' },
      { stage: '04 Track', detail: 'Authenticated mastery dashboards' },
    ],
    metricLabel: 'Focus',
    metricValue: 'EdTech & Multimodal',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'agilisium',
    num: '01',
    company: 'Agilisium Consulting India Pvt. Ltd.',
    role: 'AI / Full-Stack Development Intern',
    period: 'May 2026 – June 2026',
    year: '2026',
    location: 'Chennai, India',
    bullets: [
      'Developed AthletePulse, an AI-powered sports talent assessment and recruitment platform using React, TypeScript, Supabase, and Google Gemini for AI-driven video analysis, athlete scoring, and recruitment.',
      'Implemented trainer discovery and shortlisting, AI/OCR-based certificate verification, real-time connection workflows, community engagement, and secure role-based data access using Supabase RLS and Storage.',
    ],
    stack: ['React', 'TypeScript', 'Supabase', 'Google Gemini', 'RLS & Storage', 'AI / OCR'],
  },
  {
    id: 'algotutor',
    num: '02',
    company: 'AlgoTutor',
    role: 'MERN Stack Development Intern',
    period: 'December 2025',
    year: '2025',
    location: 'Remote',
    bullets: [
      'Completed a one-month MERN Stack internship (December 1–19, 2025), developing a full-stack shopping system using MongoDB, Express.js, React, and Node.js.',
    ],
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'REST APIs'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'nptel-top-1',
    tag: 'National Rank · Top 1%',
    title: 'NPTEL Design Thinking – A Primer (Elite Certification)',
    organization: 'IIT Madras · SWAYAM',
    year: '2026',
    description:
      'Secured Top 1% rank nationally (Elite Certification with a consolidated score of 90% out of 7,204 certified candidates) in NPTEL’s Design Thinking – A Primer course conducted by IIT Madras.',
    highlightMetric: 'Top 1% · 90%',
    link: 'https://drive.google.com/file/d/1reNK6Ja6pa7tk6cN5ESWgazs4eVVfWXg/view?usp=sharing',
  },
  {
    id: 'india-innovates',
    tag: 'National Finalist',
    title: 'India Innovates 2026 — AI Cybersecurity Solution',
    organization: 'India Innovates (National Level)',
    year: '2026',
    description:
      'Secured Finalist at India Innovates 2026 (National Level) by presenting an AI-powered cybersecurity solution for instantaneous threat detection and mitigation.',
    highlightMetric: 'Finalist · 2026',
  },
];

export const CODING_PROFILES: CodingProfileItem[] = [
  {
    id: 'leetcode',
    platform: 'LeetCode',
    metric: '1,934 Rating (Top 3.75%)',
    subtext: '110+ algorithmic problems solved',
    year: '2026',
    url: 'https://leetcode.com/u/abhinav_praveen06/',
  },
  {
    id: 'skillrack',
    platform: 'SkillRack',
    metric: '650+ Solved',
    subtext: 'Algorithmic problem solving',
    year: '2026',
    url: 'https://www.skillrack.com/faces/resume.xhtml?id=514345&key=225b24e60e2dcc0c87a1acaa2e6ee6b84f8bc619',
  },
  {
    id: 'hackerrank',
    platform: 'HackerRank',
    metric: 'SQL Certified',
    subtext: 'Verified SQL (Intermediate) profile',
    year: '2026',
    url: 'https://www.hackerrank.com/profile/abhinavpraveen06',
  },
  {
    id: 'trailhead',
    platform: 'Salesforce Trailhead',
    metric: '3,800+ Points · 17 Badges',
    subtext: 'Cloud & CRM platform modules',
    year: '2026',
    url: 'https://www.salesforce.com/trailblazer/poizmec6ft8s09zah5',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-design-thinking',
    title: 'Design Thinking – A Primer',
    issuer: 'NPTEL (IIT Madras)',
    badge: 'Elite · Top 1% · Score 90%',
    year: '2026',
    credentialId: 'NPTEL26MG51S353701646',
    category: 'AI & Data',
    driveUrl:
      'https://drive.google.com/file/d/1reNK6Ja6pa7tk6cN5ESWgazs4eVVfWXg/view?usp=sharing',
  },
  {
    id: 'microsoft-powerbi',
    title: 'Harnessing the Power of Data with Power BI',
    issuer: 'Microsoft (Coursera)',
    badge: 'Microsoft Certified Course',
    year: '2025',
    credentialId: 'TC2JJD3AZ1AX',
    category: 'AI & Data',
    driveUrl:
      'https://drive.google.com/file/d/1Rihs3ltpPxrFXtiNxPttWnwJdgHRQaLK/view?usp=sharing',
  },
  {
    id: 'nsdc-ml',
    title: 'Machine Learning',
    issuer: 'NSDC · Skill India',
    badge: 'Grade A',
    year: '2025',
    credentialId: 'ahi7kwakt89nvw9b',
    category: 'AI & Data',
    driveUrl:
      'https://drive.google.com/file/d/1bS9T2EM4MuSE-QlbXm5O6z1VvH384z1y/view?usp=sharing',
  },
  {
    id: 'hackerrank-sql',
    title: 'SQL (Intermediate)',
    issuer: 'HackerRank',
    badge: 'Skill Assessment',
    year: '2025',
    credentialId: '86AB2C2D9498',
    category: 'Engineering',
    driveUrl:
      'https://drive.google.com/file/d/18WW_nLh0G4i9SsL592xr6mId0dxK600K/view?usp=sharing',
  },
  {
    id: 'udemy-python',
    title: 'Python Programming',
    issuer: 'Udemy',
    badge: 'Course Completion',
    year: '2025',
    credentialId: 'UC-2bb3ab9e-6de2-4c0c-869f-e124688b0378',
    category: 'Engineering',
    driveUrl:
      'https://drive.google.com/file/d/1gwjmMM52i8S-nowKcqjsMvlg7TGu1qUN/view?usp=sharing',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech., Artificial Intelligence & Data Science',
    institution: 'Sri Eshwar College of Engineering',
    period: '2024 – 2028',
    score: 'CGPA: 7.54',
  },
  {
    id: 'hsc',
    degree: 'HSC (Higher Secondary)',
    institution: 'Chavara Vidya Bhavan Hr Secondary School, Coimbatore',
    period: '2023 – 2024',
    score: '94%',
  },
  {
    id: 'sslc',
    degree: 'SSLC (Secondary)',
    institution: 'Chavara Vidya Bhavan Hr Secondary School, Coimbatore',
    period: '2021 – 2022',
    score: '92%',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    code: '01',
    items: ['C', 'C++', 'Python', 'SQL', 'Java'],
  },
  {
    category: 'Core Concepts',
    code: '02',
    items: ['DBMS', 'Object-Oriented Programming (OOP)', 'Operating Systems', 'Computer Networks'],
  },
  {
    category: 'Web Development',
    code: '03',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'React.js',
      'Node.js',
      'Express.js',
      'REST APIs',
      'WebSocket',
      'JWT',
    ],
  },
  {
    category: 'Databases',
    code: '04',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Supabase'],
  },
  {
    category: 'AI / ML',
    code: '05',
    items: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Scikit-learn',
      'Data Preprocessing',
      'Feature Engineering',
      'Prompt Engineering',
    ],
  },
  {
    category: 'Frameworks & Tools',
    code: '06',
    items: [
      'Django',
      'React',
      'FastAPI',
      'Git',
      'GitHub',
      'VS Code',
      'Jupyter Notebook',
      'Google Colab',
      'Power BI',
      'CI/CD',
    ],
  },
];

export const MARQUEE_STACK = [
  'Python',
  'TypeScript',
  'React.js',
  'Next.js',
  'FastAPI',
  'LangGraph',
  'Google Gemini',
  'ChromaDB',
  'Supabase',
  'PostgreSQL',
  'MongoDB',
  'Node.js',
  'Scikit-learn',
  'Power BI',
];
