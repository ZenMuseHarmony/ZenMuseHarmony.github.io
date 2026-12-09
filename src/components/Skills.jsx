import Section from './Section.jsx'
import { skills } from '../data/resume.js'

export default function Skills() {
  return (
    <Section id="skills" index="02" subtitle="skills" title="技术能力">
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map((g) => (
          <div key={g.title} className="card group p-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-ink font-mono text-sm text-accent transition group-hover:border-accent/50">
                {g.icon}
              </span>
              <h3 className="font-semibold">{g.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span key={s} className="tag transition group-hover:text-gray-300">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
