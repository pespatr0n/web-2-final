import { Link } from 'react-router'
import DateTree from '@/components/board/DateTree.jsx'
import PostCard from '@/components/posts/PostCard.jsx'
import { usePosts } from '@/hooks/usePosts.js'
import { buildDateTree, buildTimeline, monthLabel } from '@/utils/timeline.js'
import styles from './BoardPage.module.scss'

export default function BoardPage() {
  const { posts, error } = usePosts()

  function scrollTo(id) {
    document.getElementById(id).scrollIntoView()
  }

  if (error) return <p className={styles.message}>{error}</p>
  if (!posts) return <p className={styles.message}>Завантаження…</p>

  if (posts.length === 0) {
    return (
      <p className={styles.message}>
        На дошці ще порожньо. <Link to="/posts/new">Створіть перший пост</Link>
      </p>
    )
  }

  return (
    <div className={styles.root}>
      <aside className={styles.sidebar}>
        <DateTree tree={buildDateTree(posts)} onSelect={scrollTo} />
      </aside>

      <div className={styles.timeline}>
        <div className={styles.track}>
          {buildTimeline(posts).map((entry) => {
            if (entry.type === 'today') {
              return (
                <div key={entry.key} id="today" className={styles.today}>
                  Сьогодні
                </div>
              )
            }

            if (entry.type === 'month') {
              return (
                <h2 key={entry.key} id={entry.key} className={styles.month}>
                  {monthLabel(entry.month)}
                </h2>
              )
            }

            return (
              <div key={entry.key} className={styles.item}>
                <PostCard post={entry.post} />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
