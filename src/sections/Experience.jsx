import { motion } from 'framer-motion'
import { FiBriefcase } from 'react-icons/fi'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto"
      >
        <p className="text-accent font-mono text-sm">03 · Experience</p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-3">
          Professional <span className="text-gradient">experience</span>
        </h2>
      </motion.div>

      <ol className="relative mt-12 max-w-3xl mx-auto space-y-6 before:absolute before:inset-y-3 before:left-4 before:w-px before:bg-gradient-to-b before:from-accent before:to-transparent">
        {experience.map((job) => (
          <motion.li
            key={job.company}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="relative pl-12 sm:pl-14"
          >
            <div aria-hidden="true" className="absolute left-0 top-5 flex size-8 items-center justify-center rounded-full bg-brand-gradient shadow-glow">
              <FiBriefcase className="text-white" size={15} />
            </div>

            <article className="glass glow-border rounded-2xl p-5 sm:p-6">
              <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                <div>
                  <h3 className="font-display font-semibold text-lg text-white">{job.role}</h3>
                  <p className="mt-1 text-sm text-slate-300">{job.company} · {job.type}</p>
                </div>
                <p className="font-mono text-xs text-accent">{job.period}</p>
              </header>
              <ul className="mt-4 list-disc space-y-2 pl-4 text-sm leading-relaxed text-slate-400 marker:text-accent">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
