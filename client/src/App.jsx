import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import { MenuProvider } from './context/MenuContext.jsx'
import { ToastProvider } from './components/admin/Toast.jsx'
import Sidebar from './components/admin/Sidebar.jsx'

import Home from './pages/Home.jsx'
import AdminLogin from './pages/admin/AdminLogin.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminMenu from './pages/admin/AdminMenu.jsx'
import AdminBookings from './pages/admin/AdminBookings.jsx'
import AdminGallery from './pages/admin/AdminGallery.jsx'
import AdminSubscribers from './pages/admin/AdminSubscribers.jsx'

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="loading-spinner" style={{ minHeight: '100vh', background: '#0a0a0a' }}>
        <div className="spinner"></div>
      </div>
    )
  }

  return isAuthenticated ? children : <Navigate to="/admin/login" replace />
}

const AdminLayout = () => (
  <div className="admin-layout">
    <Sidebar />
    <main className="admin-main">
      <Outlet />
    </main>
  </div>
)

function App() {
  return (
    <Router>
      <AuthProvider>
        <MenuProvider>
          <ToastProvider>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="menu" element={<AdminMenu />} />
                <Route path="bookings" element={<AdminBookings />} />
                <Route path="gallery" element={<AdminGallery />} />
                <Route path="subscribers" element={<AdminSubscribers />} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </ToastProvider>
        </MenuProvider>
      </AuthProvider>
    </Router>
  )
}

export default App
