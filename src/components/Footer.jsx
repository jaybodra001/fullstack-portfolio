import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { SOCIAL_LINKS } from '../utils/constants'

const ICON_MAP = { github: FiGithub, linkedin: FiLinkedin, email: FiMail }

export default function Footer() {
  return (
    <footer className="border-t border-fg/5 py-8 bg-bg">
      <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-5">
        <p className="text-muted text-sm">
          Designed &amp; built by{' '}
          <span className="text-fg font-semibold">Jay Bodra</span> © 2026
        </p>

        <div className="flex gap-3">
          {SOCIAL_LINKS.map(({ label, href, icon }) => {
            const Icon = ICON_MAP[icon]
            return (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? '_self' : '_blank'}
                rel="noopener noreferrer"
                title={label}
                className="w-10 h-10 rounded-full bg-bg-card border border-fg/5 flex items-center justify-center
                           text-accent transition-all duration-300 hover:bg-accent hover:text-bg hover:scale-110"
              >
                <Icon size={16} />
              </a>
            )
          })}
        </div>
      </div>
    </footer>
  )
}
