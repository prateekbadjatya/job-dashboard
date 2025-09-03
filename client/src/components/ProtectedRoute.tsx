import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../Hooks/reactQueryCustomHook'
import { CircularProgress } from '@mui/material'



const ProtectedRoute = () => {
  const { isLoading, isError, data, error } = useAuth('/api/auth/authcheck')

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <CircularProgress color="success" />
      </div>
    )
  }

  if (isError && error)
    return <p style={{ marginTop: '1rem' }}>{error.message}</p>



  if (!data?.authenticated) {
    return <Navigate to="/auth/login" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
