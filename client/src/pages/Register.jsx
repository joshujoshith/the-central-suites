import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Hotel } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import getErrorMessage from '../utils/getErrorMessage'
import Button from '../components/ui/Button'

const inputClass =
  'w-full rounded-md border border-brand-200 bg-white px-4 py-2.5 text-sm text-brand-900 outline-none focus:border-brand-500'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.name || !form.email || !form.password) {
      setError('Please fill in all required fields.')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    setSubmitting(true)
    try {
      await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        confirmPassword: form.confirmPassword,
      })
      navigate('/', { replace: true })
    } catch (err) {
      setError(getErrorMessage(err, 'Registration failed. Please try again.'))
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
            Create an account
          </h1>
          <p className="mt-2 text-sm text-brand-600">
            Join The Central Suites to book rooms and plan events.
          </p>
        </div>

        <div className="rounded-xl border border-brand-100 bg-white p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block text-sm font-medium text-brand-700">
              Full name
              <input
                type="text"
                name="name"
                className={inputClass}
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
              />
            </label>

            <label className="block text-sm font-medium text-brand-700">
              Email
              <input
                type="email"
                name="email"
                className={inputClass}
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
            </label>

            <label className="block text-sm font-medium text-brand-700">
              Phone (optional)
              <input
                type="text"
                name="phone"
                className={inputClass}
                value={form.phone}
                onChange={handleChange}
                placeholder="+91..."
              />
            </label>

            <label className="block text-sm font-medium text-brand-700">
              Password
              <input
                type="password"
                name="password"
                className={inputClass}
                value={form.password}
                onChange={handleChange}
                placeholder="At least 6 characters"
              />
            </label>

            <label className="block text-sm font-medium text-brand-700">
              Confirm password
              <input
                type="password"
                name="confirmPassword"
                className={inputClass}
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
              />
            </label>

            {error && (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
            )}

            <Button type="submit" isFullWidth disabled={submitting}>
              {submitting ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-brand-600">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-brand-700 hover:text-brand-900">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
