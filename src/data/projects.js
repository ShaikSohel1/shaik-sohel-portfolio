export const PROFILE = {
  name: 'Shaik Sohel',
  role: 'Full-Stack Engineer',
  location: 'Hyderabad, India',
  email: 'shaiksohel823@gmail.com',
  githubUrl: 'https://github.com/ShaikSohel1',
  githubHandle: 'ShaikSohel1',
  linkedinUrl: 'https://www.linkedin.com/in/shaiksohel553/',
  linkedinHandle: 'shaiksohel553',
  resumeUrl: '/Sohel_Resume.pdf',
}

// Replace accessKey with your Web3Forms key (https://web3forms.com)
export const CONTACT_FORM = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
}

export const PROJECTS = [
  {
    id: 'tracepath',
    name: 'Tracepath',
    subtitle: 'AI Learning Management Platform',
    category: 'EdTech & AI',
    year: '2026',
    domain: 'ai-learning-management-platform.vercel.app',
    liveUrl: 'https://ai-learning-management-platform.vercel.app/',
    githubUrl: 'https://github.com/ShaikSohel1/ai-learning-management-platform',
    image: '/images/tracepath.png',
    summary:
      'A full-stack AI-assisted learning management system designed to turn broad technical goals into structured roadmaps, interactive modules, and measurable progress.',
    highlights: [
      'AI-assisted curriculum generation tailored into structured learning paths',
      'Interactive module views with milestone completion and progress tracking',
      'Clean Spring Boot REST API architecture backed by PostgreSQL',
      'Responsive React + Tailwind CSS interface optimized for focused study',
    ],
    stack: ['Java', 'Spring Boot', 'React', 'Tailwind CSS', 'PostgreSQL'],
    accent: 'purple',
  },
  {
    id: 'cloudvault',
    name: 'CloudVault',
    subtitle: 'Cloud File Storage System',
    category: 'Full-Stack SaaS',
    year: '2026',
    domain: 'cloud-file-storage-system-six.vercel.app',
    liveUrl: 'https://cloud-file-storage-system-six.vercel.app',
    githubUrl: 'https://github.com/ShaikSohel1/cloud-file-storage-system',
    image: '/images/cloudvault.png',
    summary:
      'A full-stack cloud drive engineered for fast, reliable file management with Supabase authentication, PostgreSQL metadata indexing, and an editorial, distraction-free workspace.',
    highlights: [
      'Drag-and-drop multi-file uploads with real-time progress feedback',
      'Live storage quota tracking & category-level usage analytics',
      'Complete preview, download, rename, favorite, and delete workflows',
      'RESTful Java & Spring Boot backend deployed on Render with Vercel frontend',
    ],
    stack: [
      'Java',
      'Spring Boot',
      'React',
      'Tailwind CSS',
      'Supabase Auth',
      'PostgreSQL',
      'Vercel',
      'Render',
    ],
    accent: 'blue',
  },
  {
    id: 'logpulse',
    name: 'Logpulse',
    subtitle: 'Smart Log Analyzer',
    category: 'Developer Diagnostics',
    year: '2026',
    domain: 'frontend-chi-sage-l5miczhhju.vercel.app',
    liveUrl: 'https://frontend-chi-sage-l5miczhhju.vercel.app/',
    githubUrl: 'https://github.com/ShaikSohel1/smart-log-analyzer-java',
    image: '/images/logpulse.png',
    summary:
      'An automated log ingestion and diagnostic insights platform built to surface error patterns, latency spikes, and service health metrics across distributed backend logs.',
    highlights: [
      'Automated log parsing, severity classification, and diagnostic summaries',
      'Multi-page routing with clean URL structure and responsive dashboards',
      'Instant light/dark mode toggling with persistent user preference',
      'Smooth reverse-waterfall transitions for effortless trace inspection',
    ],
    stack: ['Java', 'Spring Boot', 'React', 'Tailwind CSS', 'Neon PostgreSQL'],
    accent: 'emerald',
  },
]

export const FAQS = [
  {
    question: 'What roles are you looking for?',
    answer:
      'I am open to Full-Stack Engineer, Backend Engineer (Java / Spring Boot), and Software Development Engineer (SDE) roles where I can own features end-to-end—from database schema design and REST APIs to clean React interfaces and cloud deployment.',
  },
  {
    question: 'What is your primary tech stack?',
    answer:
      'My core stack centers on Java and Spring Boot for backend services, PostgreSQL (including Supabase and Neon) for relational data, and React, JavaScript, and Tailwind CSS on the frontend—paired with Docker, Linux, and GitHub Actions for delivery.',
  },
  {
    question: 'Where are you based & are you open to relocate?',
    answer:
      'I am based in Hyderabad, India, and I am open to relocating across major tech hubs in India as well as working in hybrid or remote engineering teams.',
  },
  {
    question: 'Can I see the source code and live demos for your projects?',
    answer:
      'Yes! All three flagship projects—CloudVault, Logpulse, and Tracepath—have public GitHub repositories with clean commit histories and documentation. CloudVault also has a live production deployment you can test right away.',
  },
  {
    question: 'What is your engineering & academic background?',
    answer:
      'I am completing my Integrated M.Tech in Software Engineering at VIT-AP University (2026, 8.05 CGPA), hold the Microsoft Azure Fundamentals (AZ-900) certification, and work with NxtWave (Trainee from April 2026, Full-time from July 2026) handling environment setup, log diagnostics, troubleshooting, and JavaScript instruction.',
  },
]
