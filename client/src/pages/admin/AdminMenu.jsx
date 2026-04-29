import React, { useState, useEffect, useCallback } from 'react'
import { getAllDishes, createDish, updateDish, deleteDish } from '../../services/menuService'
import MenuForm from '../../components/admin/MenuForm'
import ConfirmModal from '../../components/admin/ConfirmModal'
import { useToast } from '../../components/admin/Toast'
import { CATEGORIES } from '../../context/MenuContext'

const AdminMenu = () => {
  const [dishes, setDishes] = useState([])
  const [loading, setLoading] = useState(true)
  const [formLoading, setFormLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingDish, setEditingDish] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')

  const { addToast } = useToast()

  const fetchDishes = useCallback(async () => {
    setLoading(true)
    try {
      const params = categoryFilter ? { category: categoryFilter } : {}
      const data = await getAllDishes(params)
      setDishes(Array.isArray(data) ? data : [])
    } catch (err) {
      addToast('Failed to load dishes', 'error')
    } finally {
      setLoading(false)
    }
  }, [categoryFilter])

  useEffect(() => {
    fetchDishes()
  }, [fetchDishes])

  const openAdd = () => {
    setEditingDish(null)
    setShowForm(true)
  }

  const openEdit = (dish) => {
    setEditingDish(dish)
    setShowForm(true)
  }

  const closeForm = () => {
    setShowForm(false)
    setEditingDish(null)
  }

  const handleFormSubmit = async (formData) => {
    setFormLoading(true)
    try {
      if (editingDish) {
        await updateDish(editingDish._id, formData)
        addToast('Dish updated successfully', 'success')
      } else {
        await createDish(formData)
        addToast('Dish added successfully', 'success')
      }
      closeForm()
      fetchDishes()
    } catch (err) {
      addToast(err.response?.data?.message || 'Operation failed', 'error')
    } finally {
      setFormLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    try {
      await deleteDish(deleteTarget._id)
      addToast('Dish deleted', 'success')
      setDeleteTarget(null)
      fetchDishes()
    } catch (err) {
      addToast('Failed to delete dish', 'error')
    }
  }

  const filteredDishes = dishes.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="admin-topbar">
        <h1>Menu Management</h1>
        <button className="btn btn-primary" onClick={openAdd}>
          <i className="fas fa-plus"></i> Add Dish
        </button>
      </div>

      <div className="admin-controls" style={{ marginBottom: '1.5rem' }}>
        <div className="admin-search">
          <i className="fas fa-search"></i>
          <input
            type="text"
            placeholder="Search dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="admin-filter">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="admin-table-container">
        <div className="admin-table-header">
          <h2>All Dishes ({filteredDishes.length})</h2>
        </div>

        {loading ? (
          <div className="loading-spinner"><div className="spinner"></div></div>
        ) : filteredDishes.length === 0 ? (
          <div className="empty-state"><p>No dishes found</p></div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Available</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDishes.map((dish) => (
                  <tr key={dish._id}>
                    <td>
                      {dish.image ? (
                        <img
                          src={`/${dish.image}`}
                          alt={dish.name}
                          className="table-dish-img"
                          onError={(e) => { e.currentTarget.style.display = 'none' }}
                        />
                      ) : (
                        <div className="table-dish-img-placeholder">
                          <i className="fas fa-image" style={{ color: '#444' }}></i>
                        </div>
                      )}
                    </td>
                    <td style={{ color: '#fff', fontWeight: 500 }}>{dish.name}</td>
                    <td>
                      <span className="badge badge-info">{dish.category}</span>
                    </td>
                    <td style={{ color: '#c9a96e' }}>
                      PKR {Number(dish.price).toLocaleString()}
                    </td>
                    <td>
                      <span
                        className={`badge ${dish.available !== false ? 'badge-success' : 'badge-danger'}`}
                      >
                        {dish.available !== false ? 'Yes' : 'No'}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`badge ${dish.featured ? 'badge-warning' : 'badge-info'}`}
                      >
                        {dish.featured ? 'Yes' : 'No'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => openEdit(dish)}
                          title="Edit"
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => setDeleteTarget(dish)}
                          title="Delete"
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={closeForm}>
          <div className="modal modal-large" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title">
              {editingDish ? 'Edit Dish' : 'Add New Dish'}
            </h2>
            <MenuForm
              dish={editingDish}
              onSubmit={handleFormSubmit}
              onCancel={closeForm}
              loading={formLoading}
            />
          </div>
        </div>
      )}

      {deleteTarget && (
        <ConfirmModal
          title="Delete Dish"
          message={`Are you sure you want to delete "${deleteTarget.name}"? This action cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          confirmText="Delete"
          danger
        />
      )}
    </div>
  )
}

export default AdminMenu
