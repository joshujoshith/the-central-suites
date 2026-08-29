import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Hotel } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import getErrorMessage from '../utils/getErrorMessage'
import Button from '../components/ui/Button'

const inputClass =
  'w-full rounded-md border border-brand-200 bg-white px-4 py-2.5 text-sm text-brand-900 outline-none focus:border-brand-500'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Where to send the user after login (default back home).
  const from = location.state?.from?.pathname || '/'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Please enter both email and password.')
      return
    }
    setSubmitting(true)
    try {
      await login({ email, password })
      navigate(from, { replace: true })
    } catch (err) {
      setError(getErrorMessage(err, 'Login failed. Please try again.'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-50 px-4 py-24">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Hotel className="mx-auto h-10 w-10 text-brand-800" />
          <h1 className="mt-3 font-serif text-3xl font-semibold text-brand-900">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-brand-600">
            Sign in to manage your bookings and profile.
          </p>
        </div>

        <div className="rounded-xl border border-brand-100 bg-white p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block text-sm font-medium text-brand-700">
              Email
              <input
                type="email"
                className={inputClass}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>

            <label className="block text-sm font-medium text-brand-700">
              Password
              <input
                type="password"
                className={inputClass}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
              />
            </label>

            {error && (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
            )}

            <Button type="submit" isFullWidth disabled={submitting}>
              {submitting ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-brand-600">
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold text-brand-700 hover:text-brand-900">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
