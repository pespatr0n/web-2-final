import { Link, useSearchParams } from 'react-router'
import { useAuth } from '@/auth/AuthContext.js'
import PostCard from '@/components/posts/PostCard.jsx'
import Pagination from '@/components/ui/Pagination.jsx'
import { usePosts } from '@/hooks/usePosts.js'
import { deletePost } from '@/services/posts.js'
import { filterPosts, paginate, sortPosts } from '@/utils/postList.js'
import styles from './PostsPage.module.scss'

export default function PostsPage() {
  const { user } = useAuth()
  const { posts, setPosts, error, setError } = usePosts()
  const [searchParams, setSearchParams] = useSearchParams()

  const search = searchParams.get('q') ?? ''
  const type = searchParams.get('type') ?? 'all'
  const sort = searchParams.get('sort') ?? 'newest'
  const pageParam = Number(searchParams.get('page') ?? 1)

  function updateParams(changes) {
    const next = new URLSearchParams(searchParams)
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    setSearchParams(next, { replace: true })
  }

  async function handleDelete(post) {
    if (!window.confirm(`Видалити пост «${post.title}»?`)) return
    try {
      await deletePost(user.uid, post)
      setPosts(posts.filter((item) => item.id !== post.id))
    } catch {
      setError('Не вдалося видалити пост.')
    }
  }

  const found = posts ? sortPosts(filterPosts(posts, search, type), sort) : []
  const { items, page, pageCount } = paginate(found, pageParam)

  return (
    <section className={styles.root}>
      <div className={styles.top}>
        <h1>Усі пости</h1>
        <Link to="/posts/new" className={styles.newButton}>
          + Новий пост
        </Link>
      </div>

      <div className={styles.controls}>
        <input
          type="search"
          className={styles.search}
          placeholder="Пошук за назвою або текстом"
          value={search}
          onChange={(event) => updateParams({ q: event.target.value, page: '' })}
        />

        <select value={type} onChange={(event) => updateParams({ type: event.target.value, page: '' })}>
          <option value="all">Усі</option>
          <option value="plans">Плани</option>
          <option value="memories">Спогади</option>
        </select>

        <select value={sort} onChange={(event) => updateParams({ sort: event.target.value, page: '' })}>
          <option value="newest">Спочатку нові</option>
          <option value="oldest">Спочатку старі</option>
          <option value="title">За назвою</option>
        </select>
      </div>

      {error && <p className={styles.error}>{error}</p>}
      {!posts && !error && <p>Завантаження…</p>}
      {posts?.length === 0 && <p>Ще немає жодного поста. Створіть перший!</p>}

      {posts?.length > 0 && (
        <>
          <p className={styles.count}>Знайдено: {found.length}</p>

          {found.length === 0 && <p>Нічого не знайдено. Спробуйте змінити пошук або фільтр.</p>}

          <div className={styles.grid}>
            {items.map((post) => (
              <PostCard key={post.id} post={post} onDelete={handleDelete} />
            ))}
          </div>

          <Pagination
            page={page}
            pageCount={pageCount}
            onChange={(number) => updateParams({ page: number > 1 ? String(number) : '' })}
          />
        </>
      )}
    </section>
  )
}
