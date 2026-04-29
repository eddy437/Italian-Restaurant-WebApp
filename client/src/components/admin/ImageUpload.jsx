import React, { useState, useRef } from 'react'

const ImageUpload = ({ onFileSelect, currentImage }) => {
  const [preview, setPreview] = useState(null)
  const inputRef = useRef(null)

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = () => setPreview(reader.result)
    reader.readAsDataURL(file)
    onFileSelect(file)
  }

  const handleRemove = () => {
    setPreview(null)
    if (inputRef.current) inputRef.current.value = ''
    onFileSelect(null)
  }

  // currentImage = "uploads/filename.jpg" → serve as /uploads/filename.jpg via proxy
  const displayImage = preview || (currentImage ? `/${currentImage}` : null)

  return (
    <div>
      {displayImage ? (
        <div className="image-preview">
          <img src={displayImage} alt="Preview" />
          <button type="button" className="image-preview-remove" onClick={handleRemove}>
            <i className="fas fa-times"></i>
          </button>
        </div>
      ) : (
        <div className="image-upload-area">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            ref={inputRef}
          />
          <i className="fas fa-cloud-upload-alt"></i>
          <p>Click or drag image here</p>
          <p style={{ fontSize: '0.72rem', marginTop: '0.25rem' }}>PNG, JPG, WEBP up to 5MB</p>
        </div>
      )}
    </div>
  )
}

export default ImageUpload
