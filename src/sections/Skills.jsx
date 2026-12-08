import { motion } from 'framer-motion'
import { skillCategories } from '../data/skills'

export default function Skills() {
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

      <div className="mt-12 max-w-5xl mx-auto grid gap-5 md:grid-cols-2">
        {skillCategories.map(({ label, skills }) => (
          <article key={label} className="glass rounded-2xl p-5 sm:p-6 shadow-card">
            <h3 className="font-display font-semibold text-lg text-white">{label}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full bg-white/5 px-3 py-1.5 text-sm text-slate-200"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
