import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Loading from '../components/Loading'

/** Blocks unauthenticated users and users with the wrong role. */
export default function ProtectedRoute({ role, children }) {
  const { user, loading, loggedOut } = useAuth()
  if (loading) return <Loading />
  if (!user) return <Navigate to="/login" replace state={loggedOut ? { loggedOut: true } : undefined} />
  if (role && user.role !== role) {
    return user.role === 'ADMIN'
      ? <Navigate to="/admin/dashboard" replace />
      : <Navigate to="/dashboard" replace state={{ accessDenied: true }} />
  }
  return children
}
