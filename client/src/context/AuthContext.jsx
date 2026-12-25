import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { clearSession, loadSession, saveSession } from '../utils/savedSession'

export const AuthContext = createContext()

// A session is { token, expiresAt, rememberMe, user }.
export const AuthContextProvider = ({ children }) => {
  // Read before the first render, so refreshing a page does not redirect to the login page.
  const [session, setSession] = useState(loadSession)

  const login = useCallback((newSession) => setSession(newSession), [])
  const logout = useCallback(() => setSession(null), [])
  const updateSession = useCallback(
    (changes) => setSession((current) => current && { ...current, ...changes }),
    []
  )

  useEffect(() => {
    if (session) saveSession(session)
    else clearSession()
  }, [session])

  // Log out as soon as the token expires.
  const expiresAt = session?.expiresAt
  useEffect(() => {
    if (!expiresAt) return undefined
    const timer = setTimeout(logout, expiresAt - Date.now())
    return () => clearTimeout(timer)
  }, [expiresAt, logout])

  const value = useMemo(
    () => ({
      user: session?.user ?? null,
      token: session?.token ?? null,
      rememberMe: Boolean(session?.rememberMe),
      login,
      logout,
      updateSession,
    }),
    [session, login, logout, updateSession]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
