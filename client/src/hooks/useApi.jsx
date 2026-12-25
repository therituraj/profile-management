import { useMemo } from 'react'
import { request } from '../api/request'
import useAuthContext from './useAuthContext'

const UNAUTHORIZED = 401

// API calls made as the current user. Logs out when the server rejects the session.
const useApi = () => {
  const { token, logout } = useAuthContext()

  return useMemo(() => {
    const send = async (method, path, body) => {
      try {
        return await request(method, path, { body, token })
      } catch (error) {
        if (error.status === UNAUTHORIZED) logout()
        throw error
      }
    }

    return {
      get: (path) => send('GET', path),
      post: (path, body) => send('POST', path, body),
      put: (path, body) => send('PUT', path, body),
      patch: (path, body) => send('PATCH', path, body),
      delete: (path, body) => send('DELETE', path, body),
    }
  }, [token, logout])
}

export default useApi
