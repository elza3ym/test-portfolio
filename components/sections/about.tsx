'use client'

import { Code2, Zap, Shield, Users, Rocket, Brain } from 'lucide-react'

/**
 * About Section Component
 * Creative design with gradient cards and modern layout
 */
export function About() {
  const achievements = [
    { label: '1M+', description: 'Daily Requests Handled' },
    { label: '60%', description: 'Response Time Reduction' },
    { label: '85%', description: 'Vulnerability Reduction' },
    { label: '10+', description: 'Developers Mentored' },
  ]

  const expertise = [
    {
      icon: Code2,
      title: 'Backend Development',
      description: 'Expert in Laravel, Node.js, and scalable API design',
    },
    {
      icon: Shield,
      title: 'Security',
      description: 'Implementing enterprise-grade security practices',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimizing systems for speed and efficiency',
    },
    {
      icon: Rocket,
      title: 'Scalability',
      description: 'Building systems that grow with your needs',
    },
    {
      icon: Users,
      title: 'Team Leadership',
      description: 'Mentoring and leading engineering teams',
    },
    {
      icon: Brain,
      title: 'Architecture',
      description: 'Designing robust, maintainable systems',
    },
  ]

  const techStack = [
    'Laravel',
    'PHP',
    'Node.js',
    'PostgreSQL',
    'Redis',
    'Docker',
    'Kubernetes',
    'AWS',
    'GraphQL',
    'REST APIs',
    'Git',
    'CI/CD',
  ]

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-slate-900 via-slate-900 to-blue-900 dark:from-slate-950 dark:via-slate-950 dark:to-blue-950 relative overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold mb-6 text-white">About Me</h2>
          <p className="text-xl text-slate-300 max-w-3xl leading-relaxed">
            I'm a Senior Backend Engineer with 7+ years of experience building secure, scalable systems. I specialize in creating robust APIs, implementing security best practices, and leading high-performing engineering teams.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="p-6 rounded-lg bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 hover:border-cyan-500/40 transition-all hover:scale-105"
            >
              <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
                {achievement.label}
              </div>
              <p className="text-sm text-slate-300">{achievement.description}</p>
            </div>
          ))}
        </div>

        {/* Expertise Grid */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white mb-8">Core Expertise</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {expertise.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={index}
                  className="p-6 rounded-lg bg-gradient-to-br from-slate-800/50 to-blue-800/50 border border-cyan-500/20 hover:border-cyan-500/40 transition-all hover:scale-105 group"
                >
                  <div className="mb-4 p-3 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 w-fit group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">{item.title}</h4>
                  <p className="text-sm text-slate-300">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Tech Stack */}
        <div>
          <h3 className="text-3xl font-bold text-white mb-8">Tech Stack</h3>
          <div className="flex flex-wrap gap-3">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-cyan-300 text-sm font-medium hover:border-cyan-500/60 hover:bg-gradient-to-r hover:from-cyan-500/30 hover:to-blue-500/30 transition-all cursor-default"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
