import Section from './Section.jsx'
import { posts } from '../lib/posts.js'
import { games } from '../data/games.js'

export default function Explore() {
  const latest = posts.slice(0, 3)

  return (
    <Section id="explore" index="04" subtitle="explore" title="博客与小游戏">
      <div className="grid gap-5 md:grid-cols-2">
        <a href="#/blog" className="card group flex flex-col p-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm text-accent">/blog</span>
            <span className="font-mono text-xs text-dim">{posts.length} posts</span>
          </div>
          <h3 className="mt-3 text-xl font-semibold transition group-hover:text-accent">博客 →</h3>
          <p className="mt-2 text-sm leading-6 text-dim">AI 应用、机器学习与数据科学的笔记与思考。</p>
          <ul className="mt-5 space-y-2 border-t border-line pt-4">
            {latest.map((p) => (
              <li key={p.slug} className="flex items-baseline justify-between gap-4 text-sm">
                <span className="truncate text-gray-300">{p.title}</span>
                <span className="shrink-0 font-mono text-xs text-dim">{p.date}</span>
              </li>
            ))}
          </ul>
        </a>

        <a href="#/games" className="card group relative flex flex-col overflow-hidden p-6">
          <div className="pointer-events-none absolute -bottom-10 -right-6 font-mono text-[140px] font-bold leading-none text-white/[0.03] transition group-hover:text-accent/[0.08]">
            ▶
          </div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm text-accent">/games</span>
            <span className="font-mono text-xs text-dim">{games.length} games</span>
          </div>
          <h3 className="mt-3 text-xl font-semibold transition group-hover:text-accent">小游戏 →</h3>
          <p className="mt-2 text-sm leading-6 text-dim">纯 HTML / JS 小游戏，点开即玩。</p>
          <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
            {games.map((g) => (
              <span key={g.slug} className="tag">
                {g.icon} {g.title.split(' · ')[0]}
              </span>
            ))}
          </div>
        </a>
      </div>
    </Section>
  )
}
