import Link from 'next/link'
import { topics } from '@/lib/topics'

const tagColors: Record<string, string> = {
  purple: 'tag-purple',
  teal:   'tag-teal',
  amber:  'tag-amber',
  blue:   'tag-blue',
}

export default function HomePage() {
  return (
    <div className="min-h-screen grid-bg">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-20 pb-16 text-center">
        {/* Glow orbs */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[120px]" />
        </div>
        <div className="pointer-events-none absolute top-10 left-20 h-64 w-64 rounded-full bg-cyan-500/6 blur-[80px]" />

        <div className="relative mx-auto max-w-3xl">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-sm text-purple-300">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" />
            38 тем · Интерактивный справочник
          </div>

          <h1 className="mb-4 font-[family-name:var(--font-syne)] text-5xl font-extrabold leading-tight md:text-6xl">
            <span className="gradient-text">Next.js</span>
            <br />
            <span className="text-white/90">с нуля</span>
          </h1>

          <p className="mx-auto mb-10 max-w-xl text-lg text-white/50 leading-relaxed">
            Каждая тема — с аналогией, сравнением с React, примером кода
            и конспектом для тетради. Шли ссылку друзьям.
          </p>

          <Link
            href="/topics/project-structure"
            className="inline-flex items-center gap-3 rounded-xl bg-purple-600 px-7 py-3.5 text-base font-semibold text-white transition-all hover:bg-purple-500 hover:scale-105 active:scale-95"
          >
            Начать изучение
            <span className="text-purple-300">→</span>
          </Link>
        </div>
      </section>

      {/* Topics grid */}
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <p className="mb-8 text-center text-sm font-medium uppercase tracking-widest text-white/30">
          Все темы
        </p>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic, i) => (
            <Link
              key={topic.slug}
              href={`/topics/${topic.slug}`}
              className="group relative rounded-xl border border-white/6 bg-white/[0.02] p-5 transition-all hover:border-purple-500/40 hover:bg-white/[0.04]"
            >
              {/* Number */}
              <div className="mb-3 font-mono text-xs text-white/20">
                {String(i + 1).padStart(2, '0')}
              </div>

              <h2 className="mb-1 font-[family-name:var(--font-syne)] text-base font-bold text-white group-hover:text-purple-200 transition-colors">
                {topic.title}
              </h2>
              <p className="mb-3 text-xs text-white/40">{topic.subtitle}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {topic.tags.map(tag => (
                  <span
                    key={tag.label}
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${tagColors[tag.color]}`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>

              {/* Arrow */}
              <div className="absolute right-4 top-4 text-white/10 transition-all group-hover:text-purple-400 group-hover:translate-x-1">
                →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/6 px-6 py-8 text-center text-sm text-white/25">
        Собрано с ❤️ для изучения Next.js · App Router · v15
      </footer>
    </div>
  )
}
