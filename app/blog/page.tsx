'use client'

import { Clock, ArrowRight, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import Link from 'next/link'

/**
 * Blog Page Component
 * Full blog listing with search and filtering
 */
export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const allArticles = [
    {
      id: 1,
      title: 'Building Scalable APIs with Laravel: A Deep Dive',
      excerpt: 'Learn advanced techniques for building high-performance APIs that can handle millions of requests daily.',
      content: 'This comprehensive guide covers everything you need to know about building scalable APIs with Laravel. We\'ll explore caching strategies, database optimization, and best practices for handling high traffic.',
      readTime: '12 min',
      date: 'Nov 8, 2024',
      category: 'Backend',
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      id: 2,
      title: 'Security Best Practices for Production Systems',
      excerpt: 'Essential security patterns and practices every backend engineer should implement in production.',
      content: 'Security is not an afterthought. In this article, we discuss critical security practices including authentication, authorization, encryption, and vulnerability management.',
      readTime: '15 min',
      date: 'Nov 5, 2024',
      category: 'Security',
      gradient: 'from-blue-500 to-teal-500',
    },
    {
      id: 3,
      title: 'Database Optimization Strategies That Actually Work',
      excerpt: 'Proven techniques to optimize database queries and reduce response times by up to 80%.',
      content: 'Database performance is crucial for application speed. Learn about indexing, query optimization, connection pooling, and other techniques to make your database lightning fast.',
      readTime: '18 min',
      date: 'Oct 30, 2024',
      category: 'Performance',
      gradient: 'from-teal-500 to-cyan-500',
    },
    {
      id: 4,
      title: 'Microservices Architecture: When and How to Use It',
      excerpt: 'A comprehensive guide to implementing microservices architecture in your organization.',
      content: 'Microservices can be powerful but also complex. This guide helps you understand when to use microservices and how to implement them correctly.',
      readTime: '20 min',
      date: 'Oct 25, 2024',
      category: 'Architecture',
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      id: 5,
      title: 'Docker and Kubernetes: Container Orchestration Mastery',
      excerpt: 'Master containerization and orchestration for production-ready deployments.',
      content: 'Learn how to containerize your applications with Docker and manage them at scale with Kubernetes. Includes practical examples and best practices.',
      readTime: '22 min',
      date: 'Oct 20, 2024',
      category: 'DevOps',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      id: 6,
      title: 'Testing Strategies for Robust Backend Systems',
      excerpt: 'Comprehensive testing approaches to ensure your backend is reliable and maintainable.',
      content: 'Unit testing, integration testing, and end-to-end testing are essential. Discover how to write effective tests that catch bugs early.',
      readTime: '16 min',
      date: 'Oct 15, 2024',
      category: 'Testing',
      gradient: 'from-teal-500 to-blue-500',
    },
  ]

  const filteredArticles = allArticles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const categories = ['All', ...new Set(allArticles.map((a) => a.category))]
  const [selectedCategory, setSelectedCategory] = useState('All')

  const displayedArticles =
    selectedCategory === 'All'
      ? filteredArticles
      : filteredArticles.filter((a) => a.category === selectedCategory)

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-blue-900 dark:from-slate-950 dark:via-slate-950 dark:to-blue-950 relative overflow-hidden pt-24">
      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Page Header */}
        <div className="mb-16">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 text-white">Blog</h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            Insights, tutorials, and best practices from my experience building production systems at scale.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12 relative">
          <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-slate-800/50 to-blue-800/50 border border-cyan-500/20 p-4">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5" />
            <div className="relative z-10 flex items-center gap-3">
              <Search className="w-5 h-5 text-cyan-400" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-transparent border-0 text-white placeholder:text-slate-500 focus:ring-0"
              />
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-12 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white'
                  : 'bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 text-cyan-300 hover:border-cyan-500/40'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="space-y-8 mb-16">
          {displayedArticles.length > 0 ? (
            displayedArticles.map((article) => (
              <Link key={article.id} href={`/blog/${article.id}`}>
                <div className="group relative rounded-xl overflow-hidden bg-gradient-to-br from-slate-800/50 to-blue-800/50 border border-cyan-500/20 hover:border-cyan-500/40 transition-all hover:scale-105 p-8 cursor-pointer">
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${article.gradient} opacity-0 group-hover:opacity-5 transition-opacity`} />

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="inline-block mb-3">
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-cyan-300">
                            {article.category}
                          </span>
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                          {article.title}
                        </h2>
                        <p className="text-slate-300">{article.excerpt}</p>
                      </div>
                      <ArrowRight className="w-6 h-6 text-cyan-400 flex-shrink-0 group-hover:translate-x-2 transition-transform" />
                    </div>

                    {/* Meta Information */}
                    <div className="flex items-center gap-4 text-sm text-slate-400 pt-4 border-t border-cyan-500/10">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-cyan-400" />
                        <span>{article.readTime}</span>
                      </div>
                      <span>{article.date}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-400 text-lg">No articles found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
