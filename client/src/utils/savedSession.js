const KEY = 'session'

// "Remember me" uses localStorage. Otherwise the session ends with the browser tab.
export const saveSession = (session) => {
  clearSession()
  const storage = session.rememberMe ? localStorage : sessionStorage
  storage.setItem(KEY, JSON.stringify(session))
}

export const clearSession = () => {
  localStorage.removeItem(KEY)
  sessionStorage.removeItem(KEY)
}

export const loadSession = () => {
  try {
    const session = JSON.parse(sessionStorage.getItem(KEY) || localStorage.getItem(KEY))
    return session?.expiresAt > Date.now() ? session : null
  } catch {
    return null
  }
}
