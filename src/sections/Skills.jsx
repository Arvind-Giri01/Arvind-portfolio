import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { skillCategories } from '../data/skills'

export default function Skills() {
  const [active, setActive] = useState(skillCategories[0].id)
  const category = skillCategories.find((c) => c.id === active)

  return (
    <section id="skills" className="section-padding bg-surface/40">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto"
      >
        <p className="text-accent font-mono text-sm">02 · Skills</p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-3">
          My <span className="text-gradient">technical toolkit</span>
        </h2>
      </motion.div>

      <div className="mt-12 max-w-4xl mx-auto glass rounded-2xl shadow-card overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 overflow-x-auto">
          <div className="flex gap-2 mr-3">
            <span className="h-3 w-3 rounded-full bg-red-400/70" />
            <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
            <span className="h-3 w-3 rounded-full bg-green-400/70" />
          </div>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={active === cat.id}
              onClick={() => setActive(cat.id)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                active === cat.id ? 'bg-brand-gradient text-white' : 'text-muted hover:text-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="p-6 sm:p-8">
          <p className="font-mono text-xs text-muted mb-6">
            <span className="text-accent">$</span> {category.prompt}
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid sm:grid-cols-2 gap-x-8 gap-y-6"
            >
              {category.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between gap-2 text-sm mb-2">
                    <span className="text-slate-200">{skill.name}</span>
                    {skill.level !== undefined && (
                      <span className="text-muted font-mono">{skill.level}%</span>
                    )}
                  </div>
                  {skill.level !== undefined && (
                    <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full rounded-full bg-brand-gradient"
                      />
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
