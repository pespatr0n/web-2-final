import { collection, doc, getDoc, getDocs, orderBy, query, writeBatch } from 'firebase/firestore'
import { db } from './firebase.js'

function postsCollection(userId) {
  return collection(db, 'users', userId, 'posts')
}

export async function getPosts(userId) {
  const snapshot = await getDocs(query(postsCollection(userId), orderBy('date', 'desc')))
  return snapshot.docs.map((post) => ({ id: post.id, ...post.data() }))
}

export async function getPost(userId, postId) {
  const snapshot = await getDoc(doc(postsCollection(userId), postId))
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null
}

export async function getFullImages(userId, postId) {
  const snapshot = await getDocs(collection(postsCollection(userId), postId, 'images'))
  const images = {}
  for (const image of snapshot.docs) {
    images[image.id] = image.data().data
  }
  return images
}

export async function savePost(userId, postId, fields, images, oldImages = []) {
  const batch = writeBatch(db)
  const postRef = postId ? doc(postsCollection(userId), postId) : doc(postsCollection(userId))

  for (const image of images) {
    if (image.full) batch.set(doc(postRef, 'images', image.id), { data: image.full })
  }

  for (const oldImage of oldImages) {
    const kept = images.some((image) => image.id === oldImage.id)
    if (!kept) batch.delete(doc(postRef, 'images', oldImage.id))
  }

  batch.set(postRef, {
    ...fields,
    images: images.map((image) => ({ id: image.id, thumb: image.thumb })),
  })

  await batch.commit()
}

export async function deletePost(userId, post) {
  const batch = writeBatch(db)
  const postRef = doc(postsCollection(userId), post.id)

  for (const image of post.images) {
    batch.delete(doc(postRef, 'images', image.id))
  }
  batch.delete(postRef)

  await batch.commit()
}
