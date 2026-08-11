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
    liveUrl: '',
    githubUrl: '',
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
    githubUrl: '',
    featured: true,
    preview: '/project-skillbridge.png',
  },
]

export const miniProjects = [
  {
    id: 'landing-page',
    title: 'Responsive Landing Page',
    description: 'A pixel-perfect, fully responsive marketing landing page built with modern CSS layout techniques.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'frontend',
  },
  {
    id: 'stopwatch',
    title: 'Stopwatch Web App',
    description: 'A precision stopwatch with lap tracking, built using vanilla JavaScript and DOM manipulation.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'frontend',
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic-Tac-Toe Game',
    description: 'An interactive two-player game with win detection and smooth UI state handling.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'frontend',
  },
]

export const filters = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'ai', label: 'AI/ML' },
  { id: 'frontend', label: 'Frontend' },
]
