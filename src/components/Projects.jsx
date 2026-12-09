import Section from './Section.jsx'
import { projects } from '../data/resume.js'

export default function Projects() {
  return (
    <Section id="projects" index="03" subtitle="projects" title="精选项目">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className="card group relative flex flex-col overflow-hidden p-6">
            {/* 顶部扫描线 */}
            <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-2 transition-transform duration-500 group-hover:scale-x-100" />

            <div className="flex items-start justify-between gap-4">
              <span className="font-mono text-xs text-dim">{p.period}</span>
              {p.highlight && (
                <span className="shrink-0 rounded-md bg-accent/10 px-2 py-0.5 font-mono text-xs text-accent">
                  {p.highlight}
                </span>
              )}
            </div>

            <h3 className="mt-3 text-lg font-semibold leading-snug transition group-hover:text-accent">{p.title}</h3>
            <p className="mt-1 text-xs text-dim">{p.meta}</p>

            <ul className="mt-4 flex-1 space-y-2 text-sm leading-6 text-gray-300">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-2">
                  <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {p.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>

            {p.links.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-4 border-t border-line pt-4">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs text-dim transition hover:text-accent"
                  >
                    {l.label} ↗
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}
