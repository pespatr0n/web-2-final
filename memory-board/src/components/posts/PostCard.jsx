import { Link } from 'react-router'
import PostMeta from './PostMeta.jsx'
import styles from './PostCard.module.scss'

export default function PostCard({ post, onDelete }) {
  const cover = post.images[0]

  return (
    <article className={styles.card}>
      {cover && (
        <Link to={`/posts/${post.id}`}>
          <img className={styles.cover} src={cover.thumb} alt="" />
        </Link>
      )}

      <div className={styles.body}>
        <PostMeta date={post.date} />

        <h2 className={styles.title}>
          <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </h2>
        {post.text && <p className={styles.text}>{post.text}</p>}
        {post.images.length > 1 && <p className={styles.more}>Ще фото: {post.images.length - 1}</p>}

        <div className={styles.actions}>
          <Link to={`/posts/${post.id}/edit`}>Редагувати</Link>
          {onDelete && (
            <button type="button" className={styles.delete} onClick={() => onDelete(post)}>
              Видалити
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
