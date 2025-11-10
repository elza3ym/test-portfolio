'use client'

import { Star, TrendingUp, Zap, Github } from 'lucide-react'
import { Button } from '@/components/ui/button'

/**
 * Projects Section Component
 * Creative design with gradient cards and metrics
 */
export function Projects() {
  const projects = [
    {
      title: 'Laravel Security Framework',
      description: 'Enterprise-grade security framework for Laravel applications with advanced threat detection and prevention.',
      metrics: [
        { label: 'GitHub Stars', value: '2.4K' },
        { label: 'Downloads', value: '150K+' },
        { label: 'Security Score', value: 'A+' },
      ],
      tags: ['Laravel', 'Security', 'PHP'],
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      title: 'API Gateway Pro',
      description: 'High-performance API gateway handling 1M+ requests daily with intelligent routing and rate limiting.',
      metrics: [
        { label: 'Uptime', value: '99.99%' },
        { label: 'Throughput', value: '100K req/s' },
        { label: 'Latency', value: '<50ms' },
      ],
      tags: ['Node.js', 'Performance', 'Scalability'],
      gradient: 'from-blue-500 to-teal-500',
    },
    {
      title: 'Database Optimizer',
      description: 'Intelligent query optimization tool that reduced response times by 60% for complex database operations.',
      metrics: [
        { label: 'Performance Gain', value: '60%' },
        { label: 'Queries Optimized', value: '50K+' },
        { label: 'Users', value: '500+' },
      ],
      tags: ['PostgreSQL', 'Optimization', 'Analytics'],
      gradient: 'from-teal-500 to-cyan-500',
    },
  ]

  return (
    <section id="projects" className="py-24 bg-gradient-to-b from-blue-900 via-slate-900 to-slate-900 dark:from-blue-950 dark:via-slate-950 dark:to-slate-950 relative overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold mb-6 text-white">Featured Projects</h2>
          <p className="text-xl text-slate-300 max-w-3xl">
            A selection of projects that showcase my expertise in building scalable, secure, and high-performance systems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative rounded-xl overflow-hidden bg-gradient-to-br from-slate-800/50 to-blue-800/50 border border-cyan-500/20 hover:border-cyan-500/40 transition-all hover:scale-105 p-8"
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity`} />

              {/* Content */}
              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-slate-300">{project.description}</p>
                  </div>
                  <TrendingUp className="w-6 h-6 text-cyan-400 flex-shrink-0" />
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {project.metrics.map((metric, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-lg bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20"
                    >
                      <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-1">
                        {metric.value}
                      </div>
                      <p className="text-xs text-slate-400">{metric.label}</p>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-cyan-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA Button */}
                <Button
                  asChild
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0"
                >
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    View on GitHub
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <div className="mt-16 text-center">
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
          >
            <a href="https://github.com">View All Projects</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
