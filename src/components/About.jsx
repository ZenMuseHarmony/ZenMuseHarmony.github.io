import Section from './Section.jsx'
import { profile, stats } from '../data/resume.js'

export default function About() {
  return (
    <Section id="about" index="01" subtitle="about" title="关于我">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4 text-[15px] leading-8 text-gray-300">
          {profile.summary.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="grid grid-cols-2 content-start gap-3">
          {stats.map((s) => (
            <div key={s.label} className="card p-4">
              <div className="text-gradient font-mono text-xl font-semibold">{s.value}</div>
              <div className="mt-1 text-xs leading-5 text-dim">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
