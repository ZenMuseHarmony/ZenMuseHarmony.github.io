import { useEffect, useState } from 'react'

// 极简 hash 路由，GitHub Pages 无需任何服务端配置：
//   #/blog            博客列表
//   #/blog/<slug>     博客文章
//   #/games           小游戏列表
//   #/games/<slug>    游戏页
//   #about 等         首页的锚点
export function useRoute() {
  const read = () => decodeURIComponent(window.location.hash.slice(1))
  const [hash, setHash] = useState(read)

  useEffect(() => {
    const onChange = () => setHash(read())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  if (hash.startsWith('/')) {
    return { segments: hash.split('/').filter(Boolean), anchor: '' }
  }
  return { segments: [], anchor: hash }
}
