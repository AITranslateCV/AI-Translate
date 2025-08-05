import type { Metadata } from 'next'
import './globals.css'
import { ModalProvider } from '@/components/providers/modal-provider'
import { Toaster } from 'sonner'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { AuthSync } from '@/components/auth/auth-sync'

// Use system fonts to avoid Google Fonts loading issues
const fontClass = 'font-sans'

export const metadata: Metadata = {
  title: 'AI Translate CV - Professional AI Translation Services',
  description: 'High-quality AI-powered translation with multiple language models. Balance accuracy and natural fluency for professional translations.',
  keywords: ['AI translation', 'language translation', 'professional translation', 'multilingual'],
  authors: [{ name: 'AI Translate CV' }],
  openGraph: {
    title: 'AI Translate CV - Professional AI Translation Services',
    description: 'High-quality AI-powered translation with multiple language models',
    url: 'https://aitranslate.cv',
    siteName: 'AI Translate CV',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Translate CV - Professional AI Translation Services',
    description: 'High-quality AI-powered translation with multiple language models',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={fontClass}>
        <div className="min-h-screen bg-background flex flex-col">
          <ModalProvider>
            <AuthSync />
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </ModalProvider>
          <Toaster />
        </div>
      </body>
    </html>
  )
}
