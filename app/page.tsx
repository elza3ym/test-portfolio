import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Projects } from '@/components/sections/projects'
import { Blog } from '@/components/sections/blog'
import { Contact } from '@/components/sections/contact'

/**
 * Home Page
 * Main landing page with all portfolio sections
 * Includes hero, about, projects, blog, and contact sections
 */
export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section - Main landing area with headline and CTA */}
      <Hero />

      {/* About Section - Background, expertise, and tech stack */}
      <About />

      {/* Projects Section - Featured portfolio projects */}
      <Projects />

      {/* Blog Section - Latest technical articles */}
      <Blog />

      {/* Contact Section - Contact form and social links */}
      <Contact />
    </main>
  )
}
