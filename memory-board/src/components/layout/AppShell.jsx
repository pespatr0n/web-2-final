import { useEffect, useRef } from 'react'
import { Outlet, useLocation, useMatches } from 'react-router'
import Breadcrumbs from './Breadcrumbs.jsx'
import Header from './Header.jsx'
import styles from './AppShell.module.scss'

export default function AppShell() {
  const matches = useMatches()
  const { pathname, search } = useLocation()
  const contentRef = useRef(null)

  const isLargeHeader = matches.some((match) => match.handle?.hero === 'large')

  useEffect(() => {
    contentRef.current.scrollTo(0, 0)
  }, [pathname, search])

  return (
    <div className={styles.shell}>
      <Header size={isLargeHeader ? 'large' : 'compact'} />
      <Breadcrumbs />
      <main ref={contentRef} className={styles.content}>
        <Outlet />
      </main>
    </div>
  )
}
