import React from 'react'

const ConfirmModal = ({
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = 'Confirm',
  danger = true,
}) => (
  <div className="modal-overlay" onClick={onCancel}>
    <div className="modal" onClick={(e) => e.stopPropagation()}>
      <h2 className="modal-title">{title}</h2>
      <p className="modal-text">{message}</p>
      <div className="modal-actions">
        <button className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button
          className={`btn ${danger ? 'btn-danger' : 'btn-primary'}`}
          onClick={onConfirm}
        >
          {confirmText}
        </button>
      </div>
    </div>
  </div>
)

export default ConfirmModal
