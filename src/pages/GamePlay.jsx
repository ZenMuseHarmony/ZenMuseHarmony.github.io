import { useRef } from 'react'
import { games } from '../data/games.js'

export default function GamePlay({ slug }) {
  const frame = useRef(null)
  const game = games.find((g) => g.slug === slug)

  if (!game) {
    return (
      <div className="mx-auto max-w-3xl px-6 pb-16 pt-32 text-center">
        <p className="font-mono text-6xl text-accent">404</p>
        <p className="mt-4 text-dim">找不到这个游戏。</p>
        <a href="#/games" className="mt-6 inline-block font-mono text-sm text-accent">
          ← 返回小游戏
        </a>
      </div>
    )
  }

  const src = `${import.meta.env.BASE_URL}games/${game.slug}/index.html`

  return (
    <div className="mx-auto max-w-5xl px-6 pb-16 pt-28">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <a href="#/games" className="font-mono text-sm text-dim transition hover:text-accent">
          ← cd ../games
        </a>
        <div className="flex gap-2">
          <button
            onClick={() => frame.current?.requestFullscreen?.()}
            className="rounded-md border border-line px-3 py-1.5 font-mono text-xs text-dim transition hover:border-accent hover:text-accent"
          >
            全屏
          </button>
          <a
            href={src}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-line px-3 py-1.5 font-mono text-xs text-dim transition hover:border-accent hover:text-accent"
          >
            新窗口打开 ↗
          </a>
        </div>
      </div>

      <h1 className="text-2xl font-bold tracking-tight">{game.title}</h1>
      <p className="mt-2 text-sm text-dim">{game.desc}</p>

      <div className="card mt-6 overflow-hidden">
        <iframe
          ref={frame}
          src={src}
          title={game.title}
          className="block aspect-[4/3] w-full bg-ink md:aspect-[16/10]"
          allow="fullscreen"
        />
      </div>
    </div>
  )
}
