import { notFound } from "next/navigation";
import Link from "next/link";
import { topics } from "@/lib/topics";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const topic = topics.find((t) => t.slug === slug);
  if (!topic) return { title: "Not Found" };
  return {
    title: `${topic.title} — Next.js Guide`,
    description: topic.subtitle,
  };
}

const tagClass: Record<string, string> = {
  purple: "tag-purple",
  teal: "tag-teal",
  amber: "tag-amber",
  blue: "tag-blue",
};

function highlightCode(code: string): string {
  return (
    code
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      // comments
      .replace(/(\/\/[^\n]*)/g, '<span class="token-cm">$1</span>')
      // strings
      .replace(
        /('(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/g,
        '<span class="token-str">$1</span>',
      )
      // keywords
      .replace(
        /\b(export|default|import|from|async|await|const|let|var|function|return|if|else|new|typeof|instanceof)\b/g,
        '<span class="token-kw">$1</span>',
      )
      // JSX tags (basic)
      .replace(
        /(&lt;\/?[A-Za-z][A-Za-z0-9.]*)/g,
        '<span class="token-tag">$1</span>',
      )
      // functions
      .replace(/\b([A-Z][a-zA-Z]+)\(/g, '<span class="token-fn">$1</span>(')
  );
}

export default async function TopicPage({ params }: Props) {
  const { slug } = await params;
  const idx = topics.findIndex((t) => t.slug === slug);
  if (idx === -1) notFound();

  const topic = topics[idx];
  const prev = idx > 0 ? topics[idx - 1] : null;
  const next = idx < topics.length - 1 ? topics[idx + 1] : null;

  return (
    <div className="mx-auto max-w-3xl px-6 py-10 animate-fade-up">
      {/* Header */}
      <div className="mb-8">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {/* Number badge */}
          <span className="font-mono text-xs text-white/25">
            {String(idx + 1).padStart(2, "0")} / {topics.length}
          </span>
          {/* Tags */}
          {topic.tags.map((tag) => (
            <span
              key={tag.label}
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${tagClass[tag.color]}`}
            >
              {tag.label}
            </span>
          ))}
        </div>

        <h1 className="mb-2 font-[family-name:var(--font-syne)] text-4xl font-extrabold text-white">
          {topic.title}
        </h1>
        <p className="text-base text-white/45">{topic.subtitle}</p>
      </div>

      {/* Analogy */}
      <section className="mb-6 rounded-xl border border-white/6 bg-white/[0.02] p-5">
        <div className="mb-2 flex items-center gap-2">
          <span className="text-lg">💡</span>
          <h2 className="text-xs font-bold uppercase tracking-widest text-white/30">
            Аналогия
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-white/65">{topic.analogy}</p>
      </section>

      {/* React vs Next */}
      <section className="mb-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-cyan-500/15 bg-cyan-500/5 p-4">
          <div className="mb-2 text-[10px] font-bold uppercase tracking-widest text-cyan-400">
            ⚛ React
          </div>
          <p className="text-sm leading-relaxed text-white/55">{topic.react}</p>
        </div>
        <div className="rounded-xl border border-purple-500/15 bg-purple-500/5 p-4">
          <div className="mb-2 text-[10px] font-bold uppercase tracking-widest text-purple-400">
            ▲ Next.js
          </div>
          <p className="text-sm leading-relaxed text-white/55">{topic.next}</p>
        </div>
      </section>

      {/* Code */}
      <section className="mb-6">
        <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-white/30">
          Код
        </h2>
        <div className="relative rounded-xl border border-white/6 bg-[#0d0d18]">
          {/* Dots */}
          <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-3">
            <div className="h-2.5 w-2.5 rounded-full bg-red-500/50" />
            <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/50" />
            <div className="h-2.5 w-2.5 rounded-full bg-green-500/50" />
            <span className="ml-2 text-[10px] text-white/20 font-mono">
              example.tsx
            </span>
          </div>
          <pre className="overflow-x-auto p-5">
            <code
              className="code-block text-white/80"
              dangerouslySetInnerHTML={{ __html: highlightCode(topic.code) }}
            />
          </pre>
        </div>
      </section>

      {/* Notebook */}
      <section className="mb-8 notebook-callout rounded-r-xl p-5">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-base">📓</span>
          <h2 className="text-xs font-bold uppercase tracking-widest text-purple-400">
            В тетрадь / Obsidian
          </h2>
        </div>
        <ul className="space-y-2.5">
          {topic.notebook.map((note, i) => (
            <li
              key={i}
              className="flex gap-3 text-sm text-white/60 leading-relaxed"
            >
              <span className="mt-0.5 shrink-0 font-mono text-[10px] text-purple-500/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                dangerouslySetInnerHTML={{
                  __html: note.replace(
                    /\*\*(.*?)\*\*/g,
                    '<strong class="text-white/90 font-semibold">$1</strong>',
                  ),
                }}
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-4">
        {prev ? (
          <Link
            href={`/topics/${prev.slug}`}
            className="flex items-center gap-2 rounded-xl border border-white/6 bg-white/[0.02] px-4 py-3 text-sm text-white/50 transition-all hover:border-white/15 hover:text-white/90 max-w-[45%]"
          >
            <span className="text-white/25">←</span>
            <span className="truncate">{prev.title}</span>
          </Link>
        ) : (
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl border border-white/6 bg-white/[0.02] px-4 py-3 text-sm text-white/50 transition-all hover:border-white/15 hover:text-white/90"
          >
            <span className="text-white/25">←</span>
            <span>Все темы</span>
          </Link>
        )}

        {next ? (
          <Link
            href={`/topics/${next.slug}`}
            className="flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-4 py-3 text-sm text-purple-300 transition-all hover:bg-purple-500/20 ml-auto max-w-[45%]"
          >
            <span className="truncate">{next.title}</span>
            <span className="text-purple-500 shrink-0">→</span>
          </Link>
        ) : (
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-4 py-3 text-sm text-purple-300 transition-all hover:bg-purple-500/20 ml-auto"
          >
            <span>На главную</span>
            <span className="text-purple-500">→</span>
          </Link>
        )}
      </div>
    </div>
  );
}
