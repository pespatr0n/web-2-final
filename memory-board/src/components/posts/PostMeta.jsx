import { cx } from '@/utils/cx.js'
import { formatDate, isPlan } from '@/utils/date.js'
import styles from './PostMeta.module.scss'

export default function PostMeta({ date }) {
  const plan = isPlan(date)

  return (
    <div className={styles.meta}>
      <span className={cx(styles.badge, plan ? styles.plan : styles.memory)}>
        {plan ? 'План' : 'Спогад'}
      </span>
      <time dateTime={date}>{formatDate(date)}</time>
    </div>
  )
}
