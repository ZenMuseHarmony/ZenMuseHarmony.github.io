import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import WechatCard from '../components/WechatCard.jsx'
import { posts, allTags } from '../lib/posts.js'

export default function BlogList() {
  const [tag, setTag] = useState('')
  const list = tag ? posts.filter((p) => p.tags.includes(tag)) : posts

  return (
    <div className="mx-auto max-w-5xl px-6 pb-16 pt-32">
      <PageHeader path="blog" title="博客" desc="关于 AI 应用、机器学习与数据科学的笔记和思考。">
        {allTags.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {['', ...allTags].map((t) => (
              <button
                key={t || 'all'}
                onClick={() => setTag(t)}
                className={`tag cursor-pointer transition ${tag === t ? 'border-accent/60 text-accent' : 'hover:text-white'}`}
              >
                {t ? `#${t}` : 'all'}
              </button>
            ))}
          </div>
        )}
      </PageHeader>

      <div className="grid gap-10 md:grid-cols-[1fr_280px]">
        <ul className="space-y-4">
          {list.length === 0 && <li className="card p-6 text-sm text-dim">还没有文章，敬请期待。</li>}
          {list.map((p) => (
            <li key={p.slug}>
              <a href={`#/blog/${p.slug}`} className="card group block p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-dim">
                  <span>{p.date}</span>
                  <span>·</span>
                  <span>{p.minutes} min read</span>
                  {p.draft && <span className="text-amber-300">draft</span>}
                </div>
                <h2 className="mt-2 text-lg font-semibold transition group-hover:text-accent">{p.title}</h2>
                {p.summary && <p className="mt-2 text-sm leading-6 text-gray-400">{p.summary}</p>}
                {p.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="tag">
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
              </a>
            </li>
          ))}
        </ul>

        <aside className="space-y-4 md:sticky md:top-24 md:self-start">
          <WechatCard variant="compact" />
          <div className="card p-4 font-mono text-xs leading-6 text-dim">
            <p className="text-gray-300">{posts.length} posts</p>
            <p>{allTags.length} tags</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
