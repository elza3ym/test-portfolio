'use client'

import { Clock, ArrowLeft, Share2, Github } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useParams } from 'next/navigation'

/**
 * Single Blog Post Page Component
 */
export default function BlogPostPage() {
  const params = useParams()
  const id = params.id as string

  const articles: Record<string, any> = {
    '1': {
      id: 1,
      title: 'Building Scalable APIs with Laravel: A Deep Dive',
      excerpt: 'Learn advanced techniques for building high-performance APIs that can handle millions of requests daily.',
      readTime: '12 min',
      date: 'Nov 8, 2024',
      category: 'Backend',
      gradient: 'from-cyan-500 to-blue-500',
      author: 'Mohamed Shehata',
      content: `
        <h2>Introduction</h2>
        <p>Building scalable APIs is one of the most critical aspects of modern backend development. In this comprehensive guide, we'll explore the techniques and best practices that have helped me build APIs handling millions of requests daily.</p>

        <h2>1. Database Optimization</h2>
        <p>The foundation of any scalable API is a well-optimized database. Here are key strategies:</p>
        <ul>
          <li><strong>Indexing:</strong> Create indexes on frequently queried columns</li>
          <li><strong>Query Optimization:</strong> Use EXPLAIN to analyze query performance</li>
          <li><strong>Connection Pooling:</strong> Implement connection pooling to reduce overhead</li>
          <li><strong>Caching:</strong> Use Redis for frequently accessed data</li>
        </ul>

        <h2>2. API Design Patterns</h2>
        <p>Good API design is crucial for scalability. Consider these patterns:</p>
        <ul>
          <li><strong>RESTful Design:</strong> Follow REST principles for consistency</li>
          <li><strong>Pagination:</strong> Always paginate large result sets</li>
          <li><strong>Rate Limiting:</strong> Implement rate limiting to prevent abuse</li>
          <li><strong>Versioning:</strong> Version your API for backward compatibility</li>
        </ul>

        <h2>3. Caching Strategies</h2>
        <p>Caching is essential for performance. Implement multiple layers:</p>
        <ul>
          <li><strong>HTTP Caching:</strong> Use HTTP headers for browser caching</li>
          <li><strong>Application Caching:</strong> Cache at the application level with Redis</li>
          <li><strong>Database Query Caching:</strong> Cache expensive queries</li>
        </ul>

        <h2>4. Monitoring and Logging</h2>
        <p>You can't optimize what you don't measure. Implement comprehensive monitoring:</p>
        <ul>
          <li>Use APM tools like New Relic or DataDog</li>
          <li>Log all errors and slow queries</li>
          <li>Set up alerts for performance degradation</li>
        </ul>

        <h2>Conclusion</h2>
        <p>Building scalable APIs requires careful planning, optimization, and monitoring. By following these practices, you can build APIs that handle massive scale while maintaining performance and reliability.</p>
      `,
    },
    '2': {
      id: 2,
      title: 'Security Best Practices for Production Systems',
      excerpt: 'Essential security patterns and practices every backend engineer should implement in production.',
      readTime: '15 min',
      date: 'Nov 5, 2024',
      category: 'Security',
      gradient: 'from-blue-500 to-teal-500',
      author: 'Mohamed Shehata',
      content: `
        <h2>Introduction</h2>
        <p>Security is not an afterthought—it must be built into every layer of your application. This guide covers essential security practices for production systems.</p>

        <h2>1. Authentication & Authorization</h2>
        <p>Proper authentication and authorization are fundamental:</p>
        <ul>
          <li>Use strong password hashing (bcrypt, Argon2)</li>
          <li>Implement JWT or OAuth2 for API authentication</li>
          <li>Use role-based access control (RBAC)</li>
          <li>Implement multi-factor authentication (MFA)</li>
        </ul>

        <h2>2. Data Protection</h2>
        <p>Protect sensitive data at all times:</p>
        <ul>
          <li>Encrypt data in transit (HTTPS/TLS)</li>
          <li>Encrypt sensitive data at rest</li>
          <li>Use environment variables for secrets</li>
          <li>Implement proper key management</li>
        </ul>

        <h2>3. Input Validation</h2>
        <p>Always validate and sanitize user input:</p>
        <ul>
          <li>Validate all input on the server side</li>
          <li>Use parameterized queries to prevent SQL injection</li>
          <li>Sanitize output to prevent XSS attacks</li>
          <li>Implement CSRF protection</li>
        </ul>

        <h2>4. Vulnerability Management</h2>
        <p>Proactively manage vulnerabilities:</p>
        <ul>
          <li>Keep dependencies updated</li>
          <li>Use security scanning tools</li>
          <li>Perform regular security audits</li>
          <li>Have an incident response plan</li>
        </ul>

        <h2>Conclusion</h2>
        <p>Security is an ongoing process. By implementing these practices, you significantly reduce the risk of security breaches and protect your users' data.</p>
      `,
    },
    '3': {
      id: 3,
      title: 'Database Optimization Strategies That Actually Work',
      excerpt: 'Proven techniques to optimize database queries and reduce response times by up to 80%.',
      readTime: '18 min',
      date: 'Oct 30, 2024',
      category: 'Performance',
      gradient: 'from-teal-500 to-cyan-500',
      author: 'Mohamed Shehata',
      content: `
        <h2>Introduction</h2>
        <p>Database performance is often the bottleneck in web applications. This guide shares proven techniques to optimize your database and dramatically improve application performance.</p>

        <h2>1. Indexing Strategy</h2>
        <p>Proper indexing is crucial for query performance:</p>
        <ul>
          <li>Index columns used in WHERE clauses</li>
          <li>Create composite indexes for multi-column queries</li>
          <li>Monitor index usage and remove unused indexes</li>
          <li>Be careful with over-indexing</li>
        </ul>

        <h2>2. Query Optimization</h2>
        <p>Write efficient queries:</p>
        <ul>
          <li>Use EXPLAIN to analyze query plans</li>
          <li>Avoid SELECT * queries</li>
          <li>Use JOINs instead of multiple queries</li>
          <li>Implement pagination for large result sets</li>
        </ul>

        <h2>3. Connection Pooling</h2>
        <p>Manage database connections efficiently:</p>
        <ul>
          <li>Use connection pooling to reduce overhead</li>
          <li>Set appropriate pool size</li>
          <li>Monitor connection usage</li>
        </ul>

        <h2>4. Caching Layer</h2>
        <p>Implement caching to reduce database load:</p>
        <ul>
          <li>Use Redis for frequently accessed data</li>
          <li>Implement cache invalidation strategies</li>
          <li>Cache query results</li>
        </ul>

        <h2>Conclusion</h2>
        <p>By implementing these optimization strategies, you can achieve significant performance improvements and handle much higher loads with the same infrastructure.</p>
      `,
    },
  }

  const article = articles[id]

  if (!article) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-blue-900 dark:from-slate-950 dark:via-slate-950 dark:to-blue-950 pt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Article Not Found</h1>
          <p className="text-slate-300 mb-8">The article you're looking for doesn't exist.</p>
          <Link href="/blog">
            <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600">
              Back to Blog
            </Button>
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-blue-900 dark:from-slate-950 dark:via-slate-950 dark:to-blue-950 relative overflow-hidden pt-24">
      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Back Button */}
        <Link href="/blog" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>

        {/* Article Header */}
        <div className="mb-12">
          <div className="inline-block mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-cyan-300">
              {article.category}
            </span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">{article.title}</h1>
          <div className="flex flex-wrap items-center gap-6 text-slate-400">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>{article.readTime}</span>
            </div>
            <span>{article.date}</span>
            <span>By {article.author}</span>
          </div>
        </div>

        {/* Article Content */}
        <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-slate-800/50 to-blue-800/50 border border-cyan-500/20 p-12 mb-12">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5" />
          <div
            className="relative z-10 prose prose-invert max-w-none"
            dangerouslySetInnerHTML={{
              __html: article.content
                .replace(/<h2>/g, '<h2 class="text-3xl font-bold text-white mt-8 mb-4">')
                .replace(/<p>/g, '<p class="text-slate-300 mb-4 leading-relaxed">')
                .replace(/<ul>/g, '<ul class="list-disc list-inside text-slate-300 mb-4 space-y-2">')
                .replace(/<li>/g, '<li class="text-slate-300">')
                .replace(/<strong>/g, '<strong class="text-cyan-300 font-semibold">')
            }}
          />
        </div>

        {/* Share Section */}
        <div className="flex flex-wrap items-center gap-4 py-8 border-t border-cyan-500/10">
          <span className="text-slate-400">Share this article:</span>
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="sm"
              className="border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/10"
              onClick={() => {
                const url = window.location.href
                navigator.clipboard.writeText(url)
              }}
            >
              <Share2 className="w-4 h-4 mr-2" />
              Copy Link
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/10"
            >
              <Github className="w-4 h-4 mr-2" />
              GitHub
            </Button>
          </div>
        </div>

        {/* Related Articles */}
        <div className="mt-16 py-12 border-t border-cyan-500/10">
          <h2 className="text-2xl font-bold text-white mb-8">More Articles</h2>
          <Link href="/blog">
            <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600">
              View All Articles
            </Button>
          </Link>
        </div>
      </div>
    </main>
  )
}
