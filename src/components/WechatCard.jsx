import { wechat } from '../data/resume.js'

// 公众号「水银堂」推广卡片
// variant: 'full'（带二维码，横向）| 'compact'（侧栏 / 文末）
export default function WechatCard({ variant = 'full' }) {
  const qr = wechat.qr ? (
    <img src={wechat.qr} alt={`公众号 ${wechat.name} 二维码`} className="h-full w-full rounded-md object-cover" />
  ) : (
    <div className="flex h-full w-full flex-col items-center justify-center gap-1 rounded-md border border-dashed border-line font-mono text-[10px] text-dim">
      <span className="text-lg">▦</span>
      QR CODE
    </div>
  )

  if (variant === 'compact') {
    return (
      <div className="card flex items-center gap-4 p-4">
        <div className="h-20 w-20 shrink-0 bg-white/[0.02] p-1">{qr}</div>
        <div className="min-w-0">
          <p className="font-mono text-[11px] text-accent">WeChat Official Account</p>
          <p className="mt-0.5 font-semibold">
            微信公众号 · <span className="text-gradient">{wechat.name}</span>
          </p>
          <p className="mt-1 text-xs leading-5 text-dim">微信搜索「{wechat.name}」关注</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card relative overflow-hidden p-6 md:p-8">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-2/15 blur-3xl" />
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        <div className="h-32 w-32 shrink-0 rounded-lg border border-line bg-white/[0.02] p-1.5">{qr}</div>
        <div className="text-center sm:text-left">
          <p className="font-mono text-xs text-accent">// WeChat Official Account</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight">
            <span className="text-gradient">{wechat.name}</span>
          </h3>
          <p className="mt-3 max-w-md text-sm leading-6 text-gray-300">{wechat.desc}</p>
          <p className="mt-3 font-mono text-xs text-dim">微信搜索「{wechat.name}」或扫码关注</p>
        </div>
      </div>
    </div>
  )
}
