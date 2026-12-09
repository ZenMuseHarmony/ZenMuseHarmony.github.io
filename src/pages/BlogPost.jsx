import { useMemo } from 'react'
import WechatCard from '../components/WechatCard.jsx'
import { posts, getPost, renderMarkdown } from '../lib/posts.js'

export default function BlogPost({ slug }) {
  const post = getPost(slug)
  const html = useMemo(() => (post ? renderMarkdown(post.body) : ''), [post])

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-6 pb-16 pt-32 text-center">
        <p className="font-mono text-6xl text-accent">404</p>
        <p className="mt-4 text-dim">找不到这篇文章。</p>
        <a href="#/blog" className="mt-6 inline-block font-mono text-sm text-accent">
          ← 返回博客
        </a>
      </div>
    )
  }

  const idx = posts.indexOf(post)
  const newer = posts[idx - 1]
  const older = posts[idx + 1]

  return (
    <article className="mx-auto max-w-3xl px-6 pb-16 pt-32">
      <a href="#/blog" className="font-mono text-sm text-dim transition hover:text-accent">
        ← cd ../blog
      </a>

      <header className="mt-8 border-b border-line pb-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-dim">
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.minutes} min read</span>
        </div>
        <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight md:text-4xl">{post.title}</h1>
        {post.tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span key={t} className="tag">
                #{t}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="markdown mt-10" dangerouslySetInnerHTML={{ __html: html }} />

      <div className="mt-16">
        <WechatCard variant="compact" />
      </div>

      <nav className="mt-8 grid gap-4 sm:grid-cols-2">
        {older ? (
          <a href={`#/blog/${older.slug}`} className="card p-4">
            <p className="font-mono text-xs text-dim">← 上一篇</p>
            <p className="mt-1 text-sm">{older.title}</p>
          </a>
        ) : (
          <span />
        )}
        {newer && (
          <a href={`#/blog/${newer.slug}`} className="card p-4 text-right">
            <p className="font-mono text-xs text-dim">下一篇 →</p>
            <p className="mt-1 text-sm">{newer.title}</p>
          </a>
        )}
      </nav>
    </article>
  )
}
