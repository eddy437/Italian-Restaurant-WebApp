import React, { useEffect, useState } from 'react'
import DashboardCard from '../../components/admin/DashboardCard'
import { getAllDishes } from '../../services/menuService'
import { getAllBookings } from '../../services/bookingService'
import api from '../../services/api'

const AdminDashboard = () => {
  const [stats, setStats] = useState({ dishes: '—', bookings: '—', subscribers: '—' })
  const [recentBookings, setRecentBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dishesRes, bookingsRes, subsRes] = await Promise.allSettled([
          getAllDishes(),
          getAllBookings({ limit: 10, sort: '-createdAt' }),
          api.get('/subscribers'),
        ])

        const dishes =
          dishesRes.status === 'fulfilled'
            ? dishesRes.value  // getAllDishes already returns the array
            : []

        const bookingsData =
          bookingsRes.status === 'fulfilled'
            ? bookingsRes.value  // getAllBookings already returns the array
            : []

        const subsRaw =
          subsRes.status === 'fulfilled'
            ? subsRes.value.data
            : null

        const subs = subsRaw?.data || subsRaw || []

        setStats({
          dishes: Array.isArray(dishes) ? dishes.length : '?',
          bookings: Array.isArray(bookingsData) ? bookingsData.length : '?',
          subscribers: Array.isArray(subs) ? subs.length : '?',
        })

        setRecentBookings(Array.isArray(bookingsData) ? bookingsData.slice(0, 5) : [])
      } catch (err) {
        console.error('Dashboard fetch error:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const statusClass = (status) => {
    const map = {
      confirmed: 'badge-success',
      pending: 'badge-warning',
      cancelled: 'badge-danger',
      completed: 'badge-info',
    }
    return map[status] || 'badge-info'
  }

  return (
    <div>
      <div className="admin-topbar">
        <h1>Dashboard</h1>
      </div>

      <div className="stats-grid">
        <DashboardCard title="Total Dishes" value={stats.dishes} icon="fas fa-utensils" />
        <DashboardCard title="Total Bookings" value={stats.bookings} icon="fas fa-calendar-check" />
        <DashboardCard title="Subscribers" value={stats.subscribers} icon="fas fa-envelope" />
      </div>

      <div className="admin-table-container">
        <div className="admin-table-header">
          <h2>Recent Bookings</h2>
        </div>

        {loading ? (
          <div className="loading-spinner">
            <div className="spinner"></div>
          </div>
        ) : recentBookings.length === 0 ? (
          <div className="empty-state"><p>No bookings yet</p></div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Branch</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Guests</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((booking) => (
                  <tr key={booking._id}>
                    <td style={{ color: '#fff', fontWeight: 500 }}>{booking.customerName}</td>
                    <td>{booking.branch}</td>
                    <td>{new Date(booking.date).toLocaleDateString()}</td>
                    <td>{booking.time}</td>
                    <td>{booking.guests}</td>
                    <td>
                      <span className={`badge ${statusClass(booking.status || 'pending')}`}>
                        {booking.status || 'pending'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard
