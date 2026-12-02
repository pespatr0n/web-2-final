import { useState } from 'react'
import { monthName } from '@/utils/timeline.js'
import styles from './DateTree.module.scss'

export default function DateTree({ tree, onSelect }) {
  const [openYears, setOpenYears] = useState([tree[0]?.year])

  function toggleYear(year) {
    if (openYears.includes(year)) {
      setOpenYears(openYears.filter((item) => item !== year))
    } else {
      setOpenYears([...openYears, year])
    }
  }

  return (
    <nav className={styles.root}>
      <button type="button" className={styles.today} onClick={() => onSelect('today')}>
        Сьогодні
      </button>

      <ul className={styles.years}>
        {tree.map(({ year, months }) => (
          <li key={year}>
            <button type="button" className={styles.year} onClick={() => toggleYear(year)}>
              {openYears.includes(year) ? '▾' : '▸'} {year}
            </button>

            {openYears.includes(year) && (
              <ul className={styles.months}>
                {months.map(({ month, count }) => (
                  <li key={month}>
                    <button
                      type="button"
                      className={styles.month}
                      onClick={() => onSelect(`month-${month}`)}
                    >
                      <span>{monthName(month)}</span>
                      <span className={styles.count}>{count}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
