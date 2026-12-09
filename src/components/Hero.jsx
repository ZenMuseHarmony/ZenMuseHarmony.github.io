import { useEffect, useState } from 'react'
import { profile } from '../data/resume.js'

// 打字机效果：循环展示 profile.roles
function useTyping(words, speed = 70, pause = 1600) {
  const [text, setText] = useState('')
  const [i, setI] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[i % words.length]
    let t
    if (!deleting && text === word) {
      t = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setI((v) => v + 1)
    } else {
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? speed / 2 : speed,
      )
    }
    return () => clearTimeout(t)
  }, [text, deleting, i, words, speed, pause])

  return text
}

export default function Hero() {
  const typed = useTyping(profile.roles)

  return (
    <section id="top" className="relative flex min-h-screen items-center px-6 pt-16">
      {/* 光晕 */}
      <div className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-[420px] w-[420px] -translate-x-1/2 animate-float rounded-full bg-accent/15 blur-[120px]" />
      <div className="pointer-events-none absolute right-[10%] top-1/2 -z-10 h-[280px] w-[280px] animate-float rounded-full bg-accent-2/15 blur-[110px] [animation-delay:-4s]" />

      <div className="mx-auto grid w-full max-w-5xl items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-3 py-1 font-mono text-xs text-dim">
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
            {profile.status}
          </p>

          <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
            {profile.name}
            <span className="mt-3 block font-mono text-2xl font-medium text-dim md:text-3xl">{profile.nameEn}</span>
          </h1>

          <p className="mt-6 h-8 font-mono text-lg md:text-xl">
            <span className="text-dim">&gt; </span>
            <span className="text-gradient font-semibold">{typed}</span>
            <span className="animate-blink text-accent">▍</span>
          </p>

          <p className="mt-6 max-w-xl leading-relaxed text-dim">{profile.tagline}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-cyan-300"
            >
              查看项目
            </a>
            <a
              href="#/blog"
              className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold transition hover:border-accent hover:text-accent"
            >
              博客
            </a>
            <a
              href="#/games"
              className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold transition hover:border-accent hover:text-accent"
            >
              小游戏
            </a>
            {profile.resume && (
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold transition hover:border-accent hover:text-accent"
              >
                简历 PDF
              </a>
            )}
          </div>
        </div>

        {/* 终端卡片 */}
        <div className="card overflow-hidden font-mono text-[13px] shadow-2xl shadow-accent/5">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 text-xs text-dim">mohan@dev: ~</span>
          </div>
          <div className="space-y-1.5 p-5 leading-relaxed">
            <p>
              <span className="text-emerald-400">❯</span> whoami
            </p>
            <p className="text-dim">AI application engineer · data scientist</p>
            <p className="pt-2">
              <span className="text-emerald-400">❯</span> cat profile.yml
            </p>
            <p>
              <span className="text-accent-2">next</span>: <span className="text-dim">Huawei GTS</span>
            </p>
            <p>
              <span className="text-accent-2">degree</span>: <span className="text-dim">M.S. @ Georgia Tech</span>
            </p>
            <p>
              <span className="text-accent-2">models</span>: <span className="text-dim">[Transformer, ViT, GNN]</span>
            </p>
            <p>
              <span className="text-accent-2">stack</span>: <span className="text-dim">[PyTorch, sklearn, HF]</span>
            </p>
            <p>
              <span className="text-accent-2">kaggle</span>: <span className="text-amber-300">silver 🥈 47/1327</span>
            </p>
            <p className="pt-2">
              <span className="text-emerald-400">❯</span> <span className="animate-blink">▍</span>
            </p>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs text-dim transition hover:text-accent"
      >
        scroll ↓
      </a>
    </section>
  )
}
