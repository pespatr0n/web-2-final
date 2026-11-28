import { useMatches } from 'react-router'

export default function PlaceholderPage() {
  const matches = useMatches()
  const title = matches.findLast((match) => match.handle?.title)?.handle.title ?? 'Сторінка'

  return (
    <section style={{ padding: 24 }}>
      <h1>{title}</h1>
      <p>Сторінка в розробці.</p>
      <div style={{ height: 1500 }} />
    </section>
  )
}
