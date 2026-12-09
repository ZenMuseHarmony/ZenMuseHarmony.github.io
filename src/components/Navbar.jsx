import { useEffect, useState } from 'react'

// href 以 #/ 开头的是独立页面，其余是首页锚点
const links = [
  { href: '#about', label: '关于' },
  { href: '#projects', label: '项目' },
  { href: '#journey', label: '经历' },
  { href: '#/blog', label: '博客' },
  { href: '#/games', label: '小游戏' },
  { href: '#contact', label: '联系' },
]

export default function Navbar({ section }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeAnchor, setActiveAnchor] = useState('')
  const isHome = section === ''

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 首页上根据滚动位置高亮当前区块
  useEffect(() => {
    if (!isHome) return
    setActiveAnchor('')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveAnchor('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links
      .filter((l) => !l.href.startsWith('#/'))
      .forEach(({ href }) => {
        const el = document.querySelector(href)
        if (el) io.observe(el)
      })
    return () => io.disconnect()
  }, [isHome])

  const isActive = (href) => (href.startsWith('#/') ? href === '#/' + section : isHome && activeAnchor === href)

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open || !isHome ? 'border-b border-line bg-ink/80 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#top" className="font-mono text-sm font-semibold tracking-tight">
          <span className="text-accent">~/</span>mohan
          {section && <span className="text-dim">/{section}</span>}
          <span className="animate-blink text-accent">_</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                  isActive(href) ? 'text-accent' : 'text-dim hover:text-white'
                }`}
              >
                {href.startsWith('#/') && <span className="mr-0.5 font-mono text-xs opacity-60">/</span>}
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="切换菜单"
        >
          <span className={`h-px w-5 bg-white transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
          <span className={`h-px w-5 bg-white transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
        </button>
      </div>

      {open && (
        <ul className="border-t border-line px-6 py-3 md:hidden">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setOpen(false)}
                className={`block py-2 text-sm ${isActive(href) ? 'text-accent' : 'text-dim hover:text-white'}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
