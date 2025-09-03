import { RouterProvider } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { router } from './router'

function App() {
  return (
    <main className="container">
      <RouterProvider router={router} />
      <ToastContainer position="top-center" />
    </main>
  )
}

export default App
