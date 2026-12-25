import React from 'react'
import { NavLink } from 'react-router-dom'
import useAuthContext from '../../hooks/useAuthContext'
import { getNavItems } from './navItems'
import './navbar.scss'

// A column beside the page. On phones it becomes a bar at the bottom.
const Sidebar = () => {
  const { user } = useAuthContext()

  return (
    <nav className="sidebar" aria-label="Main">
      {getNavItems(user).map(({ to, label, icon: Icon, onPhone }) => (
        <NavLink key={to} to={to} className={onPhone ? undefined : 'desktop-only'}>
          <Icon size={20} aria-hidden="true" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}

export default Sidebar
