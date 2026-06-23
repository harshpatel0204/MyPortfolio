import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://harshpatel.dev'),
  title: 'Harsh Patel | AI/ML Engineer',
  description:
    'Portfolio of Harsh Patel — AI/ML Engineer building production-grade LLM, RAG, OCR, and computer vision systems at Logicwind. Based in Surat, Gujarat, India.',
  keywords: [
    'Harsh Patel',
    'AI/ML Engineer',
    'LLM',
    'RAG',
    'LangChain',
    'OpenAI',
    'FastAPI',
    'Python',
    'Computer Vision',
    'OCR',
    'YOLO',
    'Surat',
    'Gujarat',
    'India',
  ],
  authors: [{ name: 'Harsh Patel', url: 'https://github.com/harshpatel0204' }],
  creator: 'Harsh Patel',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://harshpatel.dev',
    siteName: 'Harsh Patel Portfolio',
    title: 'Harsh Patel | AI/ML Engineer',
    description:
      'Building production-grade LLM, RAG, OCR, and computer vision systems.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Harsh Patel portrait',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Harsh Patel | AI/ML Engineer',
    description: 'Building production-grade LLM, RAG, OCR, and computer vision systems.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#060612',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.jpg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning className="antialiased bg-[#060612] text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}