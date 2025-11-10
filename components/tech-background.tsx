'use client'

import { useEffect, useState } from 'react'

/**
 * Tech Stack Background Component
 * Displays animated tech stack text in the background
 */
export function TechBackground() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const technologies = [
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
    'MySQL',
    'MongoDB',
    'React',
    'TypeScript',
    'Microservices',
    'API Gateway',
    'Security',
    'Performance',
  ]

  // Create a grid of repeated tech names
  const repeatedTechs = Array(100).fill(technologies).flat()

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute inset-0 opacity-5 dark:opacity-3">
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4 p-4 animate-pulse">
          {repeatedTechs.map((tech, index) => (
            <div
              key={index}
              className="text-xs sm:text-sm font-semibold text-cyan-400 dark:text-cyan-500 whitespace-nowrap transform -rotate-12 opacity-40 dark:opacity-30"
              style={{
                animation: `float ${8 + (index % 5) * 2}s ease-in-out infinite`,
                animationDelay: `${(index % 20) * 0.2}s`,
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(-12deg);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-20px) rotate(-12deg);
            opacity: 0.6;
          }
        }
      `}</style>
    </div>
  )
}
