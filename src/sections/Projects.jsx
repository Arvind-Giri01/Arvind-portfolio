import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiExternalLink, FiGithub, FiCode } from 'react-icons/fi'
import { projects, miniProjects, filters } from '../data/projects'

function ProjectCard({ project }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6 }}
      className="glass glow-border rounded-2xl overflow-hidden flex flex-col"
    >
      {project.preview && (
        <div className="relative overflow-hidden">
          <img
            src={project.preview}
            alt={`${project.title} interface preview`}
            className="w-full aspect-[8/5] object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent" />
        </div>
      )}

      <div className="p-6 sm:p-7 flex flex-col flex-1">
      <p className="font-mono text-xs text-accent">{project.tagline}</p>
      <h3 className="font-display font-semibold text-xl text-white mt-2">{project.title}</h3>
      <p className="mt-3 text-sm text-slate-400 leading-relaxed flex-1">{project.description}</p>

      <div className="flex flex-wrap gap-2 mt-5">
        {project.tech.map((t) => (
          <span key={t} className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/5 text-slate-300">
            {t}
          </span>
        ))}
      </div>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-5 text-xs text-muted">
        {project.features.map((f) => (
          <li key={f} className="flex gap-1.5 items-center">
            <span className="h-1 w-1 rounded-full bg-accent shrink-0" />
            {f}
          </li>
        ))}
      </ul>

      <div className="flex gap-3 mt-6">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-4 py-2 text-xs font-medium text-white hover:opacity-90 transition-opacity"
          >
            Live Demo <FiExternalLink size={14} />
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs font-medium text-muted cursor-not-allowed">
            Live Demo <FiExternalLink size={14} />
          </span>
        )}
        <a
          href={project.githubUrl || '#'}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium text-slate-200 hover:text-accent transition-colors"
        >
          GitHub <FiGithub size={14} />
        </a>
      </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  )

  return (
    <section id="projects" className="section-padding bg-surface/40">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto"
      >
        <p className="text-accent font-mono text-sm">04 · Projects</p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-3">
          Things I've <span className="text-gradient">built and shipped</span>
        </h2>
      </motion.div>

      <div className="flex justify-center gap-2 mt-10 flex-wrap">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              filter === f.id ? 'bg-brand-gradient text-white' : 'glass text-muted hover:text-slate-200'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8 mt-10">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </div>

      {visible.length === 0 && (
        <p className="text-center text-muted mt-10">No projects in this category yet.</p>
      )}

      <div className="mt-16">
        <p className="font-display text-lg text-white text-center mb-8">Mini Projects</p>
        <div className="grid sm:grid-cols-3 gap-6">
          {miniProjects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="glass rounded-xl p-5"
            >
              <FiCode className="text-accent" size={22} />
              <h4 className="font-display font-medium text-white mt-3">{p.title}</h4>
              <p className="text-xs text-muted mt-2 leading-relaxed">{p.description}</p>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {p.tech.map((t) => (
                  <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-slate-400">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
