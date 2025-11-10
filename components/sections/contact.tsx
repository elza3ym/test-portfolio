'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Mail, Linkedin, Github, Twitter, ArrowRight, Send } from 'lucide-react'

/**
 * Contact Section Component
 * Creative contact form with gradient design
 */
export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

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
    <section id="contact" className="py-24 bg-gradient-to-b from-slate-900 via-slate-900 to-blue-900 dark:from-slate-950 dark:via-slate-950 dark:to-blue-950 relative overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-5xl sm:text-6xl font-bold mb-6 text-white">Let's Work Together</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Have a project in mind? I'm always interested in hearing about new opportunities and collaborations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-slate-800/50 to-blue-800/50 border border-cyan-500/20 p-8">
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5" />

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              {/* Name Input */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-900/50 border-cyan-500/20 text-white placeholder:text-slate-500 focus:border-cyan-500/40 focus:ring-cyan-500/20"
                />
              </div>

              {/* Email Input */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-900/50 border-cyan-500/20 text-white placeholder:text-slate-500 focus:border-cyan-500/40 focus:ring-cyan-500/20"
                />
              </div>

              {/* Message Textarea */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full bg-slate-900/50 border-cyan-500/20 text-white placeholder:text-slate-500 focus:border-cyan-500/40 focus:ring-cyan-500/20"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0"
              >
                Send Message
                <Send className="ml-2 h-5 w-5" />
              </Button>

              {/* Success Message */}
              {submitted && (
                <div className="p-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 rounded-lg text-sm border border-cyan-500/30">
                  ✓ Message sent successfully! I'll get back to you soon.
                </div>
              )}
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Direct Email */}
            <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-slate-800/50 to-blue-800/50 border border-cyan-500/20 p-6">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5" />
              <div className="relative z-10 flex gap-4">
                <div className="flex-shrink-0">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20">
                    <Mail className="w-6 h-6 text-cyan-400" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
                  <p className="text-slate-300 mb-3 text-sm">
                    For direct inquiries and project discussions.
                  </p>
                  <a
                    href="mailto:hello@mohamedshehata.dev"
                    className="text-cyan-400 font-semibold hover:text-cyan-300 transition-colors"
                  >
                    hello@mohamedshehata.dev
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-slate-800/50 to-blue-800/50 border border-cyan-500/20 p-6">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5" />
              <div className="relative z-10">
                <h3 className="text-lg font-semibold text-white mb-4">Connect</h3>
                <div className="flex gap-4">
                  {socialLinks.map((social) => {
                    const Icon = social.icon
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="p-3 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-lg text-cyan-400 hover:text-cyan-300 hover:border-cyan-500/40 hover:scale-110 transition-all"
                      >
                        <Icon size={20} />
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Availability */}
            <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-cyan-500 to-blue-500 p-6">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20" />
              <div className="relative z-10">
                <h3 className="text-lg font-semibold text-white mb-2">Availability</h3>
                <p className="text-white/90 text-sm">
                  Currently available for freelance projects, consulting, and open-source collaboration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
