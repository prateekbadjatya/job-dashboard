import { createBrowserRouter } from 'react-router-dom'
import Landing from './pages/Landing'
import Error from './pages/Error'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ApplicantDashboard from './pages/ApplicantDashboard'
import ProtectedRoute from './components/ProtectedRoute'
import BrowseMoreJobs from './pages/BrowseMoreJobs'
import ApplicationLayout from './components/ApplicationLayout'
import Profile from './pages/Profile'
import logo from './assets/images/logo.svg'
import { Outlet } from 'react-router-dom'

const RenderAuthHeader = () => {
  return (
    <>
     <img src={logo} alt="jobster logo" className="logo" />
      <Outlet />
     
    </>
  )
}
export const router = createBrowserRouter([
  // Public routes
  {
    path: '/',
    element: <Landing />,
    errorElement: <Error />,
  },

  {
    element: <RenderAuthHeader />,
    path: 'auth',
    errorElement: <Error />,
    children: [
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
    ],
  },

  // Applicant routes
  {
    element: <ProtectedRoute />,
    path: 'applicant',
    errorElement: <Error />,
    children: [
      {
        element: <ApplicationLayout />,
        children: [
          { path: 'dashboard', element: <ApplicantDashboard /> },
          { path: 'browse-jobs', element: <BrowseMoreJobs /> },
          { path: 'profile', element: <Profile /> },
        ],
      },
    ],
  },
])
