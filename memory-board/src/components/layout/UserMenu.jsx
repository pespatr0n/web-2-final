import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '@/auth/AuthContext.js'
import { useOutsideClick } from '@/hooks/useOutsideClick.js'
import { logout } from '@/services/auth.js'
import styles from './UserMenu.module.scss'

export default function UserMenu() {
  const { user, loading } = useAuth()
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  useOutsideClick(rootRef, () => setOpen(false))

  if (loading) return null

  if (!user) {
    return (
      <Link to="/login" className={styles.login}>
        Увійти
      </Link>
    )
  }

  const name = user.displayName ?? user.email

  return (
    <div ref={rootRef} className={styles.root}>
      <button
        type="button"
        className={styles.avatar}
        aria-label="Профіль"
        onClick={() => setOpen(!open)}
      >
        {user.photoURL ? (
          <img src={user.photoURL} alt="" referrerPolicy="no-referrer" />
        ) : (
          name[0].toUpperCase()
        )}
      </button>

      {open && (
        <div className={styles.dropdown}>
          <p className={styles.name}>{name}</p>
          <p className={styles.email}>{user.email}</p>
          <button type="button" className={styles.logout} onClick={logout}>
            Вийти
          </button>
        </div>
      )}
    </div>
  )
}
