import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import type { RootState } from '../app/store'

const RoleRoute = ({
  children,
  role,
}: {
  children: React.ReactNode
  role: string
}) => {
  const roleUser = useSelector((state: RootState) => state.auth.role)

  if (roleUser !== role) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}

export default RoleRoute 