// 子页面（博客 / 小游戏）通用标题区
export default function PageHeader({ path, title, desc, children }) {
  return (
    <header className="mb-12">
      <p className="font-mono text-sm text-accent">
        <span className="text-dim">~/mohan/</span>
        {path}
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
      {desc && <p className="mt-4 max-w-2xl leading-7 text-dim">{desc}</p>}
      {children}
    </header>
  )
}
