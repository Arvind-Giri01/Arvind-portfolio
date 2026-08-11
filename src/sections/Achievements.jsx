import { motion } from 'framer-motion'
import { achievements } from '../data/achievements'

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding bg-surface/40">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto"
      >
        <p className="text-accent font-mono text-sm">06 · Highlights</p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-3">
          Core <span className="text-gradient">strengths</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-12">
        {achievements.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: i * 0.06, duration: 0.5 }}
            whileHover={{ y: -6, boxShadow: '0 0 30px rgba(56,189,248,0.25)' }}
            className="glass rounded-2xl p-5 text-center"
          >
            <item.icon className="mx-auto text-accent" size={24} />
            <p className="font-display text-sm font-semibold text-white mt-3">{item.title}</p>
            <p className="text-xs text-muted mt-1.5 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
