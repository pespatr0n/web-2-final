import { cx } from '@/utils/cx.js'
import styles from './Pagination.module.scss'

export default function Pagination({ page, pageCount, onChange }) {
  if (pageCount <= 1) return null

  const pages = Array.from({ length: pageCount }, (_, index) => index + 1)

  return (
    <nav className={styles.root} aria-label="Сторінки">
      <button
        type="button"
        className={styles.button}
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        ‹
      </button>

      {pages.map((number) => (
        <button
          key={number}
          type="button"
          className={cx(styles.button, number === page && styles.active)}
          onClick={() => onChange(number)}
        >
          {number}
        </button>
      ))}

      <button
        type="button"
        className={styles.button}
        disabled={page === pageCount}
        onClick={() => onChange(page + 1)}
      >
        ›
      </button>
    </nav>
  )
}
