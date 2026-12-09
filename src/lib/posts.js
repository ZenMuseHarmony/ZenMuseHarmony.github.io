import { marked } from 'marked'

// 自动收集 src/content/blog/ 下的所有 .md 文件，文件名即文章 slug
const files = import.meta.glob('../content/blog/*.md', { query: '?raw', import: 'default', eager: true })

// 解析文件头部的 frontmatter（--- 包裹的 key: value）
function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!m) return { data: {}, body: raw }
  const data = {}
  for (const line of m[1].split(/\r?\n/)) {
    const idx = line.indexOf(':')
    if (idx < 0) continue
    const key = line.slice(0, idx).trim()
    let val = line.slice(idx + 1).trim()
    if (val.startsWith('[') && val.endsWith(']')) {
      val = val.slice(1, -1).split(',').map((s) => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean)
    } else if (val === 'true' || val === 'false') {
      val = val === 'true'
    } else {
      val = val.replace(/^['"]|['"]$/g, '')
    }
    data[key] = val
  }
  return { data, body: raw.slice(m[0].length) }
}

// 中文按字数估算阅读时长
function readingMinutes(text) {
  const cjk = (text.match(/[一-鿿]/g) || []).length
  const words = (text.replace(/[一-鿿]/g, ' ').match(/\b\w+\b/g) || []).length
  return Math.max(1, Math.round(cjk / 400 + words / 220))
}

export const posts = Object.entries(files)
  .map(([path, raw]) => {
    const slug = path.split('/').pop().replace(/\.md$/, '')
    const { data, body } = parseFrontmatter(raw)
    return {
      slug,
      title: data.title || slug,
      date: String(data.date || ''),
      summary: data.summary || '',
      tags: Array.isArray(data.tags) ? data.tags : data.tags ? [data.tags] : [],
      draft: data.draft === true,
      minutes: readingMinutes(body),
      body,
    }
  })
  // draft: true 的文章只在本地开发时可见
  .filter((p) => !p.draft || import.meta.env.DEV)
  .sort((a, b) => b.date.localeCompare(a.date))

export const allTags = [...new Set(posts.flatMap((p) => p.tags))]

export const getPost = (slug) => posts.find((p) => p.slug === slug)

export const renderMarkdown = (md) => marked.parse(md)
