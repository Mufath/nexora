import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta' 
})

export const metadata: Metadata = {
  title: 'Nexora - Dashboard Operasional Terpadu',
  description: 'Business Operating System untuk UMKM',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className={`${jakarta.variable} ${inter.variable} font-sans`}>{children}</body>
    </html>
  )
}

