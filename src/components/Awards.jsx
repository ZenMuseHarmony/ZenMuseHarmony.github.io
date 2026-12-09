import Section from './Section.jsx'
import { awards, publications } from '../data/resume.js'

function Item({ href, children, year }) {
  const inner = (
    <>
      <div className="min-w-0">{children}</div>
      <span className="shrink-0 font-mono text-xs text-accent">
        {year}
        {href && <span className="ml-2 text-dim transition group-hover:text-accent">↗</span>}
      </span>
    </>
  )
  const cls = 'card group flex items-start justify-between gap-4 p-4'
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  )
}

export default function Awards() {
  return (
    <Section id="awards" index="06" subtitle="achievements" title="竞赛与论文">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="mb-4 font-mono text-sm text-dim">// awards</h3>
          <ul className="space-y-3">
            {awards.map((a) => (
              <li key={a.title}>
                <Item href={a.href} year={a.year}>
                  <p className="text-sm font-medium">{a.title}</p>
                  <p className="mt-1 text-xs text-dim">{a.detail}</p>
                </Item>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-mono text-sm text-dim">// publications</h3>
          <ul className="space-y-3">
            {publications.map((p) => (
              <li key={p.venue}>
                <Item href={p.href} year={p.year}>
                  <p className="text-sm font-medium italic">{p.venue}</p>
                  {p.title && <p className="mt-1 text-xs leading-5 text-gray-300">{p.title}</p>}
                  <p className="mt-1 text-xs text-dim">{p.role}</p>
                </Item>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
