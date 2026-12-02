import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../../context/AuthContext'
export default function ProtectedRoute () {
  const { isLoggedIn } = useAuth()
  const location = useLocation()
  if (!isLoggedIn) {
    return <Navigate to='/login' replace state={{ from: location }} />
  }
  return <Outlet />
}
