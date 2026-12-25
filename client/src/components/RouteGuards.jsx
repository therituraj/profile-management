import { Navigate, Outlet, useLocation } from 'react-router-dom'
import useAuthContext from '../hooks/useAuthContext'

export const RequireLogin = () => {
  const { user } = useAuthContext()
  const location = useLocation()

  return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: location.pathname }} />
}

export const RequireAdmin = () => {
  const { user } = useAuthContext()
  return user?.role === 'admin' ? <Outlet /> : <Navigate to="/dashboard" replace />
}

// Login and signup. After logging in, users return to the page they wanted to open.
export const GuestOnly = () => {
  const { user } = useAuthContext()
  const location = useLocation()

  return user ? <Navigate to={location.state?.from || '/dashboard'} replace /> : <Outlet />
}
