import Link from 'next/link'
import { topics } from '@/lib/topics'

export default function TopicsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-white/6 bg-white/[0.01]">
        {/* Logo */}
        <div className="border-b border-white/6 px-5 py-4">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-purple-600 text-xs font-black text-white">
              N
            </div>
            <span className="font-[family-name:var(--font-syne)] text-sm font-bold text-white/80 group-hover:text-white transition-colors">
              Next.js Guide
            </span>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3">
          {topics.map((topic, i) => (
            <TopicNavItem key={topic.slug} topic={topic} index={i} />
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-white/6 px-5 py-4">
          <p className="text-[11px] text-white/25">App Router · Next.js 15</p>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0">
        {/* Mobile header */}
        <div className="flex items-center gap-3 border-b border-white/6 bg-[#0a0a0f] px-4 py-3 lg:hidden">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-purple-600 text-xs font-black text-white">
              N
            </div>
            <span className="text-sm font-bold text-white/80">Next.js Guide</span>
          </Link>
          <Link href="/" className="ml-auto text-xs text-white/40 hover:text-white/70">
            ← Все темы
          </Link>
        </div>

        {children}
      </main>
    </div>
  )
}

// Server component for nav item — active state handled client-side via CSS
function TopicNavItem({ topic, index }: { topic: (typeof topics)[0]; index: number }) {
  return (
    <Link
      href={`/topics/${topic.slug}`}
      className="group flex items-center gap-3 px-4 py-2.5 text-sm transition-all hover:bg-white/[0.04] border-l-2 border-transparent hover:border-purple-500/40"
    >
      <span className="font-mono text-[10px] text-white/25 shrink-0">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="text-white/50 group-hover:text-white/90 transition-colors truncate">
        {topic.title}
      </span>
    </Link>
  )
}
