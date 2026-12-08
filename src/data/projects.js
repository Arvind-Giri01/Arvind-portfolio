export const projects = [
  {
    id: 'resumeiq-ai',
    title: 'ResumeIQ AI',
    tagline: 'AI Powered Resume Analyzer',
    description:
      'A full-stack AI-powered resume analysis platform that lets users upload resumes and receive intelligent ATS optimization insights, keyword recommendations, job-description compatibility analysis, ATS scores, and interview preparation questions using Gemini AI.',
    tech: ['React.js', 'Express.js', 'Node.js', 'MongoDB', 'Gemini AI', 'Tailwind CSS'],
    features: [
      'Resume upload',
      'AI analysis engine',
      'ATS score visualization',
      'Keyword recommendations',
      'Interview question generation',
      'Responsive dashboard',
    ],
    category: 'ai',
    liveUrl: 'https://resumeiq-ai-arvind.onrender.com/',
    githubUrl: 'https://github.com/Arvind-Giri01/resumeiq-ai',
    featured: true,
    preview: '/project-resumeiq.png',
  },
  {
    id: 'skillbridge',
    title: 'SkillBridge',
    tagline: 'NGO & Volunteer Management Platform',
    description:
      'A full-stack NGO and volunteer management platform with secure authentication, role-based access, volunteer opportunity management, and responsive user interfaces.',
    tech: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS'],
    features: [
      'Secure authentication',
      'Role-based authorization',
      'Volunteer management',
      'Opportunity tracking',
      'REST API integration',
      'Team collaboration with Git/GitHub',
    ],
    category: 'fullstack',
    liveUrl: 'https://skill-bridge-beta-navy.vercel.app',
    githubUrl: 'https://github.com/Arvind-Giri01/SkillBridge',
    featured: true,
    preview: '/project-skillbridge.png',
  },
  {
    id: 'signal-heist',
    title: 'Signal Heist',
    tagline: 'Real-Time Multiplayer Strategy Game',
    description:
      'A seven-round browser strategy game for two to four players. Players join using room codes, and the server keeps game state and scores synchronized across clients.',
    tech: ['WebSockets'],
    features: ['Room-code lobbies', 'Synchronized game state', 'Real-time scoring'],
    category: 'fullstack',
    liveUrl: 'https://signal-heist-arena.onrender.com/',
    githubUrl: 'https://github.com/Arvind-Giri01/signal-heist',
    preview: '/project-signal-heist.webp',
  },
  {
    id: 'shelfswap',
    title: 'ShelfSwap Refund Safety Console',
    tagline: 'Customer Support Guardrail Evaluation',
    description:
      'A simulated support console that replays refund requests and checks whether it blocks risky requests while still handling legitimate ones. Three scripted runs improved from 0/8 to 5/8 to 8/8.',
    tech: [],
    features: ['Scripted scenarios', 'Four risky requests blocked', '8/8 final evaluation'],
    category: 'evals',
    liveUrl: 'https://famous-tapioca-7fd0e8.netlify.app/',
    preview: '/project-shelfswap.webp',
  },
  {
    id: 'thanksgiving-flight-evals',
    title: 'Thanksgiving Flight Evals',
    tagline: 'SQL Regression Testing',
    description:
      'An evaluation harness for Thanksgiving flight queries. Six SQL checks compare query results with expected answers. The checks caught four regressions, and the final run passed all six.',
    tech: ['SQL'],
    features: ['Six evaluation checks', 'Four regressions fixed', '6/6 final evaluation'],
    category: 'evals',
    liveUrl: 'https://thanksgiving-flight-evals.netlify.app/?run=2',
    preview: '/project-flight-evals.webp',
  },
]

export const filters = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'ai', label: 'AI/ML' },
  { id: 'evals', label: 'Data & Evals' },
]
