import { useEffect } from 'react'
import useApi from './useApi'
import useAuthContext from './useAuthContext'

// The saved user can be out of date, for example after becoming an admin.
const useRefreshUser = () => {
  const api = useApi()
  const { token, updateSession } = useAuthContext()

  useEffect(() => {
    if (!token) return
    api
      .get('/account')
      .then((user) => updateSession({ user }))
      .catch(() => {}) // Keep the saved user when offline. useApi handles rejected sessions.
  }, [api, token, updateSession])
}

export default useRefreshUser
