import {
  Bookmark, History, LayoutDashboard, Settings, ShieldCheck, UserRound, Users,
} from 'lucide-react'

// On phones only the `onPhone` items fit in the bottom bar. The rest are in the user menu.
const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, onPhone: true },
  { to: '/profile', label: 'My profile', icon: UserRound, onPhone: true },
  { to: '/people', label: 'People', icon: Users, onPhone: true },
  { to: '/saved', label: 'Saved', icon: Bookmark, onPhone: true },
  { to: '/activity', label: 'Login activity', icon: History },
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/admin', label: 'Admin', icon: ShieldCheck, adminOnly: true },
]

export const getNavItems = (user) => NAV_ITEMS.filter((item) => !item.adminOnly || user.role === 'admin')
