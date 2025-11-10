import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Navigation } from '@/components/layout/navigation'
import { Footer } from '@/components/layout/footer'
import { TechBackground } from '@/components/tech-background'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Mohamed Shehata - Laravel Developer | API & Security Engineer',
    template: '%s | Mohamed Shehata',
  },
  description: 'Building secure, scalable, and elegant systems — one command at a time. Laravel backend engineer specializing in APIs, security, and developer tools.',
  keywords: ['Laravel', 'Backend Developer', 'API Design', 'Security', 'PHP', 'Open Source'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mohamedshehata.dev',
    siteName: 'Mohamed Shehata',
    title: 'Mohamed Shehata - Laravel Developer | API & Security Engineer',
    description: 'Building secure, scalable, and elegant systems — one command at a time.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Mohamed Shehata Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mohamed Shehata - Laravel Developer',
    description: 'Building secure, scalable, and elegant systems — one command at a time.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <TechBackground />
          <Navigation />
          <div className="relative z-10">
            {children}
          </div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
