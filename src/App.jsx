import { useEffect } from 'react'
import { useRoute } from './lib/router.js'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import BlogList from './pages/BlogList.jsx'
import BlogPost from './pages/BlogPost.jsx'
import GamesList from './pages/GamesList.jsx'
import GamePlay from './pages/GamePlay.jsx'

function Page({ segments }) {
  const [section, slug] = segments
  if (section === 'blog') return slug ? <BlogPost slug={slug} /> : <BlogList />
  if (section === 'games') return slug ? <GamePlay slug={slug} /> : <GamesList />
  return <Home />
}

export default function App() {
  const { segments, anchor } = useRoute()
  const path = segments.join('/')

  // 子页面切换时回到顶部
  useEffect(() => {
    if (path) window.scrollTo({ top: 0 })
  }, [path])

  // 从子页面跳回首页锚点（如 #projects）时滚动到对应区块
  useEffect(() => {
    if (path || !anchor) return
    requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView())
  }, [path, anchor])

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="bg-grid pointer-events-none fixed inset-0 -z-10" />
      <Navbar section={segments[0] || ''} />
      <main>
        <Page segments={segments} />
      </main>
      <Footer />
    </div>
  )
}
