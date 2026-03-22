import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import type { RootState } from '../app/store'
import { hasValidToken } from '../auth/authSlice'

/** Đã có token (vd. từ lần đăng nhập trước trong localStorage) → không cho vào /login, về Home */
const GuestRoute = ({ children }: { children: React.ReactNode }) => {
  const token = useSelector((state: RootState) => state.auth.token)

  if (hasValidToken(token)) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}

export default GuestRoute
