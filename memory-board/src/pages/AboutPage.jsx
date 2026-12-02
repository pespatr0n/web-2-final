import styles from './AboutPage.module.scss'

const TECHNOLOGIES = [
  { name: 'React', use: 'інтерфейс' },
  { name: 'Vite', use: 'збірка і дев-сервер' },
  { name: 'React Router', use: 'сторінки і хлібні крихти' },
  { name: 'Firebase Auth', use: 'вхід через email або Google' },
  { name: 'Firestore', use: 'пости і фото' },
  { name: 'SCSS-модулі', use: 'стилі' },
  { name: 'Leaflet', use: 'карта на сторінці контактів' },
  { name: 'ESLint', use: 'перевірка коду' },
]

export default function AboutPage() {
  return (
    <div className={styles.root}>
      <h1>Про проєкт</h1>

      <section>
        <h2>Що це</h2>
        <p>
          Дошка, де кожен пост має дату. Пост з майбутньою датою позначається як план, з минулою як
          спогад.
        </p>
        <p>
          На «Хронології» пости йдуть по датах, а дерево ліворуч перекидає до потрібного місяця. У
          «Всіх постах» є пошук, фільтр і сортування. «Галерея» збирає фото з усіх постів.
        </p>
      </section>

      <section>
        <h2>Технології</h2>
        <ul className={styles.tech}>
          {TECHNOLOGIES.map((tech) => (
            <li key={tech.name}>
              <b>{tech.name}</b> — {tech.use}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Автор</h2>
        <p>Андрій Заяць, НаУКМА, 2026. Фінальний проєкт з веб-програмування.</p>
      </section>
    </div>
  )
}
