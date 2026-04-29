import React, { useState, useEffect } from 'react'
import api from '../../services/api'
import ConfirmModal from '../../components/admin/ConfirmModal'
import { useToast } from '../../components/admin/Toast'

const AdminSubscribers = () => {
  const [subscribers, setSubscribers] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [search, setSearch] = useState('')

  const { addToast } = useToast()

  const fetchSubscribers = async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/subscribers')
      // Backend returns { success, count, data: [...] }
      setSubscribers(data.data || [])
    } catch (err) {
      addToast('Failed to load subscribers', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSubscribers()
  }, [])

  const handleDelete = async () => {
    if (!deleteTarget) return
    try {
      await api.delete(`/subscribers/${deleteTarget._id}`)
      addToast('Subscriber removed', 'success')
      setDeleteTarget(null)
      fetchSubscribers()
    } catch (err) {
      addToast('Failed to remove subscriber', 'error')
    }
  }

  const handleExportCSV = () => {
    const rows = [
      'Email,Date Subscribed',
      ...subscribers.map(
        (s) => `${s.email},${new Date(s.subscribedAt).toLocaleDateString()}`
      ),
    ]
    const csv = rows.join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `subscribers-${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const filtered = subscribers.filter((s) =>
    s.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="admin-topbar">
        <h1>Subscribers</h1>
        <button
          className="btn btn-secondary"
          onClick={handleExportCSV}
          disabled={subscribers.length === 0}
        >
          <i className="fas fa-download"></i> Export CSV
        </button>
      </div>

      <div className="admin-controls" style={{ marginBottom: '1.5rem' }}>
        <div className="admin-search">
          <i className="fas fa-search"></i>
          <input
            type="text"
            placeholder="Search by email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="admin-table-container">
        <div className="admin-table-header">
          <h2>All Subscribers ({filtered.length})</h2>
        </div>

        {loading ? (
          <div className="loading-spinner"><div className="spinner"></div></div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <p>{search ? 'No subscribers match your search' : 'No subscribers yet'}</p>
          </div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Email Address</th>
                <th>Date Subscribed</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((sub, i) => (
                <tr key={sub._id}>
                  <td style={{ color: '#555' }}>{i + 1}</td>
                  <td style={{ color: '#fff' }}>{sub.email}</td>
                  <td>
                    {sub.subscribedAt
                      ? new Date(sub.subscribedAt).toLocaleDateString()
                      : '—'}
                  </td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => setDeleteTarget(sub)}
                      title="Remove subscriber"
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {deleteTarget && (
        <ConfirmModal
          title="Remove Subscriber"
          message={`Remove "${deleteTarget.email}" from the subscriber list?`}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          confirmText="Remove"
          danger
        />
      )}
    </div>
  )
}

export default AdminSubscribers
