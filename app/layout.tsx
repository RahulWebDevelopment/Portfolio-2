import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Alex Johnson | Full Stack Developer',
  description: 'Portfolio website of Alex Johnson - Full Stack Developer specializing in React, Node.js, and cloud architectures',
  keywords: ['portfolio', 'full stack developer', 'react', 'node.js', 'web development'],
  authors: [{ name: 'Alex Johnson' }],
  openGraph: {
    title: 'Alex Johnson - Full Stack Developer',
    description: 'Building exceptional digital experiences with modern technologies',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
