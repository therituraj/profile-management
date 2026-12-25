import React, { useEffect, useState } from 'react'
import { LogOut } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import useAuthContext from '../../hooks/useAuthContext'
import Avatar from '../Avatar'
import { getNavItems } from './navItems'

const UserMenu = () => {
  const { user, logout } = useAuthContext()
  const { pathname } = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => setIsOpen(false), [pathname])

  const closeOnEscape = (event) => event.key === 'Escape' && setIsOpen(false)
  const closeOnFocusLeave = (event) =>
    !event.currentTarget.contains(event.relatedTarget) && setIsOpen(false)

  return (
    <div className="user-menu" onKeyDown={closeOnEscape} onBlur={closeOnFocusLeave}>
      <button
        type="button"
        className="user-button"
        aria-label="Account menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <Avatar user={user} size={40} />
      </button>
      {isOpen && (
        // tabIndex keeps the menu open when the space between links is clicked
        <div className="user-links" tabIndex={-1}>
          <p><strong>{user.name}</strong><br /><span className="muted">{user.email}</span></p>
          {getNavItems(user).map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to}><Icon size={18} aria-hidden="true" /> {label}</Link>
          ))}
          <button type="button" onClick={logout}><LogOut size={18} aria-hidden="true" /> Log out</button>
        </div>
      )}
    </div>
  )
}

export default UserMenu
