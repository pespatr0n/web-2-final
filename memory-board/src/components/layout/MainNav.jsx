import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router'
import { cx } from '@/utils/cx.js'
import styles from './MainNav.module.scss'

export default function MainNav({ items }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openSubmenu, setOpenSubmenu] = useState(null)
  const navRef = useRef(null)

  function closeAll() {
    setMobileOpen(false)
    setOpenSubmenu(null)
  }

  useEffect(() => {
    function handleClick(event) {
      if (!navRef.current.contains(event.target)) {
        setMobileOpen(false)
        setOpenSubmenu(null)
      }
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  function toggleSubmenu(id) {
    setOpenSubmenu(openSubmenu === id ? null : id)
  }

  const linkClass = ({ isActive }) => cx(styles.link, isActive && styles.active)
  const sublinkClass = ({ isActive }) => cx(styles.sublink, isActive && styles.subActive)

  return (
    <nav ref={navRef} className={styles.nav}>
      <button
        type="button"
        className={styles.burger}
        aria-label="Меню"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? '✕' : '☰'}
      </button>

      <ul className={cx(styles.list, mobileOpen && styles.listOpen)}>
        {items.map((item) => (
          <li key={item.id} className={styles.item}>
            {item.children ? (
              <>
                <button type="button" className={styles.link} onClick={() => toggleSubmenu(item.id)}>
                  {item.label} ▾
                </button>
                <ul className={cx(styles.submenu, openSubmenu === item.id && styles.submenuOpen)}>
                  {item.children.map((child) => (
                    <li key={child.id}>
                      <NavLink to={child.to} end className={sublinkClass} onClick={closeAll}>
                        {child.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <NavLink to={item.to} end className={linkClass} onClick={closeAll}>
                {item.label}
              </NavLink>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
