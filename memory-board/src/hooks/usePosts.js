import { useEffect, useState } from 'react'
import { useAuth } from '@/auth/AuthContext.js'
import { getPosts } from '@/services/posts.js'

export function usePosts() {
  const { user } = useAuth()
  const [posts, setPosts] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getPosts(user.uid)
      .then(setPosts)
      .catch(() => setError('Не вдалося завантажити пости.'))
  }, [user.uid])

  return { posts, setPosts, error, setError }
}
