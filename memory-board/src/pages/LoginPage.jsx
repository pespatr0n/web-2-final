import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { useAuth } from '@/auth/AuthContext.js'
import { authErrorMessage, login, loginWithGoogle } from '@/services/auth.js'
import styles from './AuthPage.module.scss'

export default function LoginPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const nextPage = location.state?.from ?? '/board'

  if (user && !busy) return <Navigate to={nextPage} replace />

  async function run(action) {
    setError('')
    setBusy(true)
    try {
      await action()
      navigate(nextPage, { replace: true })
    } catch (err) {
      setError(authErrorMessage(err))
      setBusy(false)
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.target)
    run(() => login(form.get('email'), form.get('password')))
  }

  return (
    <section className={styles.root}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <h1>Вхід</h1>

        <label className={styles.field}>
          Пошта
          <input name="email" type="email" required />
        </label>

        <label className={styles.field}>
          Пароль
          <input name="password" type="password" required />
        </label>

        <Link to="/reset-password" className={styles.forgot}>
          Забули пароль?
        </Link>

        {error && <p className={styles.error}>{error}</p>}

        <button type="submit" className={styles.primary} disabled={busy}>
          Увійти
        </button>
        <button
          type="button"
          className={styles.secondary}
          disabled={busy}
          onClick={() => run(loginWithGoogle)}
        >
          Увійти через Google
        </button>

        <p>
          Немає акаунта? <Link to="/register">Зареєструватися</Link>
        </p>
      </form>
    </section>
  )
}
