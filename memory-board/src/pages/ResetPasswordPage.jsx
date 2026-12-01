import { useState } from 'react'
import { Link } from 'react-router'
import { authErrorMessage, resetPassword } from '@/services/auth.js'
import styles from './AuthPage.module.scss'

export default function ResetPasswordPage() {
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.target)
    setError('')
    setBusy(true)
    try {
      await resetPassword(form.get('email'))
      setSent(true)
    } catch (err) {
      setError(authErrorMessage(err))
    }
    setBusy(false)
  }

  return (
    <section className={styles.root}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <h1>Відновлення пароля</h1>

        {sent ? (
          <p className={styles.success}>
            Якщо акаунт з цією поштою існує, ми надіслали лист із посиланням для зміни пароля.
            Перевірте також папку «Спам».
          </p>
        ) : (
          <>
            <p>Введіть пошту, і ми надішлемо посилання для зміни пароля.</p>

            <label className={styles.field}>
              Пошта
              <input name="email" type="email" required />
            </label>

            {error && <p className={styles.error}>{error}</p>}

            <button type="submit" className={styles.primary} disabled={busy}>
              Надіслати лист
            </button>
          </>
        )}

        <p>
          <Link to="/login">Повернутися до входу</Link>
        </p>
      </form>
    </section>
  )
}
