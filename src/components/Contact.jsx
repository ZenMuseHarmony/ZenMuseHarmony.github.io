import { useState } from 'react'
import Section from './Section.jsx'
import WechatCard from './WechatCard.jsx'
import { profile } from '../data/resume.js'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const socials = [
    { label: 'GitHub', href: profile.github },
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'Scholar', href: profile.scholar },
  ].filter((s) => s.href)

  return (
    <Section id="contact" index="07" subtitle="contact" title="联系与关注">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="card relative flex flex-col justify-center overflow-hidden p-6 md:p-8">
          <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
          <p className="font-mono text-xs text-accent">// say hi</p>
          <p className="mt-3 leading-7 text-gray-300">欢迎交流 AI 应用、机器学习与数据科学相关的话题。</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-lg bg-accent px-4 py-2.5 font-mono text-sm font-semibold text-ink transition hover:bg-cyan-300"
            >
              {profile.email}
            </a>
            <button
              onClick={copy}
              className="rounded-lg border border-line px-4 py-2.5 font-mono text-sm transition hover:border-accent hover:text-accent"
            >
              {copied ? '已复制 ✓' : '复制'}
            </button>
          </div>
          {socials.length > 0 && (
            <div className="mt-6 flex gap-5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-sm text-dim transition hover:text-accent"
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>
        <WechatCard />
      </div>
    </Section>
  )
}
