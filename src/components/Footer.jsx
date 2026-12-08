import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const quickLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface">
      <div className="section-padding !py-14 grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display font-bold text-lg text-white">Arvind Kumar</p>
          <p className="mt-2 text-sm text-muted max-w-xs">
            Software Engineer based in Ghaziabad, India. I build full-stack applications and evaluate
            AI systems, including LLMs and coding agents.
          </p>
        </div>

        <div>
          <p className="font-display text-sm font-semibold text-white mb-3">Quick Links</p>
          <ul className="space-y-2 text-sm text-muted">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-accent transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-semibold text-white mb-3">Connect</p>
          <div className="flex gap-3">
            <a
              href="https://linkedin.com/in/arvind-kumar01"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full glass text-slate-300 hover:text-accent transition-colors"
            >
              <FiLinkedin />
            </a>
            <a
              href="https://github.com/Arvind-Giri01"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full glass text-slate-300 hover:text-accent transition-colors"
            >
              <FiGithub />
            </a>
            <a
              href="mailto:arvind92029@gmail.com"
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full glass text-slate-300 hover:text-accent transition-colors"
            >
              <FiMail />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-6 text-center text-xs text-muted">
        © 2026 Arvind Kumar. All rights reserved.
      </div>
    </footer>
  )
}
