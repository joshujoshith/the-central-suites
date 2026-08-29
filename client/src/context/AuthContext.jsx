// AuthContext - provides authentication state and actions to the app.
// On mount it checks /auth/me (using the HTTP-only cookie) to restore
// the logged-in user, so refreshing the page keeps the session.
import { createContext, useContext, useEffect, useState } from 'react'
import {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
} from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Restore the session from the cookie on first load.
  useEffect(() => {
    const loadUser = async () => {
      try {
        const res = await getCurrentUser()
        setUser(res.data.data)
      } catch {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    loadUser()
  }, [])

  const register = async (userData) => {
    const res = await registerUser(userData)
    setUser(res.data.data)
    return res.data
  }

  const login = async (credentials) => {
    const res = await loginUser(credentials)
    setUser(res.data.data)
    return res.data
  }

  const logout = async () => {
    try {
      await logoutUser()
    } finally {
      setUser(null)
    }
  }

  const updateUser = (updated) => {
    setUser((prev) => (prev ? { ...prev, ...updated } : prev))
  }

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

// Hook used by components to access auth state and actions.
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
