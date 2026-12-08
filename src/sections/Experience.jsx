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
          Where I've <span className="text-gradient">put in the work</span>
        </h2>
      </motion.div>

      <div className="relative mt-16 max-w-3xl mx-auto">
        <div className="absolute left-[19px] sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent2 to-transparent sm:-translate-x-1/2" />

        <div className="space-y-12">
          {experience.map((job, i) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className={`relative flex sm:items-start gap-6 sm:gap-0 ${
                i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
              }`}
            >
              <div className="absolute left-0 sm:left-1/2 top-1 flex h-10 w-10 -translate-x-0 sm:-translate-x-1/2 items-center justify-center rounded-full bg-brand-gradient shadow-glow shrink-0">
                <FiBriefcase className="text-white" size={16} />
              </div>

              <div className={`sm:w-1/2 ${i % 2 === 0 ? 'sm:pr-12' : 'sm:pl-12'} pl-16 sm:pl-0`}>
                <div className="glass glow-border rounded-2xl p-6">
                  <p className="font-mono text-xs text-accent">{job.period}</p>
                  <h3 className="font-display font-semibold text-lg text-white mt-2">{job.role}</h3>
                  <p className="text-sm text-muted mb-4">{job.company} · {job.type}</p>
                  <ul className="space-y-2">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-2 text-sm text-slate-400">
                        <span className="text-accent mt-1.5 h-1 w-1 rounded-full bg-accent shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
