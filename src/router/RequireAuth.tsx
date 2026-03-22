import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'
import type { RootState } from '../app/store'
import { hasValidToken } from '../auth/authSlice'

/** Chưa đăng nhập → luôn về /login; đã đăng nhập → render các route con */
const RequireAuth = () => {
  const token = useSelector((state: RootState) => state.auth.token)

  if (!hasValidToken(token)) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export default RequireAuth
