import React, { useState, useEffect } from 'react'
import api from '../../services/api'
import ConfirmModal from '../../components/admin/ConfirmModal'
import { useToast } from '../../components/admin/Toast'

const AdminGallery = () => {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [title, setTitle] = useState('')
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)

  const { addToast } = useToast()

  const fetchImages = async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/gallery')
      // Backend returns { success, count, data: [...] }
      setImages(data.data || [])
    } catch (err) {
      addToast('Failed to load gallery', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchImages()
  }, [])

  const handleFileChange = (e) => {
    const f = e.target.files[0]
    if (!f) return
    setFile(f)
    const reader = new FileReader()
    reader.onloadend = () => setPreview(reader.result)
    reader.readAsDataURL(f)
  }

  const resetUploadForm = () => {
    setFile(null)
    setPreview(null)
    setTitle('')
  }

  const handleUpload = async (e) => {
    e.preventDefault()
    if (!file) {
      addToast('Please select an image', 'error')
      return
    }

    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('image', file)
      if (title.trim()) formData.append('title', title.trim())

      await api.post('/gallery', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      addToast('Image uploaded successfully', 'success')
      resetUploadForm()
      fetchImages()
    } catch (err) {
      addToast(err.response?.data?.message || 'Upload failed', 'error')
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    try {
      await api.delete(`/gallery/${deleteTarget._id}`)
      addToast('Image deleted', 'success')
      setDeleteTarget(null)
      fetchImages()
    } catch (err) {
      addToast('Failed to delete image', 'error')
    }
  }

  return (
    <div>
      <div className="admin-topbar">
        <h1>Gallery</h1>
      </div>

      <div className="admin-form" style={{ marginBottom: '2rem' }}>
        <h3
          style={{
            color: '#fff',
            fontSize: '0.95rem',
            marginBottom: '1.25rem',
            letterSpacing: '0.5px',
          }}
        >
          Upload New Image
        </h3>

        <form onSubmit={handleUpload}>
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label>Title (optional)</label>
              <input
                type="text"
                placeholder="Image title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="admin-form-group">
              <label>Image File *</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ padding: '0.5rem', cursor: 'pointer' }}
              />
            </div>

            {preview && (
              <div className="admin-form-group full-width">
                <img
                  src={preview}
                  alt="Preview"
                  style={{ maxHeight: '150px', maxWidth: '200px', objectFit: 'cover' }}
                />
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: '0.5rem' }}
                  onClick={resetUploadForm}
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          <div className="admin-form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={uploading || !file}
            >
              <i className="fas fa-upload"></i>
              {uploading ? 'Uploading...' : 'Upload Image'}
            </button>
          </div>
        </form>
      </div>

      {loading ? (
        <div className="loading-spinner"><div className="spinner"></div></div>
      ) : images.length === 0 ? (
        <div className="empty-state"><p>No images in gallery yet</p></div>
      ) : (
        <>
          <p style={{ color: '#555', fontSize: '0.8rem', marginBottom: '1rem' }}>
            {images.length} image{images.length !== 1 ? 's' : ''}
          </p>
          <div className="gallery-grid">
            {images.map((img) => (
              <div key={img._id} className="gallery-item">
                <img
                  src={`/${img.image}`}
                  alt={img.title || 'Gallery image'}
                  onError={(e) => {
                    e.currentTarget.style.opacity = '0.3'
                  }}
                />
                <div className="gallery-item-overlay">
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => setDeleteTarget(img)}
                  >
                    <i className="fas fa-trash"></i> Delete
                  </button>
                </div>
                {img.title && (
                  <div className="gallery-item-info">
                    <div className="gallery-item-title">{img.title}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {deleteTarget && (
        <ConfirmModal
          title="Delete Image"
          message="Are you sure you want to delete this image? This action cannot be undone."
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          confirmText="Delete"
          danger
        />
      )}
    </div>
  )
}

export default AdminGallery
