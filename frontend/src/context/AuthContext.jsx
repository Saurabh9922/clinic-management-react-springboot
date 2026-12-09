import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { authService } from '../services/clinicService'
import { setUnauthorizedHandler } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loggedOut, setLoggedOut] = useState(false)

  // Restore the session (cookie) after a page reload
  useEffect(() => {
    authService.me().then(setUser).catch(() => setUser(null)).finally(() => setLoading(false))
    setUnauthorizedHandler(() => setUser(null))
  }, [])

  const login = useCallback(async (username, password) => {
    const u = await authService.login(username, password)
    setUser(u)
    setLoggedOut(false)
    return u
  }, [])

  const logout = useCallback(async () => {
    try { await authService.logout() } finally { setLoggedOut(true); setUser(null) }
  }, [])

  const value = useMemo(() => ({ user, loading, loggedOut, login, logout }), [user, loading, loggedOut, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)
