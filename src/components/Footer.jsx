import { profile, wechat } from '../data/resume.js'

export default function Footer() {
  return (
    <footer className="px-6 pb-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 border-t border-line pt-6 font-mono text-xs text-dim sm:flex-row">
        <span>
          © {new Date().getFullYear()} {profile.nameEn}
        </span>
        <span>
          公众号 <span className="text-accent">{wechat.name}</span> · Built with React + Tailwind
        </span>
      </div>
    </footer>
  )
}
