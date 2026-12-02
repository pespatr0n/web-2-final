import { isPlan } from './date.js'

export function monthLabel(month) {
  return new Date(`${month}-01T00:00`).toLocaleDateString('uk-UA', { month: 'long', year: 'numeric' })
}

export function monthName(month) {
  return new Date(`${month}-01T00:00`).toLocaleDateString('uk-UA', { month: 'long' })
}

export function buildTimeline(posts) {
  const entries = []
  let lastMonth = null
  let todayAdded = false

  for (const post of posts) {
    if (!todayAdded && !isPlan(post.date)) {
      entries.push({ type: 'today', key: 'today' })
      todayAdded = true
    }

    const month = post.date.slice(0, 7)
    if (month !== lastMonth) {
      entries.push({ type: 'month', key: `month-${month}`, month })
      lastMonth = month
    }

    entries.push({ type: 'post', key: post.id, post })
  }

  if (!todayAdded) entries.push({ type: 'today', key: 'today' })

  return entries
}

export function buildDateTree(posts) {
  const years = []

  for (const post of posts) {
    const year = post.date.slice(0, 4)
    const month = post.date.slice(0, 7)

    let yearNode = years.find((node) => node.year === year)
    if (!yearNode) {
      yearNode = { year, months: [] }
      years.push(yearNode)
    }

    let monthNode = yearNode.months.find((node) => node.month === month)
    if (!monthNode) {
      monthNode = { month, count: 0 }
      yearNode.months.push(monthNode)
    }
    monthNode.count++
  }

  return years
}
