import { Link } from 'react-router'
import { usePosts } from '@/hooks/usePosts.js'
import { formatDate } from '@/utils/date.js'
import styles from './GalleryPage.module.scss'

export default function GalleryPage() {
  const { posts, error } = usePosts()

  const photos = posts
    ? posts.flatMap((post) => post.images.map((image) => ({ ...image, post })))
    : []

  return (
    <section className={styles.root}>
      <h1>Галерея</h1>

      {error && <p className={styles.error}>{error}</p>}
      {!posts && !error && <p>Завантаження…</p>}

      {posts && photos.length === 0 && (
        <p>
          Ще немає жодного фото. <Link to="/posts/new">Створіть пост із фото</Link>
        </p>
      )}

      <ul className={styles.grid}>
        {photos.map((photo) => (
          <li key={photo.id}>
            <Link to={`/posts/${photo.post.id}`} className={styles.tile}>
              <img src={photo.thumb} alt={photo.post.title} loading="lazy" />
              <span className={styles.caption}>
                {photo.post.title}
                <small>{formatDate(photo.post.date)}</small>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
