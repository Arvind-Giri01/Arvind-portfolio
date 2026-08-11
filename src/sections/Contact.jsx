import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'

// Replace these with your own EmailJS credentials.
// See README.md → "Setting up EmailJS" for step-by-step instructions.
const SERVICE_ID = 'YOUR_EMAILJS_SERVICE_ID'
const TEMPLATE_ID = 'YOUR_EMAILJS_TEMPLATE_ID'
const PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null) // 'sending' | 'success' | 'error'

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY)
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    } finally {
      setTimeout(() => setStatus(null), 4000)
    }
  }

  return (
    <section id="contact" className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto"
      >
        <p className="text-accent font-mono text-sm">07 · Contact</p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-3">
          Let's <span className="text-gradient">build something</span>
        </h2>
        <p className="mt-4 text-slate-400">
          Open to full-time roles, internships, and freelance collaborations. Send me a message
          and I'll get back to you within a day or two.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 mt-14 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <a
            href="mailto:arvind92029@gmail.com"
            className="flex items-center gap-4 glass glow-border rounded-2xl p-5 hover:-translate-y-1 transition-transform"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient shrink-0">
              <FiMail className="text-white" />
            </span>
            <div>
              <p className="text-xs text-muted">Email</p>
              <p className="text-sm text-slate-200 break-all">arvind92029@gmail.com</p>
            </div>
          </a>

          <a
            href="tel:+918292568703"
            className="flex items-center gap-4 glass glow-border rounded-2xl p-5 hover:-translate-y-1 transition-transform"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient shrink-0">
              <FiPhone className="text-white" />
            </span>
            <div>
              <p className="text-xs text-muted">Phone</p>
              <p className="text-sm text-slate-200">+91-8292568703</p>
            </div>
          </a>

          <a
            href="https://linkedin.com/in/arvind-kumar01"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 glass glow-border rounded-2xl p-5 hover:-translate-y-1 transition-transform"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient shrink-0">
              <FiLinkedin className="text-white" />
            </span>
            <div>
              <p className="text-xs text-muted">LinkedIn</p>
              <p className="text-sm text-slate-200">arvind-kumar01</p>
            </div>
          </a>

          <a
            href="https://github.com/Arvind-Giri01"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 glass glow-border rounded-2xl p-5 hover:-translate-y-1 transition-transform"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient shrink-0">
              <FiGithub className="text-white" />
            </span>
            <div>
              <p className="text-xs text-muted">GitHub</p>
              <p className="text-sm text-slate-200">Arvind-Giri01</p>
            </div>
          </a>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="glass rounded-2xl p-6 sm:p-8 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="text-xs text-muted">Name</label>
              <input
                id="name"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-slate-100 focus:border-accent outline-none"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-xs text-muted">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-slate-100 focus:border-accent outline-none"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="text-xs text-muted">Subject</label>
            <input
              id="subject"
              name="subject"
              required
              value={form.subject}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-slate-100 focus:border-accent outline-none"
              placeholder="What's this about?"
            />
          </div>

          <div>
            <label htmlFor="message" className="text-xs text-muted">Message</label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-slate-100 focus:border-accent outline-none resize-none"
              placeholder="Tell me about the opportunity..."
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 font-medium text-white shadow-glow hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Send Message'} <FiSend size={16} />
          </button>
        </motion.form>
      </div>

      <AnimatePresence>
        {status === 'success' && (
          <Toast icon={<FiCheckCircle />} text="Message sent — I'll reply soon!" tone="success" />
        )}
        {status === 'error' && (
          <Toast icon={<FiAlertCircle />} text="Something went wrong. Please try again." tone="error" />
        )}
      </AnimatePresence>
    </section>
  )
}

function Toast({ icon, text, tone }) {
  const toneClass = tone === 'success' ? 'border-emerald-400/40 text-emerald-300' : 'border-red-400/40 text-red-300'
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass border ${toneClass} rounded-full px-5 py-3 flex items-center gap-2 text-sm shadow-card`}
    >
      {icon} {text}
    </motion.div>
  )
}
