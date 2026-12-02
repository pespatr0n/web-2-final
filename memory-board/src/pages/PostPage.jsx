import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useAuth } from '@/auth/AuthContext.js'
import PostMeta from '@/components/posts/PostMeta.jsx'
import { getFullImages, getPost } from '@/services/posts.js'
import styles from './PostPage.module.scss'

export default function PostPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const [post, setPost] = useState(null)
  const [fullImages, setFullImages] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getPost(user.uid, id)
      .then(setPost)
      .catch(() => setError('Не вдалося завантажити пост.'))
      .finally(() => setLoading(false))

    getFullImages(user.uid, id)
      .then(setFullImages)
      .catch(() => {})
  }, [id, user.uid])

  if (loading) return <p className={styles.message}>Завантаження…</p>

  if (!post) {
    return (
      <p className={styles.message}>
        {error || 'Пост не знайдено.'} <Link to="/posts">До всіх постів</Link>
      </p>
    )
  }

  return (
    <article className={styles.root}>
      <PostMeta date={post.date} />

      <h1>{post.title}</h1>
      {post.text && <p className={styles.text}>{post.text}</p>}

      <div className={styles.images}>
        {post.images.map((image) => (
          <img key={image.id} src={fullImages[image.id] ?? image.thumb} alt="" />
        ))}
      </div>

      <div className={styles.actions}>
        <Link to={`/posts/${post.id}/edit`}>Редагувати</Link>
        <Link to="/posts">До всіх постів</Link>
      </div>
    </article>
  )
}
