export const skillCategories = [
  {
    id: 'languages',
    label: 'Languages',
    prompt: 'languages --list',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'JavaScript', level: 90 },
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 90 },
      { name: 'C++ (Basic)', level: 60 },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    prompt: 'frontend --stack',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'Tailwind CSS', level: 88 },
      { name: 'Bootstrap', level: 80 },
      { name: 'Responsive Design', level: 90 },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    prompt: 'backend --services',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Express.js', level: 88 },
      { name: 'FastAPI', level: 70 },
      { name: 'Flask', level: 68 },
      { name: 'REST APIs', level: 90 },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    prompt: 'databases --connect',
    skills: [
      { name: 'MongoDB', level: 85 },
      { name: 'MySQL', level: 75 },
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI / ML',
    prompt: 'ai --train',
    skills: [
      { name: 'OpenCV', level: 70 },
      { name: 'TensorFlow', level: 65 },
      { name: 'PyTorch', level: 60 },
      { name: 'Computer Vision', level: 68 },
      { name: 'Face Recognition', level: 65 },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    prompt: 'tools --which',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'GitHub', level: 90 },
      { name: 'Postman', level: 85 },
      { name: 'VS Code', level: 95 },
      { name: 'Vercel', level: 85 },
      { name: 'Netlify', level: 80 },
      { name: 'Arduino IDE', level: 55 },
      { name: 'MS Excel', level: 75 },
    ],
  },
]
