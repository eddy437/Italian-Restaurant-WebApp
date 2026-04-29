import React, { useState, useEffect, useCallback } from 'react'
import { getAllBookings, updateBooking, deleteBooking } from '../../services/bookingService'
import ConfirmModal from '../../components/admin/ConfirmModal'
import { useToast } from '../../components/admin/Toast'

const STATUSES = ['pending', 'confirmed', 'completed', 'cancelled']

const AdminBookings = () => {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [branchFilter, setBranchFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [dateFilter, setDateFilter] = useState('')

  const { addToast } = useToast()

  const fetchBookings = useCallback(async () => {
    setLoading(true)
    try {
      const params = {}
      if (branchFilter) params.branch = branchFilter
      if (statusFilter) params.status = statusFilter
      if (dateFilter) params.date = dateFilter

      const data = await getAllBookings(params)
      setBookings(Array.isArray(data) ? data : [])
    } catch (err) {
      addToast('Failed to load bookings', 'error')
    } finally {
      setLoading(false)
    }
  }, [branchFilter, statusFilter, dateFilter])

  useEffect(() => {
    fetchBookings()
  }, [fetchBookings])

  const handleStatusChange = async (id, status) => {
    try {
      await updateBooking(id, { status })
      addToast('Status updated', 'success')
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status } : b))
      )
    } catch (err) {
      addToast('Failed to update status', 'error')
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    try {
      await deleteBooking(deleteTarget._id)
      addToast('Booking deleted', 'success')
      setDeleteTarget(null)
      fetchBookings()
    } catch (err) {
      addToast('Failed to delete booking', 'error')
    }
  }

  const statusClass = (status) => {
    const map = {
      confirmed: 'badge-success',
      pending: 'badge-warning',
      cancelled: 'badge-danger',
      completed: 'badge-info',
    }
    return map[status] || 'badge-info'
  }

  const clearFilters = () => {
    setBranchFilter('')
    setStatusFilter('')
    setDateFilter('')
  }

  return (
    <div>
      <div className="admin-topbar">
        <h1>Bookings</h1>
      </div>

      <div className="admin-controls" style={{ marginBottom: '1.5rem' }}>
        <div className="admin-filter">
          <select value={branchFilter} onChange={(e) => setBranchFilter(e.target.value)}>
            <option value="">All Branches</option>
            <option value="Lahore">Lahore</option>
            <option value="Islamabad">Islamabad</option>
          </select>
        </div>

        <div className="admin-filter">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="admin-filter">
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            style={{
              background: '#141414',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#888',
              padding: '0.5rem 1rem',
              fontSize: '0.8rem',
              fontFamily: 'Inter, sans-serif',
              outline: 'none',
            }}
          />
        </div>

        {(branchFilter || statusFilter || dateFilter) && (
          <button className="btn btn-secondary btn-sm" onClick={clearFilters}>
            <i className="fas fa-times"></i> Clear Filters
          </button>
        )}
      </div>

      <div className="admin-table-container">
        <div className="admin-table-header">
          <h2>All Bookings ({bookings.length})</h2>
        </div>

        {loading ? (
          <div className="loading-spinner"><div className="spinner"></div></div>
        ) : bookings.length === 0 ? (
          <div className="empty-state"><p>No bookings found</p></div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Branch</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Guests</th>
                  <th>Special Requests</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking._id}>
                    <td style={{ color: '#fff', fontWeight: 500 }}>{booking.customerName}</td>
                    <td>
                      <div style={{ fontSize: '0.8rem' }}>{booking.email}</div>
                      <div style={{ fontSize: '0.78rem', color: '#666' }}>{booking.phone}</div>
                    </td>
                    <td>{booking.branch}</td>
                    <td>{new Date(booking.date).toLocaleDateString()}</td>
                    <td>{booking.time}</td>
                    <td>{booking.guests}</td>
                    <td style={{ maxWidth: '160px', fontSize: '0.78rem', color: '#888' }}>
                      {booking.specialRequests
                        ? booking.specialRequests.substring(0, 60) +
                          (booking.specialRequests.length > 60 ? '…' : '')
                        : '—'}
                    </td>
                    <td>
                      <select
                        value={booking.status || 'pending'}
                        onChange={(e) => handleStatusChange(booking._id, e.target.value)}
                        className={`badge ${statusClass(booking.status || 'pending')}`}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          fontSize: '0.7rem',
                          cursor: 'pointer',
                          outline: 'none',
                          fontFamily: 'Inter, sans-serif',
                        }}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s} style={{ background: '#1a1a1a', color: '#fff' }}>
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => setDeleteTarget(booking)}
                        title="Delete booking"
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {deleteTarget && (
        <ConfirmModal
          title="Delete Booking"
          message={`Delete booking for "${deleteTarget.customerName}" on ${new Date(deleteTarget.date).toLocaleDateString()}?`}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          confirmText="Delete"
          danger
        />
      )}
    </div>
  )
}

export default AdminBookings
