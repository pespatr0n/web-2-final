import { Link } from 'react-router'
import { MAIN_NAV } from '@/config/navigation.js'
import { cx } from '@/utils/cx.js'
import HeroVideo from './HeroVideo.jsx'
import MainNav from './MainNav.jsx'
import styles from './Header.module.scss'

export default function Header({ size = 'compact' }) {
  const large = size === 'large'

  return (
    <header className={cx(styles.header, large && styles.large)}>
      <HeroVideo />

      <div className={styles.bar}>
        <Link to="/" className={styles.brand}>
          Дошка спогадів
        </Link>
        <MainNav items={MAIN_NAV} />
      </div>

      {large && (
        <p className={styles.tagline}>Плани на майбутнє та спогади про минуле — на одній дошці</p>
      )}
    </header>
  )
}
