import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Navbar from './components/Navbar/Navbar'
import Sidebar from './components/Navbar/Sidebar'
import { GuestOnly, RequireAdmin, RequireLogin } from './components/RouteGuards'
import { useTheme } from './context/ThemeContext'
import useAuthContext from './hooks/useAuthContext'
import useRefreshUser from './hooks/useRefreshUser'
import Admin from './pages/Admin'
import Dashboard from './pages/Dashboard'
import EditProfile from './pages/EditProfile'
import Home from './pages/Home'
import Login from './pages/Login'
import LoginActivity from './pages/LoginActivity'
import MyProfile from './pages/MyProfile'
import NotFound from './pages/NotFound'
import People from './pages/People'
import PublicProfile from './pages/PublicProfile'
import SavedPeople from './pages/SavedPeople'
import Settings from './pages/Settings'
import Signup from './pages/Signup'

const App = () => {
  const { theme } = useTheme()
  const { user } = useAuthContext()
  const { pathname } = useLocation()
  const hasSidebar = user && pathname !== '/'

  useRefreshUser()

  return (
    <>
      <Navbar />
      <div className={hasSidebar ? 'app-with-sidebar' : undefined}>
        {hasSidebar && <Sidebar />}
        <main className="page stack">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/u/:username" element={<PublicProfile />} />

            <Route element={<GuestOnly />}>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            </Route>

            <Route element={<RequireLogin />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<MyProfile />} />
              <Route path="/profile/edit" element={<EditProfile />} />
              <Route path="/people" element={<People />} />
              <Route path="/saved" element={<SavedPeople />} />
              <Route path="/activity" element={<LoginActivity />} />
              <Route path="/settings" element={<Settings />} />

              <Route element={<RequireAdmin />}>
                <Route path="/admin" element={<Admin />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
      <ToastContainer position="bottom-right" theme={theme} />
    </>
  )
}

export default App
