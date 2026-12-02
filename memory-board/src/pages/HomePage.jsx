import { Link } from 'react-router'
import { useAuth } from '@/auth/AuthContext.js'
import PostMeta from '@/components/posts/PostMeta.jsx'
import styles from './HomePage.module.scss'

const EXAMPLES = [
  {
    date: '2027-03-14',
    title: 'День народження',
    text: 'Вечір в ресторані з друзями.',
  },
  {
    date: '2026-11-21',
    title: 'Вододільний хребет',
    text: 'Три дні від Біласовиці до Сянок. Туман розійшовся якраз на заході сонця.',
    image: '/media/hero-poster.jpg',
  },
  {
    date: '2025-05-20',
    title: 'Поїздка в Париж',
    text: 'мммм... круасанчікі',
    image: '/media/paris.webp',
  },
]

export default function HomePage() {
  const { user } = useAuth()

  return (
    <div className={styles.root}>
      <section className={styles.intro}>
        <h1>Навіщо ця дошка?</h1>
        <p>
          Фото з поїздок губляться серед тисяч скріншотів у телефоні, а плани лежать у нотатках, які
          ніхто не відкриває. Тут і те, і інше прив’язане до дати.
        </p>
        <p>
          Пишете пост, додаєте кілька фото, ставите дату. Якщо дата ще попереду, це план. Коли вона
          мине, пост сам стане спогадом.
        </p>

        <div className={styles.actions}>
          {user ? (
            <>
              <Link to="/board" className={styles.primary}>
                Відкрити мою дошку
              </Link>
              <Link to="/posts/new">Додати пост</Link>
            </>
          ) : (
            <>
              <Link to="/register" className={styles.primary}>
                Створити дошку
              </Link>
              <Link to="/login">У мене вже є акаунт</Link>
            </>
          )}
        </div>
      </section>

      <section className={styles.example}>
        <h2>Ось як це виглядає</h2>

        <ol className={styles.list}>
          {EXAMPLES.map((post) => (
            <li key={post.title} className={styles.post}>
              {post.image && <img src={post.image} alt="" />}
              <div className={styles.body}>
                <PostMeta date={post.date} />
                <h3>{post.title}</h3>
                <p>{post.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
