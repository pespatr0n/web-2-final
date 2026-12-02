import { isPlan } from './date.js'

export const PAGE_SIZE = 10

export function filterPosts(posts, search, type) {
  const text = search.trim().toLowerCase()

  return posts.filter((post) => {
    if (type === 'plans' && !isPlan(post.date)) return false
    if (type === 'memories' && isPlan(post.date)) return false
    if (!text) return true
    return post.title.toLowerCase().includes(text) || post.text.toLowerCase().includes(text)
  })
}

export function sortPosts(posts, sort) {
  const sorted = [...posts]

  if (sort === 'oldest') sorted.sort((a, b) => a.date.localeCompare(b.date))
  else if (sort === 'title') sorted.sort((a, b) => a.title.localeCompare(b.title, 'uk', { numeric: true }))
  else sorted.sort((a, b) => b.date.localeCompare(a.date))

  return sorted
}

export function paginate(items, page) {
  const pageCount = Math.max(1, Math.ceil(items.length / PAGE_SIZE))
  const current = Math.min(Math.max(1, page), pageCount)
  const start = (current - 1) * PAGE_SIZE

  return { items: items.slice(start, start + PAGE_SIZE), page: current, pageCount }
}
