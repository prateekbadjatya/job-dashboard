import { Link } from 'react-router-dom'
import img from '../assets/images/not-found.svg'

const Error = () => {
  return (
    <main className="flex items-center justify-center min-h-screen text-center">
      <div className="flex flex-col items-center justify-center">
        <img
          src={img}
          alt="not found"
          className="w-[90vw] max-w-[600px] block mb-8"
        />
        <h3 className="text-2xl font-semibold mb-2">Ohh! Page Not Found</h3>
        <p className="text-gray-500 mb-2">
          We can't seem to find the page you're looking for
        </p>
        <Link
          to="/"
          className="text-blue-600 underline capitalize hover:text-blue-800"
        >
          back home
        </Link>
      </div>
    </main>
  )
}

export default Error
