import { Link } from 'react-router-dom'
import logo from '../assets/images/logo.svg'
import { Button } from '@mui/material'

const Header = () => {
  return (
    <article>
      <header className="header-container flex items-center justify-between">
        <nav>
          <img src={logo} alt="jobster logo" className="logo" />
        </nav>
        <div>
          <Link to={'/auth/register'}>
            <Button variant="contained" color="primary">
              Login/Register
            </Button>
          </Link>
        </div>
      </header>
    </article>
  )
}

export default Header
