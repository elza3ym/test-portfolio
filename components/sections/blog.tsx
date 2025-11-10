'use client'

import { Clock, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

/**
 * Blog Section Component
 * Creative design with gradient cards and modern layout
 */
export function Blog() {
  const articles = [
    {
      title: 'Building Scalable APIs with Laravel: A Deep Dive',
      excerpt: 'Learn advanced techniques for building high-performance APIs that can handle millions of requests daily.',
      readTime: '12 min',
      date: 'Nov 8, 2024',
      category: 'Backend',
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      title: 'Security Best Practices for Production Systems',
      excerpt: 'Essential security patterns and practices every backend engineer should implement in production.',
      readTime: '15 min',
      date: 'Nov 5, 2024',
      category: 'Security',
      gradient: 'from-blue-500 to-teal-500',
    },
    {
      title: 'Database Optimization Strategies That Actually Work',
      excerpt: 'Proven techniques to optimize database queries and reduce response times by up to 80%.',
      readTime: '18 min',
      date: 'Oct 30, 2024',
      category: 'Performance',
      gradient: 'from-teal-500 to-cyan-500',
    },
    {
      title: 'Microservices Architecture: When and How to Use It',
      excerpt: 'A comprehensive guide to implementing microservices architecture in your organization.',
      readTime: '20 min',
      date: 'Oct 25, 2024',
      category: 'Architecture',
      gradient: 'from-cyan-500 to-blue-500',
    },
  ]

  return (
    <section id="blog" className="py-24 bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 dark:from-slate-950 dark:via-blue-950 dark:to-slate-950 relative overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold mb-6 text-white">Latest Articles</h2>
          <p className="text-xl text-slate-300 max-w-3xl">
            Insights and best practices from my experience building production systems at scale.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {articles.map((article, index) => (
            <div
              key={index}
              className="group relative rounded-xl overflow-hidden bg-gradient-to-br from-slate-800/50 to-blue-800/50 border border-cyan-500/20 hover:border-cyan-500/40 transition-all hover:scale-105 p-8 flex flex-col"
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${article.gradient} opacity-0 group-hover:opacity-5 transition-opacity`} />

              {/* Content */}
              <div className="relative z-10 flex flex-col h-full">
                {/* Category Badge */}
                <div className="mb-4 inline-block w-fit">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-cyan-300">
                    {article.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-slate-300 mb-6 flex-grow">{article.excerpt}</p>

                {/* Meta Information */}
                <div className="flex items-center justify-between pt-6 border-t border-cyan-500/10">
                  <div className="flex items-center gap-4 text-sm text-slate-400">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-cyan-400" />
                      <span>{article.readTime}</span>
                    </div>
                    <span>{article.date}</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-cyan-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Articles CTA */}
        <div className="text-center">
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0"
          >
            <a href="/blog">
              Read All Articles
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
