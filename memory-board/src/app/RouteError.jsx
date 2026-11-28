import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import styles from './RouteError.module.scss'

export default function RouteError() {
  const error = useRouteError()

  let title = 'Щось пішло не так'
  let text = 'Сталася неочікувана помилка.'

  if (isRouteErrorResponse(error) && error.status === 404) {
    title = 'Сторінку не знайдено'
    text = 'Можливо, її видалили або адреса введена з помилкою.'
  } else {
    console.error(error)
  }

  return (
    <section className={styles.root}>
      <h1>{title}</h1>
      <p>{text}</p>
      <Link to="/" className={styles.link}>
        На головну
      </Link>
    </section>
  )
}
