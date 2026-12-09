import Section from './Section.jsx'
import { journey } from '../data/resume.js'

export default function Journey() {
  return (
    <Section id="journey" index="05" subtitle="journey" title="经历">
      <ol className="relative ml-2 border-l border-line">
        {journey.map((e) => (
          <li key={e.title + e.period} className="relative pb-10 pl-8 last:pb-0">
            <span
              className={`absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full ring-4 ring-ink ${
                e.current ? 'bg-accent shadow-[0_0_12px_var(--color-accent)]' : 'bg-line'
              }`}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold">
                {e.title} <span className="text-sm font-normal text-dim">{e.subtitle}</span>
              </h3>
              <span className={`font-mono text-xs ${e.current ? 'text-accent' : 'text-dim'}`}>{e.period}</span>
            </div>
            <p className="mt-1 text-sm text-gray-300">{e.detail}</p>
            {e.note && <p className="mt-2 text-xs text-dim">{e.note}</p>}
          </li>
        ))}
      </ol>
    </Section>
  )
}
