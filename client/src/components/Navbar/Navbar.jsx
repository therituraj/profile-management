import React from 'react'
import { Moon, Sun } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'
import useAuthContext from '../../hooks/useAuthContext'
import UserMenu from './UserMenu'
import './navbar.scss'

const Logo = () => (
  <Link to="/" className="logo">
    <svg fill="none" viewBox="0 0 32 32" aria-hidden="true">
      <path clipRule="evenodd" d="M21.657 8H2l5.657 5.6v7.733L21.657 8ZM10.343 24H30l-5.657-5.6v-7.733L10.343 24Z" fill="currentColor" fillRule="evenodd" />
    </svg>
    <span>Mern Profile</span>
  </Link>
)

const ThemeButton = () => {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const Icon = isDark ? Sun : Moon

  return (
    <button
      type="button"
      className="icon-button theme-button"
      aria-label={`Use ${isDark ? 'light' : 'dark'} mode`}
      onClick={toggleTheme}
    >
      <Icon size={20} />
    </button>
  )
}

const Navbar = () => {
  const { user } = useAuthContext()

  return (
    <header className="navbar">
      <Logo />
      <div className="nav-right">
        <ThemeButton />
        {user ? (
          <UserMenu />
        ) : (
          <>
            <Link to="/login" className="btn btn-plain">Sign in</Link>
            <Link to="/signup" className="btn btn-primary">Sign up</Link>
          </>
        )}
      </div>
    </header>
  )
}

export default Navbar
