import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="mb-4 font-mono text-6xl font-black text-white/10">404</div>
      <h1 className="mb-2 text-2xl font-bold text-white/80">Страница не найдена</h1>
      <p className="mb-8 text-white/40">Такой темы не существует</p>
      <Link
        href="/"
        className="rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white hover:bg-purple-500 transition-colors"
      >
        ← На главную
      </Link>
    </div>
  )
}
