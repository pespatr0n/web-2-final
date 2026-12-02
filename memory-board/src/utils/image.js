const FULL_SIZE = 1280
const THUMB_SIZE = 400
const MAX_LENGTH = 900_000

function resize(bitmap, maxSize, quality) {
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/jpeg', quality)
}

export async function compressImage(file) {
  let bitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    throw new Error(`Не вдалося відкрити файл «${file.name}».`)
  }

  const full = resize(bitmap, FULL_SIZE, 0.8)
  if (full.length > MAX_LENGTH) {
    throw new Error(`Файл «${file.name}» завеликий навіть після стискання.`)
  }

  return { id: crypto.randomUUID(), thumb: resize(bitmap, THUMB_SIZE, 0.7), full }
}
