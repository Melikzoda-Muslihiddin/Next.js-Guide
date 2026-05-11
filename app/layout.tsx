import type { Metadata } from 'next'
import { Syne, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '500', '600', '700', '800'],
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'Next.js Guide — Интерактивный справочник',
  description: 'Изучи Next.js с нуля: Server Components, Caching, Server Actions и 16 ключевых тем с примерами кода и аналогиями.',
  openGraph: {
    title: 'Next.js Guide — Интерактивный справочник',
    description: 'Изучи Next.js: 16 тем с примерами кода, аналогиями и заметками для Obsidian',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className={`${syne.variable} ${mono.variable}`}>
      <body className="bg-[#0a0a0f] text-white antialiased">
        {children}
      </body>
    </html>
  )
}
