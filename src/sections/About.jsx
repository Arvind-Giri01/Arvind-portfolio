import { motion } from 'framer-motion'
import { FiBriefcase, FiFolder, FiCpu, FiAward } from 'react-icons/fi'

const stats = [
  { icon: FiBriefcase, value: '2+', label: 'Internships' },
  { icon: FiFolder, value: '10+', label: 'Projects' },
  { icon: FiCpu, value: 'Full Stack + AI', label: 'Skill Set' },
  { icon: FiAward, value: '2026', label: 'B.Tech Graduate' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
  }),
}

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <p className="text-accent font-mono text-sm">01 · About Me</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-3">
            Turning ideas into <span className="text-gradient">working software</span>
          </h2>
          <p className="mt-6 text-slate-400 leading-relaxed">
            I'm a Full Stack Developer who enjoys owning a feature from database schema to pixel.
            My day-to-day toolkit is HTML5, CSS3, JavaScript, React.js, Node.js, Express.js, and
            MongoDB — and I pay as much attention to clean API design and authentication as I do
            to how an interface feels to use.
          </p>
          <p className="mt-4 text-slate-400 leading-relaxed">
            Outside of standard full-stack work, I'm drawn to intelligent systems: I've wired AI
            models into production-style apps and experimented with computer vision and face
            recognition. I stay close to modern engineering practices so the things I build stay
            efficient, secure, and genuinely useful to the people using them.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 gap-5"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              custom={i}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="glass glow-border rounded-2xl p-6 text-center"
            >
              <stat.icon className="mx-auto text-accent" size={26} />
              <p className="font-display font-bold text-2xl text-white mt-3">{stat.value}</p>
              <p className="text-sm text-muted mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
