import { motion } from 'framer-motion'
import { FiBookOpen } from 'react-icons/fi'
import { education } from '../data/education'

export default function Education() {
  return (
    <section id="education" className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto"
      >
        <p className="text-accent font-mono text-sm">05 · Education</p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-3">
          Academic <span className="text-gradient">background</span>
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-3 gap-6 mt-12 max-w-5xl mx-auto">
        {education.map((edu, i) => (
          <motion.div
            key={edu.degree}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: i * 0.12, duration: 0.6 }}
            whileHover={{ y: -6 }}
            className="glass glow-border rounded-2xl p-6"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient shadow-glow">
              <FiBookOpen className="text-white" size={18} />
            </div>
            <h3 className="font-display font-semibold text-white mt-4 leading-snug">{edu.degree}</h3>
            <p className="text-sm text-muted mt-2">{edu.institution}</p>
            <p className="text-xs font-mono text-accent mt-3">{edu.period}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
