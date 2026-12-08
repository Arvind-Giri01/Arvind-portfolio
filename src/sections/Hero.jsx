import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiDownload, FiArrowRight } from 'react-icons/fi'
import { FaReact, FaNodeJs, FaPython, FaGithub } from 'react-icons/fa'
import { SiMongodb } from 'react-icons/si'

const roles = ['Full Stack Developer', 'React Developer', 'Node.js Developer', 'AI/ML Enthusiast']

function useTypewriter(words, speed = 70, pause = 1400) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    } else {
      timeout = setTimeout(
        () => {
          setText((t) => (deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)))
        },
        deleting ? speed / 2 : speed
      )
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, speed, pause])

  return text
}

const floatIcons = [
  { Icon: FaReact, top: '10%', left: '4%', delay: 0, color: '#61DAFB' },
  { Icon: FaNodeJs, top: '68%', left: '2%', delay: 1.2, color: '#8CC84B' },
  { Icon: SiMongodb, top: '18%', left: '92%', delay: 0.6, color: '#47A248' },
  { Icon: FaPython, top: '78%', left: '90%', delay: 1.8, color: '#FFD43B' },
  { Icon: FaGithub, top: '46%', left: '96%', delay: 0.9, color: '#E6EBF5' },
]

export default function Hero() {
  const typed = useTypewriter(roles)

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-radial-fade overflow-hidden pt-24 pb-16"
    >
      {/* floating tech icons - desktop only for cleanliness */}
      <div className="absolute inset-0 hidden lg:block pointer-events-none">
        {floatIcons.map(({ Icon, top, left, delay, color }, i) => (
          <motion.div
            key={i}
            className="absolute opacity-30"
            style={{ top, left, color }}
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay }}
          >
            <Icon size={38} />
          </motion.div>
        ))}
      </div>

      <div className="section-padding !py-0 w-full grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-accent">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Open to Full-Time & Internship Roles
          </span>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl mt-6 leading-tight text-white">
            Hi, I'm <span className="text-gradient">Arvind Kumar</span>
          </h1>

          <div className="mt-4 h-9 font-mono text-lg sm:text-xl text-slate-300">
            <span className="text-accent">{'>'}</span> {typed}
            <span className="inline-block w-[2px] h-5 bg-accent ml-1 align-middle animate-blink" />
          </div>

          <p className="mt-6 max-w-xl text-slate-400 leading-relaxed">
            I design and ship full-stack products end to end — clean React interfaces, secure
            Node.js APIs, and thoughtful MongoDB data models. Lately I've been layering AI into
            that stack, from resume intelligence tools to computer vision experiments.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted font-mono">
            <span>📍 Ghaziabad, India</span>
            <span className="hidden sm:inline">·</span>
            <span>🎓 B.Tech CSE (IoT), 2026</span>
            <span className="hidden sm:inline">·</span>
            <span>💼 2 Internships completed</span>
          </div>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 font-medium text-white shadow-glow hover:opacity-90 transition-opacity"
            >
              View Projects <FiArrowRight />
            </a>
            <a
              href="/Arvind_Kumar_Resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-medium text-slate-200 hover:text-accent transition-colors"
            >
              Download Resume <FiDownload />
            </a>
          </div>
        </motion.div>

        {/* Signature element: developer terminal panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="relative mx-auto w-full max-w-md animate-float"
        >
          <div className="absolute -inset-6 rounded-3xl bg-brand-gradient opacity-20 blur-3xl" aria-hidden="true" />
          <div className="relative glass rounded-2xl shadow-card overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
              <span className="h-3 w-3 rounded-full bg-red-400/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
              <span className="h-3 w-3 rounded-full bg-green-400/70" />
              <span className="ml-3 text-xs text-muted font-mono">arvind@dev — zsh</span>
            </div>
            <div className="p-5 font-mono text-sm space-y-2 text-slate-300">
              <p><span className="text-accent">arvind@dev</span> <span className="text-slate-500">~</span> $ whoami</p>
              <p className="text-slate-400">Full Stack Developer · AI/ML Enthusiast</p>
              <p className="mt-3"><span className="text-accent">arvind@dev</span> <span className="text-slate-500">~</span> $ cat stack.json</p>
              <p className="text-slate-400">{'{ "frontend": "React", "backend": "Node.js", "db": "MongoDB", "ai": "Gemini" }'}</p>
              <p className="mt-3"><span className="text-accent">arvind@dev</span> <span className="text-slate-500">~</span> $ status</p>
              <p className="text-emerald-400">✓ Available for new opportunities</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
