import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Guards a route so it is only accessible to logged-in users.
// While the session is being checked a loading state is shown.
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-300 border-t-brand-700" />
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}
