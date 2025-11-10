import Link from 'next/link'
import { Github, Linkedin, Twitter, Mail, ArrowRight } from 'lucide-react'

/**
 * Footer Component
 * Creative footer with gradient design
 */
export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com',
      label: 'GitHub',
    },
    {
      icon: Linkedin,
      href: 'https://linkedin.com',
      label: 'LinkedIn',
    },
    {
      icon: Twitter,
      href: 'https://twitter.com',
      label: 'Twitter',
    },
    {
      icon: Mail,
      href: 'mailto:hello@mohamedshehata.dev',
      label: 'Email',
    },
  ]

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 dark:from-slate-950 dark:to-slate-950 border-t border-cyan-500/10 relative overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* About Section */}
          <div>
            <h3 className="font-bold text-lg bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-4">
              Mohamed Shehata
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Senior Backend Engineer building secure, scalable systems with Laravel. Specializing in APIs, security, and developer tools.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                  <span className="w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-4 transition-all" />
                  About
                </a>
              </li>
              <li>
                <a href="#projects" className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                  <span className="w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-4 transition-all" />
                  Projects
                </a>
              </li>
              <li>
                <a href="#blog" className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                  <span className="w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-4 transition-all" />
                  Blog
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                  <span className="w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-4 transition-all" />
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-bold text-lg text-white mb-4">Connect</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-lg text-cyan-400 hover:text-cyan-300 hover:border-cyan-500/40 hover:scale-110 transition-all"
                  >
                    <Icon size={20} />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-cyan-500/10 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500">
              © {currentYear} Mohamed Shehata. All rights reserved.
            </p>
            <a
              href="#contact"
              className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-2 group"
            >
              Get in touch
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
