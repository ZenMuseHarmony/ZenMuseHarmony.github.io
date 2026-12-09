import PageHeader from '../components/PageHeader.jsx'
import { games } from '../data/games.js'

export default function GamesList() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-16 pt-32">
      <PageHeader path="games" title="小游戏" desc="用纯 HTML / JavaScript 写的小游戏，点开即玩，无需安装。" />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((g) => (
          <a key={g.slug} href={`#/games/${g.slug}`} className="card group flex flex-col overflow-hidden">
            <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-line bg-ink">
              {g.cover ? (
                <img src={g.cover} alt={g.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              ) : (
                <>
                  <div className="bg-grid absolute inset-0 [mask-image:none]" />
                  <span className="text-gradient relative font-mono text-6xl font-bold transition duration-500 group-hover:scale-110">
                    {g.icon}
                  </span>
                </>
              )}
              <span className="absolute bottom-3 right-3 rounded-md bg-ink/80 px-2 py-1 font-mono text-xs text-accent opacity-0 transition group-hover:opacity-100">
                ▶ play
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between font-mono text-xs text-dim">
                <span>{g.date}</span>
              </div>
              <h2 className="mt-2 font-semibold transition group-hover:text-accent">{g.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-gray-400">{g.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}

        {/* 占位卡片 */}
        <div className="flex aspect-auto min-h-[280px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-line p-6 text-center font-mono text-sm text-dim">
          <span className="text-2xl">+</span>
          more games loading…
        </div>
      </div>
    </div>
  )
}
