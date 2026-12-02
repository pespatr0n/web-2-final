import { useState } from 'react'
import { compressImage } from '@/utils/image.js'
import styles from './ImagePicker.module.scss'

export default function ImagePicker({ images, onChange, max = 5 }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleFiles(event) {
    const files = [...event.target.files].slice(0, max - images.length)
    event.target.value = ''
    setError('')
    setBusy(true)
    try {
      const added = []
      for (const file of files) {
        added.push(await compressImage(file))
      }
      onChange([...images, ...added])
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  function remove(id) {
    onChange(images.filter((image) => image.id !== id))
  }

  return (
    <div className={styles.root}>
      <ul className={styles.list}>
        {images.map((image) => (
          <li key={image.id} className={styles.item}>
            <img src={image.thumb} alt="" />
            <button
              type="button"
              className={styles.remove}
              aria-label="Прибрати зображення"
              onClick={() => remove(image.id)}
            >
              ✕
            </button>
          </li>
        ))}

        {images.length < max && (
          <li>
            <label className={styles.add}>
              {busy ? 'Обробка…' : '+ Фото'}
              <input type="file" accept="image/*" multiple hidden disabled={busy} onChange={handleFiles} />
            </label>
          </li>
        )}
      </ul>

      <p className={styles.hint}>
        До {max} зображень. Великі фото автоматично зменшуються.
      </p>
      {error && <p className={styles.error}>{error}</p>}
    </div>
  )
}
