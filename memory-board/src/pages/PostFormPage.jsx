import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useAuth } from '@/auth/AuthContext.js'
import ImagePicker from '@/components/posts/ImagePicker.jsx'
import { getPost, savePost } from '@/services/posts.js'
import { todayString } from '@/utils/date.js'
import styles from './PostFormPage.module.scss'

export default function PostFormPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(Boolean(id))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!id) return
    getPost(user.uid, id)
      .then((data) => {
        setPost(data)
        setImages(data?.images ?? [])
      })
      .catch(() => setError('Не вдалося завантажити пост.'))
      .finally(() => setLoading(false))
  }, [id, user.uid])

  async function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.target)
    const fields = {
      title: form.get('title').trim(),
      date: form.get('date'),
      text: form.get('text').trim(),
    }
    setSaving(true)
    setError('')
    try {
      await savePost(user.uid, id, fields, images, post?.images)
      navigate('/posts')
    } catch {
      setError('Не вдалося зберегти пост. Спробуйте ще раз.')
      setSaving(false)
    }
  }

  if (loading) return <p className={styles.message}>Завантаження…</p>

  if (id && !post) {
    return (
      <p className={styles.message}>
        {error || 'Пост не знайдено.'} <Link to="/posts">До всіх постів</Link>
      </p>
    )
  }

  return (
    <section className={styles.root}>
      <h1>{id ? 'Редагування поста' : 'Новий пост'}</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.field}>
          Заголовок
          <input name="title" required maxLength={100} defaultValue={post?.title} />
        </label>

        <label className={styles.field}>
          Дата
          <input name="date" type="date" required defaultValue={post?.date ?? todayString()} />
        </label>

        <label className={styles.field}>
          Текст
          <textarea name="text" rows={6} maxLength={5000} defaultValue={post?.text} />
        </label>

        <div className={styles.field}>
          Зображення
          <ImagePicker images={images} onChange={setImages} />
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.actions}>
          <button type="submit" className={styles.primary} disabled={saving}>
            {saving ? 'Збереження…' : 'Зберегти'}
          </button>
          <Link to="/posts">Скасувати</Link>
        </div>
      </form>
    </section>
  )
}
