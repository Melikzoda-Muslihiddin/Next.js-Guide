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
  {
    id: 16,
    slug: 'layout-js',
    title: 'layout.js',
    subtitle: 'API-справочник файла layout.js',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'Роутинг', color: 'purple' }],
    analogy: 'layout.tsx — рамка для картины. Страницы (page.tsx) меняются, рамка (шапка, меню, подвал) остаётся. При навигации layout не пересоздаётся и не теряет состояние.',
    react: 'В React оборачиваешь каждый маршрут в <Layout> вручную. Нет автоматической вложенности.',
    next: 'layout.tsx в папке автоматически оборачивает все дочерние page.tsx. Вложенность работает из коробки.',
    code: `// app/layout.tsx — корневой, ОБЯЗАТЕЛЕН. Содержит <html> и <body>
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}

// Экспорт метаданных
export const metadata = {
  title: 'Мой сайт',
  description: 'Описание',
}

// app/dashboard/layout.tsx — вложенный layout
export default function DashboardLayout({ children }) {
  return (
    <div className="flex">
      <Sidebar />
      <main>{children}</main>
    </div>
  )
}`,
    notebook: [
      'app/layout.tsx — корневой, обязателен. Единственное место где должны быть <html> и <body>',
      'layout НЕ ремаунтируется при навигации — состояние и данные сохраняются',
      'Вложенность: /app/layout.tsx → /app/dashboard/layout.tsx → page.tsx',
      'Из layout можно экспортировать metadata и generateMetadata для SEO',
    ],
  },
  {
    id: 17,
    slug: 'page-js',
    title: 'page.js',
    subtitle: 'API-справочник файла page.js',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'Роутинг', color: 'purple' }],
    analogy: 'page.tsx — сама картина внутри рамки (layout). Каждая папка в /app с файлом page.tsx становится публичным URL. Без page.tsx — папка есть, маршрут недоступен.',
    react: 'В React Router каждый <Route> указывает компонент вручную. Нет файловой системы как основы роутинга.',
    next: 'page.tsx в папке = автоматически публичный маршрут. Структура папок = URL.',
    code: `// app/page.tsx → URL: /
export default function HomePage() {
  return <h1>Главная</h1>
}

// app/about/page.tsx → URL: /about
export default function AboutPage() {
  return <h1>О нас</h1>
}

// app/blog/[slug]/page.tsx → URL: /blog/my-post
export default async function BlogPost({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ tab: string }>
}) {
  const { slug } = await params       // "my-post"
  const { tab } = await searchParams  // ?tab=comments
  return <article>{slug}</article>
}`,
    notebook: [
      'page.tsx = публичный маршрут. Без page.tsx папка существует но URL недоступен',
      'props.params — параметры динамического маршрута. В Next.js 15 — Promise, нужен await',
      'props.searchParams — query параметры (?key=value). Только в page.tsx, не в layout',
      'page.tsx — всегда лист дерева маршрутов. Не оборачивает дочерние маршруты',
    ],
  },
  {
    id: 18,
    slug: 'loading-js',
    title: 'loading.js',
    subtitle: 'API-справочник файла loading.js',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'UX', color: 'purple' }],
    analogy: 'loading.tsx — скелетон-экран. Пока page.tsx загружает данные с сервера, пользователь видит "заглушку", а не пустой белый экран. Layout при этом остаётся видимым.',
    react: 'Вручную: const [loading, setLoading] = useState(true), затем if (loading) return <Spinner />.',
    next: 'Создай loading.tsx рядом с page.tsx — Next.js автоматически оборачивает в <Suspense>.',
    code: `// app/dashboard/loading.tsx
// Показывается ПОКА dashboard/page.tsx ждёт async данные
export default function Loading() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-8 bg-white/10 rounded w-1/3" />
      <div className="h-4 bg-white/10 rounded w-full" />
      <div className="h-4 bg-white/10 rounded w-5/6" />
    </div>
  )
}

// app/dashboard/page.tsx — async страница
export default async function Dashboard() {
  // loading.tsx виден пока ждём fetchData()
  const data = await fetchData()
  return <main>{/* контент */}</main>
}`,
    notebook: [
      'loading.tsx автоматически оборачивает page.tsx в React <Suspense>',
      'Показывается мгновенно — layout рендерится сразу, только контент страницы заменяется',
      'Работает на уровне сегмента: loading.tsx в /dashboard обернёт только /dashboard/*',
      'Используй скелетоны (skeleton screens) вместо спиннеров — лучше UX',
    ],
  },
  {
    id: 19,
    slug: 'not-found-js',
    title: 'not-found.js',
    subtitle: 'API-справочник файла not-found.js',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'UX', color: 'amber' }],
    analogy: '404 страница — табличка "Закрыто" на двери. not-found.tsx говорит пользователю: маршрут существует, но конкретный ресурс (статья, товар) не найден.',
    react: 'Вручную проверяешь условие if (!post) return <NotFoundComponent /> или редиректишь.',
    next: 'Вызови notFound() из next/navigation — Next.js покажет ближайший not-found.tsx.',
    code: `// app/not-found.tsx — глобальный 404
import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h2 className="text-4xl font-bold mb-4">404</h2>
      <p className="text-white/50 mb-6">Страница не найдена</p>
      <Link href="/">На главную</Link>
    </div>
  )
}

// app/blog/[slug]/page.tsx — программный 404
import { notFound } from 'next/navigation'

export default async function BlogPost({ params }) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) notFound() // → показывает ближайший not-found.tsx

  return <article>{post.title}</article>
}`,
    notebook: [
      'notFound() из next/navigation — прерывает рендер и отдаёт HTTP 404',
      'Иерархия: not-found.tsx в /app/blog перекрывает глобальный для всех /blog/* маршрутов',
      'app/not-found.tsx — глобальный фолбэк для всего сайта',
      'Компонент серверный по умолчанию. Может экспортировать metadata',
    ],
  },
  {
    id: 20,
    slug: 'error-js',
    title: 'error.js',
    subtitle: 'API-справочник файла error.js',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'Надёжность', color: 'amber' }],
    analogy: 'error.tsx — кислородная маска в самолёте. Если двигатель встал (ошибка в странице), пассажир видит маску (error UI), а не разбитую кабину пилота (Stack Trace).',
    react: 'Вручную создаёшь class ErrorBoundary компонент и оборачиваешь нужные части приложения.',
    next: 'Создай error.tsx рядом с page.tsx — автоматически создаётся ErrorBoundary для сегмента.',
    code: `// app/dashboard/error.tsx
'use client' // error.tsx ВСЕГДА должен быть Client Component

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void  // повторить попытку рендера
}) {
  useEffect(() => {
    // Логируем в Sentry, DataDog и т.д.
    console.error(error)
  }, [error])

  return (
    <div>
      <h2>Что-то пошло не так!</h2>
      <button onClick={reset}>Попробовать снова</button>
    </div>
  )
}`,
    notebook: [
      'error.tsx ВСЕГДА "use client" — ErrorBoundary работает только на клиенте',
      'Props: error (объект ошибки с digest), reset (функция для повторного рендера)',
      'НЕ ловит ошибки в layout.tsx того же уровня — только в page.tsx',
      'app/global-error.tsx — особый файл для перехвата ошибок корневого layout',
    ],
  },
  {
    id: 21,
    slug: 'template-js',
    title: 'template.js',
    subtitle: 'API-справочник файла template.js',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'Роутинг', color: 'purple' }],
    analogy: 'template.tsx похоже на layout.tsx, но при каждой навигации создаётся заново. Как одноразовая форма: каждый раз — свежая. Layout — многоразовая: заполненная остаётся.',
    react: 'Нет прямого аналога. Для ремаунта используют трюк с key пропом на компоненте.',
    next: 'template.tsx — как layout, но ремаунтируется при каждом переходе. Нужен редко.',
    code: `// app/dashboard/template.tsx
// Отличие от layout.tsx: создаётся ЗАНОВО при каждой навигации
export default function Template({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // Эта анимация сработает при КАЖДОМ переходе на /dashboard/*
    <div className="animate-fade-in">
      {children}
    </div>
  )
}

// layout.tsx — НЕ ремаунтируется → состояние СОХРАНЯЕТСЯ
// template.tsx — ремаунтируется → состояние СБРАСЫВАЕТСЯ
// useEffect в template → сработает при каждой навигации`,
    notebook: [
      'template.tsx ремаунтируется при каждой навигации — состояние сбрасывается',
      'layout.tsx НЕ ремаунтируется — состояние и данные сохраняются между переходами',
      'Используй template для: анимаций входа, useEffect при каждом переходе, сброса форм',
      'По умолчанию предпочитай layout.tsx — template нужен только в особых случаях',
    ],
  },
  {
    id: 22,
    slug: 'default-js',
    title: 'default.js',
    subtitle: 'API-справочник файла default.js',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'Parallel Routes', color: 'blue' }],
    analogy: 'default.tsx — запасной экран для Parallel Routes. Если слот @team не знает что показать при текущем URL, он показывает default.tsx — как экран-заглушка при неизвестном состоянии.',
    react: 'Нет аналога — Parallel Routes специфичны для Next.js App Router.',
    next: 'Создай default.tsx внутри @slot папки. Показывается когда нет подходящего page.tsx для слота.',
    code: `// Структура Parallel Routes с default:
// app/
// ├── @team/
// │   ├── default.tsx      ← фолбэк для слота @team
// │   └── settings/
// │       └── page.tsx     → /settings (в @team слоте)
// ├── @analytics/
// │   ├── default.tsx      ← фолбэк для слота @analytics
// │   └── page.tsx
// └── layout.tsx

// app/@team/default.tsx
export default function TeamDefault() {
  return <div>Выберите раздел</div>
}

// Без default.tsx — получишь 404 при hard refresh
// если URL не совпадает ни с одной страницей слота`,
    notebook: [
      'default.tsx нужен в каждой @slot папке как фолбэк для Parallel Routes',
      'Показывается при hard refresh (F5) — Next.js не знает предыдущего состояния слота',
      'При soft navigation — Next.js помнит состояние слота, default.tsx не нужен',
      'Без default.tsx в слоте — 404 если URL не совпадает ни с одной страницей слота',
    ],
  },
  {
    id: 23,
    slug: 'forbidden-js',
    title: 'forbidden.js',
    subtitle: 'API-справочник файла forbidden.js',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'Безопасность', color: 'amber' }],
    analogy: 'forbidden.tsx — табличка "Вход запрещён" на двери VIP-зала. Пользователь вошёл в систему (аутентифицирован), но у него нет прав (не авторизован). Это 403, не 404.',
    react: 'Вручную проверяешь роль и рендеришь 403 компонент или редиректишь на /access-denied.',
    next: 'Вызови forbidden() из next/navigation — покажет ближайший forbidden.tsx с HTTP 403.',
    code: `// app/forbidden.tsx — глобальный 403
import Link from 'next/link'

export default function Forbidden() {
  return (
    <div className="text-center py-20">
      <h2 className="text-4xl font-bold mb-4">403</h2>
      <p className="text-white/50 mb-6">Доступ запрещён</p>
      <Link href="/">На главную</Link>
    </div>
  )
}

// app/admin/page.tsx
import { forbidden } from 'next/navigation'
import { auth } from '@/lib/auth'

export default async function AdminPage() {
  const session = await auth()

  if (!session?.user.isAdmin) {
    forbidden() // → HTTP 403, показывает forbidden.tsx
  }

  return <div>Панель администратора</div>
}`,
    notebook: [
      'forbidden() из next/navigation — HTTP 403. Появилось в Next.js 15.1',
      'Включить в next.config.js: experimental: { authInterrupts: true }',
      '403 vs 404: 403 = нет доступа (ресурс есть), 404 = ресурс не существует',
      'Иерархично: forbidden.tsx в /app/admin перекроет глобальный для /admin/* маршрутов',
    ],
  },
  {
    id: 24,
    slug: 'unauthorized-js',
    title: 'unauthorized.js',
    subtitle: 'API-справочник файла unauthorized.js',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'Безопасность', color: 'amber' }],
    analogy: 'unauthorized.tsx — страница входа. Пользователь не вошёл в систему — он вообще незнаком. "Кто ты такой? Сначала войди." Это 401, а не 403 (тот знает, но запрещён).',
    react: 'Вручную проверяешь сессию и редиректишь на /login или рендеришь форму входа.',
    next: 'Вызови unauthorized() из next/navigation — HTTP 401, покажет unauthorized.tsx.',
    code: `// app/unauthorized.tsx — глобальный 401
import Link from 'next/link'

export default function Unauthorized() {
  return (
    <div className="text-center py-20">
      <h2 className="text-4xl font-bold mb-4">401</h2>
      <p className="text-white/50 mb-6">Необходима авторизация</p>
      <Link href="/login">Войти</Link>
    </div>
  )
}

// app/profile/page.tsx
import { unauthorized } from 'next/navigation'
import { getSession } from '@/lib/auth'

export default async function ProfilePage() {
  const session = await getSession()

  if (!session) {
    unauthorized() // → HTTP 401, показывает unauthorized.tsx
  }

  return <div>Профиль: {session.user.name}</div>
}`,
    notebook: [
      'unauthorized() из next/navigation — HTTP 401. Появилось в Next.js 15.1',
      'Включить: experimental: { authInterrupts: true } в next.config.js',
      '401 (unauthorized) = не вошёл. 403 (forbidden) = вошёл, но нет прав',
      'Можно вставить форму входа прямо в unauthorized.tsx вместо редиректа на /login',
    ],
  },
  {
    id: 25,
    slug: 'route-js',
    title: 'route.js',
    subtitle: 'API-справочник специального файла route.js',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'API', color: 'blue' }],
    analogy: 'route.ts — мини Express-контроллер. Вместо app.get("/api/users", handler) — просто создай app/api/users/route.ts с функцией GET. Файл = endpoint.',
    react: 'Нет. Нужен отдельный backend сервер (Express, Fastify, Hono).',
    next: 'route.ts в папке = REST endpoint. Экспортируй функции GET, POST, PUT, DELETE...',
    code: `// app/api/users/route.ts → GET /api/users, POST /api/users
import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  const users = await db.users.findMany()
  return NextResponse.json(users)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const user = await db.users.create({ data: body })
  return NextResponse.json(user, { status: 201 })
}

// app/api/users/[id]/route.ts → DELETE /api/users/42
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  await db.users.delete({ where: { id } })
  return new NextResponse(null, { status: 204 })
}`,
    notebook: [
      'route.ts и page.tsx НЕ могут быть в одной папке — конфликт маршрутов',
      'Поддерживаются: GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS',
      'NextResponse.json(data, { status, headers }) — стандартный JSON ответ',
      'Для внутренних мутаций — лучше Server Actions. route.ts — для публичного API',
    ],
  },
  {
    id: 26,
    slug: 'instrumentation-js',
    title: 'instrumentation.js',
    subtitle: 'API-справочник файла instrumentation.js',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'Мониторинг', color: 'blue' }],
    analogy: 'instrumentation.ts — датчики в самолёте. Включаются при запуске двигателей (сервер стартует) и отправляют телеметрию в диспетчерскую (Sentry, DataDog, OpenTelemetry).',
    react: 'Инициализация мониторинга в index.tsx или App.tsx — только клиент, без серверного хука.',
    next: 'instrumentation.ts в корне — выполняется один раз при старте сервера. Идеально для APM.',
    code: `// instrumentation.ts (в корне проекта, рядом с package.json)
export async function register() {
  // Вызывается ОДИН РАЗ при старте Next.js сервера

  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Только для Node.js runtime
    const { init } = await import('./sentry.server.config')
    init()
  }

  if (process.env.NEXT_RUNTIME === 'edge') {
    // Только для Edge Runtime
    const { init } = await import('./sentry.edge.config')
    init()
  }
}

// Перехват ВСЕХ серверных ошибок в одном месте
export function onRequestError(
  err: Error,
  request: { path: string; method: string },
  context: { routerKind: string }
) {
  console.error('[Server Error]', err.message, request.path)
}`,
    notebook: [
      'register() — вызывается один раз при старте сервера, не при каждом запросе',
      'NEXT_RUNTIME: "nodejs" — обычный сервер, "edge" — Edge Runtime (Vercel Edge)',
      'onRequestError — хук для централизованного логирования всех серверных ошибок',
      'Используй для: Sentry, DataDog, OpenTelemetry, Winston логгер на уровне сервера',
    ],
  },
  {
    id: 27,
    slug: 'instrumentation-client-js',
    title: 'instrumentation-client.js',
    subtitle: 'API-справочник файла instrumentation-client.js',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'Мониторинг', color: 'blue' }],
    analogy: 'instrumentation-client.ts — датчики для браузера. Запускаются когда пользователь открывает страницу и отслеживают: JS-ошибки, производительность, навигацию между страницами.',
    react: 'Инициализация в index.tsx. Нет стандартного хука для отслеживания навигации.',
    next: 'Добавлен в Next.js 15.3. instrumentation-client.ts — клиентский аналог instrumentation.ts.',
    code: `// instrumentation-client.ts (в корне проекта)
// Выполняется при загрузке клиентского JavaScript бандла

export function register() {
  // Инициализация клиентского Sentry
  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    tracesSampleRate: 1.0,
    integrations: [Sentry.browserTracingIntegration()],
  })
}

// Вызывается при каждой навигации (soft navigation)
export function onRouteChange() {
  // Трекинг просмотров страниц
  analytics.page(window.location.pathname)

  // Завершить прогресс-бар навигации
  NProgress.done()
}`,
    notebook: [
      'Добавлен в Next.js 15.3. Клиентский аналог instrumentation.ts',
      'register() — выполняется один раз при загрузке клиентского бандла в браузере',
      'onRouteChange() — хук для каждой client-side навигации между страницами',
      'Используй для: Sentry клиент, Google Analytics, progress bar, Web Vitals',
    ],
  },
  {
    id: 28,
    slug: 'mdx-components-js',
    title: 'mdx-components.js',
    subtitle: 'API-справочник файла mdx-components.js',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'Контент', color: 'blue' }],
    analogy: 'mdx-components.ts — словарь перевода для MDX. MDX пишет "h1" — ты говоришь: "замени на мой <StyledH1>". Стандартные Markdown элементы превращаются в твои компоненты.',
    react: 'В React настраиваешь MDX компоненты в каждом <MDXProvider> отдельно по месту.',
    next: 'mdx-components.tsx в корне — глобальный маппинг MDX элементов. Обязателен для @next/mdx.',
    code: `// mdx-components.tsx (в корне, рядом с next.config.js)
// ОБЯЗАТЕЛЕН при использовании @next/mdx плагина
import type { MDXComponents } from 'mdx/types'
import Image, { ImageProps } from 'next/image'
import Link from 'next/link'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // HTML теги → кастомные компоненты
    h1: ({ children }) => (
      <h1 className="text-4xl font-bold mt-8 mb-4">{children}</h1>
    ),
    a: ({ href, children }) => (
      <Link href={href!} className="text-purple-400 underline">
        {children}
      </Link>
    ),
    img: (props) => (
      <Image sizes="100vw" style={{ width: '100%', height: 'auto' }}
        {...(props as ImageProps)} />
    ),
    ...components, // передаём существующие компоненты дальше
  }
}`,
    notebook: [
      'mdx-components.tsx — обязателен при использовании @next/mdx плагина',
      'useMDXComponents — функция возвращает маппинг: HTML тег → React компонент',
      'img → next/image, a → next/link — автоматическая оптимизация внутри MDX файлов',
      'MDX позволяет использовать JSX компоненты прямо в Markdown (.mdx файлы)',
    ],
  },
  {
    id: 29,
    slug: 'proxy-js',
    title: 'proxy.js',
    subtitle: 'API-справочник файла proxy.js',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'Конфиг', color: 'amber' }],
    analogy: 'proxy.js — инструкция для ресепшн: "если клиент просит /api/data — тихо перенаправь на backend.company.com/data". Клиент не знает куда реально ушёл запрос.',
    react: 'CRA: поле proxy в package.json. Vite: server.proxy в vite.config.ts.',
    next: 'В next.config.js функция rewrites() настраивает прозрачное проксирование запросов.',
    code: `// next.config.js — конфигурация прокси через rewrites
const nextConfig = {
  async rewrites() {
    return [
      {
        // /api/weather/* → внешний API
        source: '/api/weather/:path*',
        destination: 'https://api.weather.com/:path*',
      },
      {
        // /backend/* → локальный микросервис
        source: '/backend/:path*',
        destination: 'http://localhost:3001/:path*',
      },
    ]
  },

  async redirects() {
    return [
      {
        source: '/old-path',
        destination: '/new-path',
        permanent: true, // 301 редирект
      },
    ]
  },
}

module.exports = nextConfig`,
    notebook: [
      'rewrites() — прозрачный прокси. URL в браузере НЕ меняется',
      'redirects() — перенаправление с изменением URL. permanent: true = HTTP 301',
      ':path* — захватывает всё после сегмента и передаёт на destination',
      'Основное использование: скрыть реальный URL API, обойти CORS, legacy URLs',
    ],
  },
  {
    id: 30,
    slug: 'dynamic-segments',
    title: 'Dynamic Segments',
    subtitle: 'Динамические сегменты URL',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'Роутинг', color: 'purple' }],
    analogy: 'Динамический сегмент — именная полка в гардеробе. [slug] — одна вещь, [...slug] — целая секция, [[...slug]] — секция опциональна (пустая тоже подходит).',
    react: 'react-router: <Route path="/blog/:slug"> или <Route path="/docs/*">.',
    next: 'Папка в скобках: [slug] → один сегмент, [...slug] → catch-all, [[...slug]] → опциональный.',
    code: `// [slug] → /blog/my-post  (один сегмент)
// app/blog/[slug]/page.tsx
export default async function Post({ params }) {
  const { slug } = await params  // "my-post"
  return <h1>Статья: {slug}</h1>
}

// [...slug] → /docs/a/b/c  (один или несколько)
// app/docs/[...slug]/page.tsx
export default async function Docs({ params }) {
  const { slug } = await params  // ["a", "b", "c"]
  return <div>{slug.join(' / ')}</div>
}

// [[...slug]] → /shop  И  /shop/men/shoes  (ноль или несколько)
// app/shop/[[...slug]]/page.tsx
export default async function Shop({ params }) {
  const { slug } = await params  // undefined | ["men", "shoes"]
  return <div>{slug ? slug.join('/') : 'Все товары'}</div>
}`,
    notebook: [
      '[slug] — одиночный параметр. params.slug — строка',
      '[...slug] — catch-all. params.slug — массив строк. Нужен хотя бы один сегмент',
      '[[...slug]] — опциональный catch-all. Совпадает и без сегментов (пустой URL)',
      'generateStaticParams() — предгенерация статических маршрутов из динамических',
    ],
  },
  {
    id: 31,
    slug: 'route-groups',
    title: 'Route Groups',
    subtitle: 'Группировка маршрутов без влияния на URL',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'Структура', color: 'purple' }],
    analogy: 'Route Groups — папки-организаторы. Ты группируешь файлы в папку "(проект-А)", но название папки не появляется в URL. Структура для людей, не для браузера.',
    react: 'В React Router вкладываешь <Route> для организации. Нет файловых соглашений.',
    next: 'Папка в круглых скобках (marketing) — группа. Не добавляет сегмент в URL.',
    code: `// app/
// ├── (marketing)/        ← группа — НЕ влияет на URL
// │   ├── layout.tsx      ← layout ТОЛЬКО для marketing
// │   ├── page.tsx        → URL: /
// │   └── about/
// │       └── page.tsx    → URL: /about
// │
// ├── (shop)/             ← другая группа
// │   ├── layout.tsx      ← отдельный layout для shop
// │   ├── products/
// │   │   └── page.tsx    → URL: /products
// │   └── cart/
// │       └── page.tsx    → URL: /cart
// │
// └── layout.tsx          ← корневой layout для всех

// Кейс: разные layouts для auth и public страниц:
// (auth)/login/page.tsx   → /login  (с auth layout)
// (public)/page.tsx       → /       (с public layout)`,
    notebook: [
      '(group-name) — скобки = группа. Имя папки не добавляется в URL',
      'Каждая группа может иметь свой layout.tsx — разные обёртки для разных разделов',
      'Популярный паттерн: (auth) и (public) с разными layout для авторизованных страниц',
      'Нельзя: два page.tsx для одного URL из разных групп — ошибка сборки',
    ],
  },
  {
    id: 32,
    slug: 'parallel-routes',
    title: 'Parallel Routes',
    subtitle: 'Одновременный рендер нескольких страниц',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'Продвинутый', color: 'amber' }],
    analogy: 'Parallel Routes — разделённый экран в телевизоре. Смотришь матч и новости одновременно. У каждой части — своя навигация и своё состояние загрузки.',
    react: 'Нет аналога. Рендеришь несколько компонентов в одном layout — без независимой навигации.',
    next: '@slot папки — слоты для параллельных маршрутов. Каждый слот получает свои page.tsx.',
    code: `// app/
// ├── @team/              ← слот "team"
// │   ├── default.tsx     ← фолбэк
// │   └── page.tsx
// ├── @analytics/         ← слот "analytics"
// │   ├── default.tsx
// │   └── page.tsx
// └── layout.tsx          ← получает слоты как props

// app/layout.tsx
export default function Layout({
  children,
  team,
  analytics,
}: {
  children: React.ReactNode
  team: React.ReactNode      // ← содержимое @team
  analytics: React.ReactNode // ← содержимое @analytics
}) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <main className="col-span-2">{children}</main>
      <aside>{team}</aside>
      <aside>{analytics}</aside>
    </div>
  )
}`,
    notebook: [
      '@folder — папка с @ создаёт слот. Не влияет на URL',
      'Слоты передаются в layout.tsx как props: { children, team, analytics }',
      'У каждого слота — независимая навигация и независимое состояние загрузки',
      'Нужен default.tsx в каждом слоте — фолбэк при hard refresh (F5)',
    ],
  },
  {
    id: 33,
    slug: 'intercepting-routes',
    title: 'Intercepting Routes',
    subtitle: 'Перехват маршрутов для модальных окон',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'Продвинутый', color: 'amber' }],
    analogy: 'Intercepting Routes — попап в торговом центре. Ты идёшь к стенду (кликаешь товар) — открывается попап внутри текущей страницы. Но если отправить ссылку другу — он видит полную страницу.',
    react: 'Вручную через состояние: isModal + URL param. Сложно с SSR и прямыми ссылками.',
    next: '(.) — перехват того же уровня, (..) — уровень выше, (...) — из корня.',
    code: `// URL-based modal: клик → попап, прямая ссылка → полная страница
// app/
// ├── feed/
// │   └── page.tsx           → /feed (лента фото)
// ├── photo/
// │   └── [id]/
// │       └── page.tsx       → /photo/1 (полная страница)
// ├── @modal/
// │   └── (.)photo/          ← перехват /photo из того же уровня
// │       └── [id]/
// │           └── page.tsx   → попап при клике из /feed
// └── layout.tsx

// app/@modal/(.)photo/[id]/page.tsx
export default async function PhotoModal({ params }) {
  const { id } = await params
  const photo = await getPhoto(id)
  return (
    <dialog className="fixed inset-0 z-50" open>
      <img src={photo.url} alt={photo.title} />
    </dialog>
  )
}`,
    notebook: [
      '(.) — перехватить маршрут того же уровня папки',
      '(..) — перехватить маршрут уровнем выше, (...) — из корня /app',
      'Обычно используется с Parallel Routes (@modal) для "URL-driven modals"',
      'При soft navigation → попап. При hard refresh или прямой ссылке → полная страница',
    ],
  },
  {
    id: 34,
    slug: 'public-folder',
    title: 'public',
    subtitle: 'Статические файлы в Next.js',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'Основы', color: 'purple' }],
    analogy: 'Папка /public — витрина магазина. Всё что там лежит — видно всем без обработки. /public/logo.png → URL /logo.png. Никакой компиляции, никакого сервера.',
    react: 'В CRA и Vite тоже /public. Те же принципы, тот же подход.',
    next: '/public в корне. Файлы доступны по URL /filename. Next.js не обрабатывает их.',
    code: `// Структура /public:
// my-app/
// └── public/
//     ├── favicon.ico      → URL: /favicon.ico
//     ├── logo.png         → URL: /logo.png
//     ├── robots.txt       → URL: /robots.txt
//     └── images/
//         └── hero.jpg     → URL: /images/hero.jpg

// В компонентах — просто путь от корня:
// ❌ Не надо: import logo from '../../public/logo.png'
// ✅ Правильно:
<img src="/logo.png" alt="Logo" />

// ✅ Лучше — с оптимизацией через next/image:
import Image from 'next/image'
<Image src="/logo.png" alt="Logo" width={120} height={40} />

// public/robots.txt:
// User-agent: *
// Allow: /`,
    notebook: [
      '/public — корень для статических файлов. /public/img.png → URL /img.png (без /public)',
      'НЕ используй import для картинок из /public — просто пиши путь "/filename"',
      'favicon.ico, robots.txt, sitemap.xml, og-images — кладут в /public',
      'Файлы кэшируются надолго. Для versioning — добавляй хэш в имя файла',
    ],
  },
  {
    id: 35,
    slug: 'src-folder',
    title: 'src',
    subtitle: 'Альтернативная структура с папкой src',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'Структура', color: 'purple' }],
    analogy: 'Папка /src — хранить все личные вещи в одной комнате вместо разбрасывать по всему дому. /src/app, /src/lib, /src/components — весь исходный код в одном месте.',
    react: 'CRA и Vite используют /src по умолчанию. Стандартная практика в React экосистеме.',
    next: '/src опциональна. /src/app вместо /app. create-next-app спросит при создании проекта.',
    code: `// Структура БЕЗ /src (по умолчанию):
// my-app/
// ├── app/           ← роуты
// ├── components/    ← компоненты
// ├── lib/           ← утилиты
// └── public/        ← статика

// Структура С /src (опционально):
// my-app/
// ├── src/
// │   ├── app/       ← роуты
// │   ├── components/
// │   └── lib/
// └── public/        ← статика ОСТАЁТСЯ в корне!

// tsconfig.json — алиас настраивается автоматически
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]  // @/components вместо ../../components
    }
  }
}`,
    notebook: [
      '/src — опциональная папка. create-next-app предложит её при инициализации',
      '/public и конфиги (next.config.js, package.json) — остаются в корне, не в /src',
      '@/ алиас работает в обоих случаях: указывает на /src или на / корень',
      'Выбери структуру в начале — смена потребует обновления всех импортов',
    ],
  },
  {
    id: 36,
    slug: 'metadata-files',
    title: 'Metadata Files',
    subtitle: 'Файловые соглашения для метаданных',
    tags: [{ label: 'Файл-соглашения', color: 'teal' }, { label: 'SEO', color: 'blue' }],
    analogy: 'Metadata Files — визитные карточки сайта для поисковиков и браузеров. favicon.ico — иконка вкладки, opengraph-image.png — превью в Telegram/VK, robots.txt — инструкция для ботов.',
    react: 'Вручную добавляешь <link> и <meta> в <head>. Нет файловых соглашений.',
    next: 'Специальные файлы в /app автоматически генерируют нужные теги без кода.',
    code: `// Статичные metadata файлы в /app:
// app/
// ├── favicon.ico          ← иконка вкладки
// ├── icon.png             ← иконка (или .svg, .ico)
// ├── apple-icon.png       ← иконка для iOS
// ├── opengraph-image.png  ← превью для соцсетей
// ├── twitter-image.png    ← превью для Twitter/X
// ├── robots.txt           ← или robots.ts (динамический)
// └── sitemap.xml          ← или sitemap.ts (динамический)

// app/sitemap.ts — типизированная карта сайта
import { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts()
  return [
    { url: 'https://example.com', lastModified: new Date() },
    ...posts.map(post => ({
      url: \`https://example.com/blog/\${post.slug}\`,
      lastModified: post.updatedAt,
    }))
  ]
}`,
    notebook: [
      'favicon.ico в /app — автоматически добавляется в <head> без кода',
      'opengraph-image.png — превью при шаре ссылки в Telegram, VK, WhatsApp',
      'robots.ts и sitemap.ts — TypeScript версии с доступом к БД и динамическим данным',
      'opengraph-image.tsx — можно генерировать изображения на лету через ImageResponse',
    ],
  },
  {
    id: 37,
    slug: 'route-segment-config',
    title: 'Route Segment Config',
    subtitle: 'Настройка поведения сегментов маршрута',
    tags: [{ label: 'Конфиг', color: 'amber' }, { label: 'Перформанс', color: 'purple' }],
    analogy: 'Route Segment Config — настройки страницы: "эта страница статическая", "кэш 60 секунд", "рендерить на Edge". Экспортируешь константы из файла — Next.js подстраивается.',
    react: 'Нет. Поведение рендеринга определяется на уровне всего приложения, не страницы.',
    next: 'Экспортируй константы (dynamic, revalidate, runtime...) из page.tsx или layout.tsx.',
    code: `// app/blog/page.tsx — примеры Route Segment Config

// Режим рендеринга
export const dynamic = 'auto'          // авто (по умолчанию)
export const dynamic = 'force-dynamic' // SSR: всегда свежий запрос
export const dynamic = 'force-static'  // SSG: всегда статика

// ISR: ревалидация в секундах
export const revalidate = 60   // обновлять каждые 60 секунд
export const revalidate = false // кэшировать навсегда

// Runtime
export const runtime = 'nodejs' // Node.js (по умолчанию)
export const runtime = 'edge'   // Edge Runtime (быстрее, но меньше API)

// Поведение с неизвестными параметрами
export const dynamicParams = true  // неизвестный param → SSR
export const dynamicParams = false // неизвестный param → 404

// Предпочтительный регион деплоя
export const preferredRegion = ['fra1', 'sfo1']`,
    notebook: [
      'dynamic = "force-static" → SSG, "force-dynamic" → SSR, "auto" → Next.js решает сам',
      'revalidate = 60 → ISR: страница пересоздаётся каждые 60 секунд фоново',
      'runtime = "edge" — Edge Functions: быстрее старта, но нет Node.js API (нет fs)',
      'Экспортируй из page.tsx или layout.tsx — применяется ко всему сегменту',
    ],
  },
]
