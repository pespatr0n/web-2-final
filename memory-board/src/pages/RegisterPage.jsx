import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { useAuth } from '@/auth/AuthContext.js'
import { authErrorMessage, register } from '@/services/auth.js'
import styles from './AuthPage.module.scss'

export default function RegisterPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (user && !busy) return <Navigate to="/board" replace />

  async function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.target)
    setError('')
    setBusy(true)
    try {
      await register(form.get('name'), form.get('email'), form.get('password'))
      navigate('/board', { replace: true })
    } catch (err) {
      setError(authErrorMessage(err))
      setBusy(false)
    }
  }

  return (
    <section className={styles.root}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <h1>Реєстрація</h1>

        <label className={styles.field}>
          Ім’я
          <input name="name" required />
        </label>

        <label className={styles.field}>
          Пошта
          <input name="email" type="email" required />
        </label>

        <label className={styles.field}>
          Пароль
          <input name="password" type="password" minLength={6} required />
        </label>

        {error && <p className={styles.error}>{error}</p>}

        <button type="submit" className={styles.primary} disabled={busy}>
          Зареєструватися
        </button>

        <p>
          Вже є акаунт? <Link to="/login">Увійти</Link>
        </p>
      </form>
    </section>
  )
}
