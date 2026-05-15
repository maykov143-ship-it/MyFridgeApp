import { Navigate } from 'react-router-dom'

import { ReactNode } from 'react'

import { useAuthStore } from '../store/authStore'

interface Props {
  children: ReactNode
}

const ProtectedRoute = ({
  children,
}: Props) => {

  const { isAuthenticated } = useAuthStore()

  if (!isAuthenticated) {
    return <Navigate to="/login" />
  }

  return children
}

export default ProtectedRoute