import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import styles from './RouteError.module.scss'

function describe(error) {
  if (isRouteErrorResponse(error)) {
    return error.status === 404
      ? { title: 'Сторінку не знайдено', text: 'Можливо, її видалили або адреса введена з помилкою.' }
      : { title: `Помилка ${error.status}`, text: error.statusText || 'Не вдалося завантажити сторінку.' }
  }
  return {
    title: 'Щось пішло не так',
    text: error instanceof Error ? error.message : 'Сталася неочікувана помилка.',
  }
}

/** Fallback for any error thrown while loading or rendering a route. */
export default function RouteError() {
  const error = useRouteError()
  const { title, text } = describe(error)

  if (import.meta.env.DEV) console.error(error)

  return (
    <main className={styles.root} role="alert">
      <h1>{title}</h1>
      <p>{text}</p>
      <Link to="/" className={styles.link}>
        На головну
      </Link>
    </main>
  )
}
