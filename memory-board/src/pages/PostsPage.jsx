import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '@/auth/AuthContext.js'
import PostCard from '@/components/posts/PostCard.jsx'
import { deletePost, getPosts } from '@/services/posts.js'
import styles from './PostsPage.module.scss'

export default function PostsPage() {
  const { user } = useAuth()
  const [posts, setPosts] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getPosts(user.uid)
      .then(setPosts)
      .catch(() => setError('Не вдалося завантажити пости.'))
  }, [user.uid])

  async function handleDelete(post) {
    if (!window.confirm(`Видалити пост «${post.title}»?`)) return
    try {
      await deletePost(user.uid, post)
      setPosts(posts.filter((item) => item.id !== post.id))
    } catch {
      setError('Не вдалося видалити пост.')
    }
  }

  return (
    <section className={styles.root}>
      <div className={styles.top}>
        <h1>Усі пости</h1>
        <Link to="/posts/new" className={styles.newButton}>
          + Новий пост
        </Link>
      </div>

      {error && <p className={styles.error}>{error}</p>}
      {!posts && !error && <p>Завантаження…</p>}
      {posts?.length === 0 && <p>Ще немає жодного поста. Створіть перший!</p>}

      {posts?.length > 0 && (
        <div className={styles.grid}>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </section>
  )
}
