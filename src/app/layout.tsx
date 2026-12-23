import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/contexts/AuthContext'
import { APP_VERSION } from '@/lib/version'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Beautiful Mindmap - Visual Thinking Made Simple',
  description: 'Create stunning mindmaps with beautiful animations and intuitive collaboration',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {children}
        </AuthProvider>
        <footer className="py-4 text-center text-sm text-muted-foreground">
          <p>Beautiful Mindmap · v{APP_VERSION}</p>
        </footer>
      </body>
    </html>
  )
}
