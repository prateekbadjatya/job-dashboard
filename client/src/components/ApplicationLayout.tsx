import { Navigate, Outlet } from 'react-router-dom'
import Drawer from './Drawer' // Your drawer component
import { useAuth } from '../Hooks/reactQueryCustomHook'
import { CircularProgress } from '@mui/material'

const ApplicantLayout: React.FC = () => {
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

  return (
    <div className="flex">
      <Drawer /> {/* Always visible */}
      <main className="flex-1 p-4">
        <Outlet /> {/* Nested routes will render here */}
      </main>
    </div>
  )
}

export default ApplicantLayout
