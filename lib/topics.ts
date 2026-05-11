export interface Topic {
  id: number
  slug: string
  title: string
  subtitle: string
  tags: { label: string; color: 'purple' | 'teal' | 'amber' | 'blue' }[]
  analogy: string
  react: string
  next: string
  code: string
  notebook: string[]
}

export const topics: Topic[] = [
  {
    id: 0,
    slug: 'project-structure',
    title: 'Project Structure',
    subtitle: 'Как организован Next.js проект',
    tags: [{ label: 'Основы', color: 'purple' }, { label: 'App Router', color: 'teal' }],
    analogy: 'Представь, что React — это участок земли, а Next.js — это готовый дом со стандартным планом: кухня, спальня, коридор. Ты сразу знаешь, куда идти.',
    react: 'Сам решаешь, где хранить компоненты, страницы, утилиты. Нет единого стандарта.',
    next: 'Фиксированная структура: /app — страницы и роутинг, /public — статика, /components — компоненты.',
    code: `// Структура Next.js проекта (App Router)
my-app/
├── app/
│   ├── layout.tsx       // корневой layout
│   ├── page.tsx         // страница /
│   ├── about/
│   │   └── page.tsx     // страница /about
│   └── blog/
│       └── [slug]/
│           └── page.tsx // /blog/anything
├── public/
│   └── logo.png         // /logo.png в браузере
├── components/          // UI компоненты
└── next.config.js`,
    notebook: [
      'app/ — сердце проекта. Каждый файл page.tsx = маршрут',
      'public/ — статичные файлы. Путь /public/img.png → /img.png в браузере',
      'layout.tsx — обёртка для страниц (шапка, подвал)',
      'Папки в /app = URL сегменты. Вложенность папок = вложенность URL',
    ],
  },
  {
    id: 1,
    slug: 'layouts-and-pages',
    title: 'Layouts & Pages',
    subtitle: 'Обёртки и страницы',
    tags: [{ label: 'UI', color: 'purple' }, { label: 'Роутинг', color: 'teal' }],
    analogy: 'Layout — это рамка картины. Ты меняешь картины (страницы), а рамка остаётся. Шапка сайта и меню — это layout, контент — это page.',
    react: 'Вручную оборачиваешь каждый компонент в Layout. Часто в App.tsx делают <Header /><Outlet /><Footer />.',
    next: 'layout.tsx автоматически оборачивает все дочерние page.tsx. Вложенные layouts работают из коробки.',
    code: `// app/layout.tsx — корневой layout
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Header />
        {children}  // сюда вставляется page.tsx
        <Footer />
      </body>
    </html>
  )
}

// app/page.tsx — страница /
export default function HomePage() {
  return <h1>Главная</h1>
}

// app/dashboard/layout.tsx — layout только для /dashboard/*
export default function DashLayout({ children }) {
  return <div><Sidebar />{children}</div>
}`,
    notebook: [
      'layout.tsx не ремаунтируется при навигации — Header не мигает',
      'page.tsx = контент конкретной страницы',
      'Вложенные layouts: /app/layout.tsx → /app/dashboard/layout.tsx → page.tsx',
      'Каждый layout получает children — дочерние страницы',
    ],
  },
  {
    id: 2,
    slug: 'linking-and-navigation',
    title: 'Linking & Navigation',
    subtitle: 'Навигация между страницами',
    tags: [{ label: 'Навигация', color: 'purple' }, { label: 'Роутинг', color: 'teal' }],
    analogy: 'Обычный <a href> перезагружает всю страницу. <Link> из Next.js — это телепортация: ты уже там, но шапка и стили не перегружаются.',
    react: 'react-router: <Link to="/about">, useNavigate() для программной навигации.',
    next: 'Встроенный <Link href="/about">. useRouter() для программной. Prefetch по умолчанию!',
    code: `// Базовая навигация
import Link from 'next/link'

export default function Nav() {
  return (
    <nav>
      <Link href="/">Главная</Link>
      <Link href="/about">О нас</Link>
    </nav>
  )
}

// Программная навигация (только Client Component)
'use client'
import { useRouter } from 'next/navigation'

function LoginButton() {
  const router = useRouter()
  return (
    <button onClick={() => router.push('/dashboard')}>
      Войти
    </button>
  )
}`,
    notebook: [
      '<Link> из next/link — всегда используй вместо <a>',
      'prefetch — Next.js заранее загружает страницу когда Link в viewport',
      'useRouter() — только в Client Components (use client)',
      'usePathname() — текущий URL. useSearchParams() — query параметры',
    ],
  },
  {
    id: 3,
    slug: 'server-and-client-components',
    title: 'Server & Client Components',
    subtitle: 'Самая важная тема в Next.js',
    tags: [{ label: 'Архитектура', color: 'purple' }, { label: 'Критично', color: 'amber' }],
    analogy: 'Ресторан: повар на кухне (сервер) готовит блюдо, официант приносит его гостю (клиент). Клиенту не нужно знать рецепт. Но если гость хочет сам добавить соль — это уже клиент.',
    react: 'Всё рендерится в браузере. Каждый компонент — клиентский по умолчанию.',
    next: 'По умолчанию все компоненты Server. Добавляешь "use client" — становится клиентским.',
    code: `// Server Component (по умолчанию)
// Нет 'use client' → работает на сервере
async function ProductList() {
  // Прямо здесь можно читать БД!
  const products = await getProducts()
  
  return (
    <ul>
      {products.map(p => <li key={p.id}>{p.name}</li>)}
    </ul>
  )
}

// Client Component — нужны хуки или события
'use client'
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Клик: {count}
    </button>
  )
}`,
    notebook: [
      'Server Component — дефолт. Видит env секреты, читает БД, не шлёт JS на клиент',
      'Client Component — добавь "use client" когда нужны: useState, useEffect, onClick',
      'Правило: сделай как можно больше Server. Изолируй интерактивность в Client',
      'Server Component нельзя: useState, useEffect, onClick. Можно: async/await, БД',
    ],
  },
  {
    id: 4,
    slug: 'fetching-data',
    title: 'Fetching Data',
    subtitle: 'Загрузка данных',
    tags: [{ label: 'Data', color: 'purple' }, { label: 'Async', color: 'teal' }],
    analogy: 'В React ты как официант: берёшь заказ, уходишь на кухню (useEffect), возвращаешься с едой. В Next.js повар кладёт еду на тарелку ещё до того как ты сел.',
    react: 'useEffect + fetch или react-query/swr. Сначала рендер, потом запрос — видна загрузка.',
    next: 'async Server Components — await прямо в компоненте. Данные уже готовы при рендере.',
    code: `// ❌ React: useEffect (клиентская загрузка)
'use client'
function Users() {
  const [users, setUsers] = useState([])
  useEffect(() => {
    fetch('/api/users')
      .then(r => r.json())
      .then(setUsers)
  }, [])
  return <div>{users.map(u => u.name)}</div>
}

// ✅ Next.js: async Server Component
async function Users() {
  // Прямо к БД или API — без useEffect!
  const res = await fetch('https://api.example.com/users')
  const users = await res.json()
  
  return (
    <ul>
      {users.map(u => <li key={u.id}>{u.name}</li>)}
    </ul>
  )
}`,
    notebook: [
      'Server Components могут быть async — await прямо в теле компонента',
      'Нет useEffect, нет useState, нет loading state — данные уже есть',
      'Можно читать напрямую из БД: const users = await db.users.findMany()',
      'Параллельный фетч: Promise.all([fetchA(), fetchB()]) — быстрее последовательного',
    ],
  },
  {
    id: 5,
    slug: 'mutating-data',
    title: 'Mutating Data',
    subtitle: 'Server Actions — изменение данных',
    tags: [{ label: 'Data', color: 'purple' }, { label: 'Формы', color: 'amber' }],
    analogy: 'Server Actions — как отправить письмо напрямую директору (серверу). Без посредников, без API endpoint. Написал функцию на сервере — вызвал из формы.',
    react: 'Обработчик → fetch("/api/users", {method: POST}) → отдельный API endpoint.',
    next: 'Server Actions: async функция с "use server" — вызывается из формы без API.',
    code: `// app/actions.ts — серверная функция
'use server'
import { revalidatePath } from 'next/cache'

export async function createUser(formData: FormData) {
  const name = formData.get('name')
  
  // Прямо пишем в БД (без API endpoint!)
  await db.users.create({ data: { name } })
  
  // Обновляем кэш страницы
  revalidatePath('/users')
}

// app/users/page.tsx — форма вызывает action напрямую
import { createUser } from './actions'

export default function AddUserForm() {
  return (
    <form action={createUser}>
      <input name="name" type="text" />
      <button>Создать</button>
    </form>
  )
}`,
    notebook: [
      '"use server" — помечает функцию как серверную. Вызывается с клиента, выполняется на сервере',
      'Нет нужды в отдельном POST endpoint — Server Action заменяет его',
      'revalidatePath("/users") — сбросить кэш страницы после мутации',
      'Работают даже без JS в браузере (нативный form submit)',
    ],
  },
  {
    id: 6,
    slug: 'caching',
    title: 'Caching',
    subtitle: 'Кэширование — магия скорости',
    tags: [{ label: 'Перформанс', color: 'purple' }, { label: 'Сложно', color: 'amber' }],
    analogy: 'Ты каждый день спрашиваешь "сколько население Земли". Умный друг скажет один раз и запомнит на неделю. Следующий раз ответит мгновенно из памяти.',
    react: 'Нет встроенного кэширования. Используешь react-query/swr с ручной настройкой.',
    next: 'fetch() автоматически кэшируется. 4 уровня: Request Memo, Data Cache, Full Route Cache, Router Cache.',
    code: `// По умолчанию — кэш навсегда (build time, SSG)
const data = await fetch('https://api.com/posts')

// Не кэшировать — каждый запрос свежий (SSR)
const data = await fetch('https://api.com/posts', {
  cache: 'no-store'
})

// Кэш на 60 секунд (ISR)
const data = await fetch('https://api.com/posts', {
  next: { revalidate: 60 }
})

// Весь маршрут — статичный (SSG)
export const dynamic = 'force-static'

// Весь маршрут — динамичный (SSR)
export const dynamic = 'force-dynamic'`,
    notebook: [
      'force-static = SSG: генерируется при билде. Ультрабыстро, данные могут устареть',
      'force-dynamic = SSR: генерируется при каждом запросе. Всегда свежие данные',
      'revalidate: 60 = ISR: статика которая обновляется каждые 60 секунд',
      'cache: "no-store" — отключает кэш для конкретного fetch запроса',
    ],
  },
  {
    id: 7,
    slug: 'revalidation',
    title: 'Revalidation',
    subtitle: 'Обновление кэша',
    tags: [{ label: 'Кэш', color: 'purple' }, { label: 'Data', color: 'teal' }],
    analogy: 'Газета выходит раз в день (статика). Но если случилось ЧП — редактор экстренно обновляет сайт. Ты сам решаешь когда "перепечатать" страницу.',
    react: 'Нет встроенного кэша → нет встроенной ревалидации.',
    next: 'revalidatePath() и revalidateTag() — сброс кэша по требованию или по времени.',
    code: `// 1. По времени (в fetch)
fetch('...', { next: { revalidate: 3600 } }) // каждый час

// 2. On-demand — после мутации данных
'use server'
import { revalidatePath, revalidateTag } from 'next/cache'

async function deletePost(id: string) {
  await db.posts.delete({ where: { id } })
  
  revalidatePath('/blog')      // обновить страницу /blog
  revalidateTag('posts')       // обновить всё с тегом 'posts'
}

// Помечаем fetch тегом для точечной ревалидации
fetch('https://api.com/posts', {
  next: { tags: ['posts'] }
})`,
    notebook: [
      'revalidatePath("/blog") — обновить кэш конкретного URL',
      'revalidateTag("posts") — обновить все запросы помеченные тегом posts',
      'Используй теги когда несколько страниц зависят от одних данных',
      'Вызывается в Server Actions после мутации — кэш всегда актуален',
    ],
  },
  {
    id: 8,
    slug: 'error-handling',
    title: 'Error Handling',
    subtitle: 'Обработка ошибок',
    tags: [{ label: 'UX', color: 'purple' }, { label: 'Надёжность', color: 'amber' }],
    analogy: 'В самолёте есть кислородные маски (error.tsx), запасные выходы (not-found.tsx). Если двигатель встал — пассажиры видят маски, а не разбитую кабину пилота.',
    react: 'try/catch, ErrorBoundary вручную, условный рендер loading/error состояния.',
    next: 'Специальные файлы: error.tsx, not-found.tsx, loading.tsx — по соглашению.',
    code: `// app/blog/error.tsx — ловит ошибки в /blog/*
'use client' // error.tsx всегда Client Component

export default function Error({ error, reset }) {
  return (
    <div>
      <h2>Что-то пошло не так</h2>
      <p>{error.message}</p>
      <button onClick={reset}>Попробовать снова</button>
    </div>
  )
}

// app/blog/not-found.tsx — 404 для /blog/*
export default function NotFound() {
  return <h2>Статья не найдена</h2>
}

// app/blog/loading.tsx — скелетон пока грузится page.tsx
export default function Loading() {
  return <div className="skeleton">Загрузка...</div>
}`,
    notebook: [
      'error.tsx — ErrorBoundary по соглашению. Ловит ошибки в своём сегменте роута',
      'not-found.tsx — 404 страница. Вызов: notFound() из next/navigation',
      'loading.tsx — автоматический Suspense. Показывается пока грузится async page',
      'Файлы иерархичны: error.tsx в /app ловит всё, в /app/blog — только /blog/*',
    ],
  },
  {
    id: 9,
    slug: 'css',
    title: 'CSS',
    subtitle: 'Стилизация в Next.js',
    tags: [{ label: 'UI', color: 'purple' }, { label: 'Стили', color: 'teal' }],
    analogy: 'Next.js как торговый центр — выбираешь любой магазин одежды: CSS Modules (классика), Tailwind (дизайн-система), CSS-in-JS (кастом). Всё работает.',
    react: 'Любой CSS подход. Обычно CRA добавляет global CSS, остальное — сам.',
    next: 'CSS Modules из коробки. Tailwind — один npm install. global.css в layout.',
    code: `// 1. CSS Modules (рекомендуется для компонентов)
// Button.module.css
.button { background: purple; color: white; }

// Button.tsx
import styles from './Button.module.css'
export function Button() {
  return <button className={styles.button}>Click</button>
}

// 2. Tailwind (самый популярный в Next.js)
export function Card() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md">
      <h2 className="text-xl font-bold text-gray-800">
        Заголовок
      </h2>
    </div>
  )
}

// 3. Global CSS — в app/globals.css
// Подключается в app/layout.tsx:
import './globals.css'`,
    notebook: [
      'CSS Modules — .module.css. Локальные стили, нет конфликтов классов',
      'Tailwind — утилитарные классы. create-next-app предлагает его установить',
      'globals.css — глобальные стили. Импортируй только в root layout.tsx',
      'CSS-in-JS (styled-components) требует доп. настройки для Server Components',
    ],
  },
  {
    id: 10,
    slug: 'image-optimization',
    title: 'Image Optimization',
    subtitle: 'Оптимизация картинок',
    tags: [{ label: 'Перформанс', color: 'purple' }, { label: 'UI', color: 'teal' }],
    analogy: 'Обычный <img> — слать другу RAW файл с камеры (50MB). next/image — это WhatsApp который автоматически сжимает до нормального размера и конвертирует в WebP.',
    react: 'Обычный <img>. Оптимизацию делаешь сам или через CDN.',
    next: 'Компонент <Image> — автоматический WebP, lazy loading, правильные размеры, CLS = 0.',
    code: `// ❌ Обычный img — нет оптимизации
<img src="/hero.jpg" alt="Hero" />

// ✅ Next.js Image — автооптимизация
import Image from 'next/image'

// Локальное изображение — размеры автоматически
import heroImg from './hero.jpg'
<Image
  src={heroImg}
  alt="Главное фото"
  priority  // загружать сразу (above the fold)
/>

// Внешнее изображение
<Image
  src="https://cdn.example.com/photo.jpg"
  alt="Фото"
  width={800}
  height={600}
/>

// next.config.js — разрешить внешние домены
const nextConfig = {
  images: { domains: ['cdn.example.com'] }
}`,
    notebook: [
      'next/image автоматически: WebP, размер для устройства, lazy load',
      'priority — добавь для hero image (первый экран). Остальные lazy по умолчанию',
      'width + height обязательны для внешних изображений (чтобы не было CLS)',
      'Локальный import автоматически знает размеры. Внешние — указывай вручную',
    ],
  },
  {
    id: 11,
    slug: 'font-optimization',
    title: 'Font Optimization',
    subtitle: 'Оптимизация шрифтов',
    tags: [{ label: 'Перформанс', color: 'purple' }, { label: 'UI', color: 'teal' }],
    analogy: 'Обычный шрифт: сначала текст по умолчанию, потом шрифт загрузился и текст прыгнул (FOUT). next/font: шрифт встроен в CSS при билде — никакого прыжка.',
    react: 'Google Fonts через <link> в <head>. Шрифт грузится отдельно — layout shift.',
    next: 'next/font/google — автозагрузка, self-hosting, нет layout shift, нет запросов к Google.',
    code: `// app/layout.tsx
import { Inter, Roboto_Mono } from 'next/font/google'

const inter = Inter({
  subsets: ['latin', 'cyrillic'], // поддержка кириллицы
  variable: '--font-inter',       // CSS переменная
})

const mono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export default function RootLayout({ children }) {
  return (
    <html className={\`\${inter.variable} \${mono.variable}\`}>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}

// Локальный шрифт
import localFont from 'next/font/local'
const myFont = localFont({ src: './MyFont.woff2' })`,
    notebook: [
      'next/font/google — скачивает шрифт при билде. Нет запросов к Google в runtime',
      'subsets — важно указать "cyrillic" для русских шрифтов',
      'variable — CSS переменная. Используй в Tailwind: font-[--font-inter]',
      'Нет FOUT (Flash of Unstyled Text). Шрифт встроен в CSS — текст не прыгает',
    ],
  },
  {
    id: 12,
    slug: 'route-handlers',
    title: 'Route Handlers',
    subtitle: 'API эндпоинты в Next.js',
    tags: [{ label: 'Backend', color: 'purple' }, { label: 'API', color: 'teal' }],
    analogy: 'Route Handler — мини Express-сервер внутри Next.js. Вместо отдельного Node.js сервера для API, пишешь endpoint прямо рядом со страницами.',
    react: 'Нет. Нужен отдельный backend (Express, Fastify, etc.)',
    next: 'app/api/route.ts — файл превращается в REST endpoint. Все HTTP методы.',
    code: `// app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server'

// GET /api/users
export async function GET() {
  const users = await db.users.findMany()
  return NextResponse.json(users)
}

// POST /api/users
export async function POST(req: NextRequest) {
  const body = await req.json()
  
  const user = await db.users.create({
    data: { name: body.name }
  })
  
  return NextResponse.json(user, { status: 201 })
}

// GET /api/users/[id]
// app/api/users/[id]/route.ts
export async function GET(req, { params }) {
  const user = await db.users.findById(params.id)
  if (!user) return NextResponse.json(
    { error: 'Not found' }, { status: 404 }
  )
  return NextResponse.json(user)
}`,
    notebook: [
      'app/api/*/route.ts — файл создаёт REST endpoint. Метод = название функции',
      'Поддерживаются: GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS',
      'NextResponse.json() — ответ с JSON. {status, headers} вторым аргументом',
      'Для внутренних мутаций — лучше Server Actions. Route Handler — для публичного API',
    ],
  },
  {
    id: 13,
    slug: 'proxy',
    title: 'Proxy',
    subtitle: 'Проксирование запросов',
    tags: [{ label: 'Backend', color: 'purple' }, { label: 'Конфиг', color: 'amber' }],
    analogy: 'Прокси — как ресепшн в офисе. Клиент говорит "мне нужен /api/data", ресепшн тихо перенаправляет запрос на другой сервер. Клиент не знает куда реально ушёл запрос.',
    react: 'CRA: proxy в package.json. Vite: server.proxy в vite.config.',
    next: 'rewrites в next.config.js — проксирование без Route Handler.',
    code: `// next.config.js
const nextConfig = {
  async rewrites() {
    return [
      {
        // /api/weather/* → https://weather-api.com/*
        source: '/api/weather/:path*',
        destination: 'https://weather-api.com/:path*',
      },
      {
        // Скрыть origin бэкенда от клиента
        source: '/backend/:path*',
        destination: 'http://localhost:3001/:path*',
      }
    ]
  },
  
  async redirects() {
    return [
      {
        source: '/old-blog/:slug',
        destination: '/blog/:slug',
        permanent: true, // 301
      }
    ]
  }
}`,
    notebook: [
      'rewrites — прозрачный прокси. URL в браузере не меняется',
      'redirects — перенаправление с изменением URL. permanent: true = 301',
      'Использование: скрыть реальный URL API, убрать CORS проблемы, legacy URLs',
      ':path* — захватывает всё после /api/weather/ и передаёт дальше',
    ],
  },
  {
    id: 14,
    slug: 'upgrading',
    title: 'Upgrading',
    subtitle: 'Обновление версий Next.js',
    tags: [{ label: 'DevOps', color: 'purple' }, { label: 'Миграция', color: 'amber' }],
    analogy: 'Апгрейд Next.js как переезд в новую квартиру: вещи (код) те же, но розетки (API) могут быть в других местах. Codemod — это грузчики которые сами переставляют мебель.',
    react: 'npm update react react-dom и читаешь changelog сам.',
    next: 'Официальные codemods автоматически переписывают устаревший код.',
    code: `// 1. Проверить текущую версию
npm list next

// 2. Обновить до последней стабильной
npm install next@latest react@latest react-dom@latest

// 3. Запустить официальный codemod
// (автоматически исправляет устаревший код)
npx @next/codemod@latest upgrade

// Конкретный codemod для версии
npx @next/codemod built-in-next-font .

// 4. Проверить breaking changes на сайте:
// https://nextjs.org/docs/upgrading

// 5. Проверить сборку
npm run dev
npm run build  // всегда делай перед деплоем!`,
    notebook: [
      'npx @next/codemod upgrade — официальный инструмент. Автоматически исправляет deprecated API',
      'Всегда читай CHANGELOG перед мажорным обновлением (v13→v14→v15)',
      'Частые breaking changes: App Router, изменения в кэшировании',
      'npm run build перед деплоем — отловишь ошибки типизации и сборки',
    ],
  },
  {
    id: 15,
    slug: 'deploying',
    title: 'Deploying',
    subtitle: 'Деплой Next.js приложения',
    tags: [{ label: 'DevOps', color: 'purple' }, { label: 'Прод', color: 'teal' }],
    analogy: 'Деплой — выпустить продукт в магазин. Vercel — родной магазин Next.js (те же создатели). Другие платформы тоже работают, просто с небольшой доработкой.',
    react: 'Любой статик-хостинг (Netlify, GitHub Pages) для CRA. Сервер нужен только для SSR.',
    next: 'Vercel — нажать кнопку. Docker/Node.js — для любого сервера. Static Export — для CDN.',
    code: `// === Вариант 1: Vercel (рекомендуется) ===
// 1. git push на GitHub
// 2. vercel.com → Import Project
// 3. Done. Автодеплой на каждый push.

// === Вариант 2: Node.js сервер ===
npm run build   // собрать продакшн
npm start       // запустить сервер (порт 3000)

// === Вариант 3: Docker ===
// Dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm ci && npm run build
CMD ["npm", "start"]

// === Вариант 4: Static Export (без сервера) ===
// next.config.js
const nextConfig = { output: 'export' }
// npm run build → папка /out → деплой на любой CDN
// ❗ Нет SSR, нет Server Actions, нет Route Handlers`,
    notebook: [
      'Vercel — создатели Next.js. Нулевая конфигурация, Edge Network, preview URLs',
      'npm run build + npm start — для VPS/сервера. Нужен Node.js 18+',
      'output: "export" — статичный сайт. Работает на GitHub Pages, Cloudflare Pages',
      'Переменные окружения: .env.local (дев), в панели платформы (прод). Не коммить .env!',
    ],
  },
]
