import { motion } from 'framer-motion'
import { FiCheckCircle, FiFolder, FiCpu, FiAward } from 'react-icons/fi'

const stats = [
  { icon: FiCheckCircle, value: '200+', label: 'Handshake AI Tasks' },
  { icon: FiFolder, value: '4', label: 'Handshake AI Projects' },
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
            Software engineering and <span className="text-gradient">applied AI</span>
          </h2>
          <p className="mt-6 text-slate-400 leading-relaxed">
            I&apos;m a Software Engineer with a background in Computer Science and Engineering and
            hands-on experience in full-stack development, AI evaluation, and software quality assurance.
          </p>
          <p className="mt-4 text-slate-400 leading-relaxed">
            As a Handshake AI Fellow, I completed 200+ tasks across four projects involving LLM
            response evaluation, coding-agent assessment, and technical requirements validation.
            I assessed accuracy, relevance, reasoning, and instruction-following, investigated issues
            in code and model outputs, and provided structured feedback.
          </p>
          <p className="mt-4 text-slate-400 leading-relaxed">
            I build full-stack applications using React, Node.js, Express, MongoDB, and REST APIs.
            One example is ResumeIQ AI, a Gemini-powered application that analyzes resumes against
            job descriptions and suggests improvements. My toolkit also includes Python, JavaScript,
            Git, and automated testing.
          </p>
          <p className="mt-4 text-slate-400 leading-relaxed">
            I&apos;m interested in roles where I can build reliable software and improve the quality of
            AI systems through evaluation, testing, and data quality work.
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
