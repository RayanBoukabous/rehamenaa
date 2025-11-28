import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'REHAMENA - Réaménagement & Construction',
  description: 'REHAMENA conçoit et réalise des espaces esthétiques, fonctionnels et personnalisés. Aménagement intérieur et extérieur, résine époxy, étanchéité, traitement de façade et plus.',
  keywords: 'réaménagement, construction, aménagement intérieur, résine époxy, étanchéité, Algérie',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  )
}

