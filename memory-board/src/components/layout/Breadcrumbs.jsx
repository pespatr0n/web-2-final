import { Link, useMatches } from 'react-router'
import styles from './Breadcrumbs.module.scss'

export default function Breadcrumbs() {
  const matches = useMatches()
  const crumbs = matches.filter((match) => match.handle?.title)

  if (crumbs.length === 0) return null

  return (
    <nav className={styles.root} aria-label="Хлібні крихти">
      <ol className={styles.list}>
        <li>
          <Link to="/">Головна</Link>
        </li>
        {crumbs.map((match, index) => (
          <li key={match.id}>
            {index === crumbs.length - 1 ? (
              <span>{match.handle.title}</span>
            ) : (
              <Link to={match.pathname}>{match.handle.title}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
