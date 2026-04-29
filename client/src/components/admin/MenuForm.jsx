import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import ImageUpload from './ImageUpload'
import { CATEGORIES } from '../../context/MenuContext'

const MenuForm = ({ dish, onSubmit, onCancel, loading }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const [tags, setTags] = useState([])
  const [tagInput, setTagInput] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [featured, setFeatured] = useState(false)
  const [available, setAvailable] = useState(true)

  useEffect(() => {
    if (dish) {
      reset({
        name: dish.name,
        description: dish.description || '',
        category: dish.category,
        price: dish.price,
      })
      setTags(dish.tags || [])
      setFeatured(dish.featured || false)
      setAvailable(dish.available !== false)
    } else {
      reset({ name: '', description: '', category: '', price: '' })
      setTags([])
      setFeatured(false)
      setAvailable(true)
    }
    setSelectedFile(null)
  }, [dish, reset])

  const addTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault()
      const trimmed = tagInput.trim()
      if (!tags.includes(trimmed)) {
        setTags((prev) => [...prev, trimmed])
      }
      setTagInput('')
    }
  }

  const removeTag = (tag) => {
    setTags((prev) => prev.filter((t) => t !== tag))
  }

  const handleFormSubmit = (data) => {
    const formData = new FormData()
    formData.append('name', data.name)
    formData.append('description', data.description || '')
    formData.append('category', data.category)
    formData.append('price', data.price)
    formData.append('featured', String(featured))
    formData.append('available', String(available))
    tags.forEach((tag) => formData.append('tags[]', tag))
    if (selectedFile) {
      formData.append('image', selectedFile)
    }
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="admin-form-grid">
        <div className="admin-form-group">
          <label>Dish Name *</label>
          <input
            type="text"
            placeholder="e.g. Margherita Pizza"
            {...register('name', { required: 'Name is required' })}
          />
          {errors.name && (
            <span style={{ color: '#f87171', fontSize: '0.75rem' }}>
              {errors.name.message}
            </span>
          )}
        </div>

        <div className="admin-form-group">
          <label>Category *</label>
          <select {...register('category', { required: 'Category is required' })}>
            <option value="">Select Category</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.category && (
            <span style={{ color: '#f87171', fontSize: '0.75rem' }}>
              {errors.category.message}
            </span>
          )}
        </div>

        <div className="admin-form-group">
          <label>Price (PKR) *</label>
          <input
            type="number"
            placeholder="e.g. 1200"
            min="0"
            step="50"
            {...register('price', {
              required: 'Price is required',
              min: { value: 0, message: 'Price must be positive' },
            })}
          />
          {errors.price && (
            <span style={{ color: '#f87171', fontSize: '0.75rem' }}>
              {errors.price.message}
            </span>
          )}
        </div>

        <div className="admin-form-group">
          <label>Tags (press Enter to add)</label>
          <div className="tags-input">
            {tags.map((tag) => (
              <span key={tag} className="tag-item">
                {tag}
                <button type="button" onClick={() => removeTag(tag)}>
                  <i className="fas fa-times"></i>
                </button>
              </span>
            ))}
            <input
              type="text"
              placeholder="e.g. Vegetarian"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={addTag}
            />
          </div>
        </div>

        <div className="admin-form-group full-width">
          <label>Description</label>
          <textarea
            placeholder="Describe the dish..."
            rows={3}
            {...register('description')}
          />
        </div>

        <div className="admin-form-group full-width">
          <label>Image</label>
          <ImageUpload
            onFileSelect={setSelectedFile}
            currentImage={dish?.image}
          />
        </div>

        <div className="admin-form-group">
          <label>Featured</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.25rem' }}>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
            <span style={{ color: '#888', fontSize: '0.82rem' }}>
              {featured ? 'Featured' : 'Not Featured'}
            </span>
          </div>
        </div>

        <div className="admin-form-group">
          <label>Available</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.25rem' }}>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={available}
                onChange={(e) => setAvailable(e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
            <span style={{ color: '#888', fontSize: '0.82rem' }}>
              {available ? 'Available' : 'Unavailable'}
            </span>
          </div>
        </div>
      </div>

      <div className="admin-form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Saving...' : dish ? 'Update Dish' : 'Add Dish'}
        </button>
      </div>
    </form>
  )
}

export default MenuForm
