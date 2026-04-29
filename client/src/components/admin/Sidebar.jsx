import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const NAV_ITEMS = [
  { path: '/admin/dashboard', label: 'Dashboard', icon: 'fas fa-chart-line' },
  { path: '/admin/menu', label: 'Menu', icon: 'fas fa-utensils' },
  { path: '/admin/bookings', label: 'Bookings', icon: 'fas fa-calendar-alt' },
  { path: '/admin/gallery', label: 'Gallery', icon: 'fas fa-images' },
  { path: '/admin/subscribers', label: 'Subscribers', icon: 'fas fa-envelope' },
]

const Sidebar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/admin/login')
  }

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-logo">Name</div>

      <ul className="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              <i className={item.icon}></i>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="sidebar-footer">
        <div className="sidebar-user">{user?.email || 'Admin'}</div>
        <button className="sidebar-logout" onClick={handleLogout}>
          <i className="fas fa-sign-out-alt"></i>
          Sign Out
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
