import useReveal from '../hooks/useReveal.js'

export default function Section({ id, index, title, subtitle, children }) {
  const ref = useReveal()
  return (
    <section id={id} className="scroll-mt-20 px-6 py-20 md:py-28">
      <div ref={ref} className="reveal mx-auto max-w-5xl">
        <header className="mb-12">
          <p className="font-mono text-sm text-accent">
            <span className="text-dim">{index}.</span> {subtitle}
          </p>
          <h2 className="mt-2 flex items-center gap-4 text-2xl font-semibold tracking-tight md:text-3xl">
            {title}
            <span className="h-px flex-1 bg-gradient-to-r from-line to-transparent" />
          </h2>
        </header>
        {children}
      </div>
    </section>
  )
}
