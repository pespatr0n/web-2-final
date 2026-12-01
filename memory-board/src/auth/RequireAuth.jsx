import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from './AuthContext.js'

export default function RequireAuth() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <p style={{ padding: 24 }}>Завантаження…</p>

  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />

  return <Outlet />
}
