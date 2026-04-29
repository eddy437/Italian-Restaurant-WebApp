import React from 'react'

const MenuCard = ({ dish }) => {
  // dish.image = "uploads/filename.jpg" → serve as /uploads/filename.jpg via proxy
  const imgSrc = dish.image ? `/${dish.image}` : null

  return (
    <div className="dish-card">
      {imgSrc ? (
        <img
          src={imgSrc}
          alt={dish.name}
          className="dish-image"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
            e.currentTarget.nextElementSibling.style.display = 'flex'
          }}
        />
      ) : null}
      <div
        className="dish-image-placeholder"
        style={{ display: imgSrc ? 'none' : 'flex' }}
      >
        No Image Available
      </div>

      <div className="dish-info">
        {dish.tags && dish.tags.length > 0 && (
          <div className="dish-tags">
            {dish.tags.map((tag, i) => (
              <span key={i} className="dish-tag">{tag}</span>
            ))}
          </div>
        )}
        <h3 className="dish-name">{dish.name}</h3>
        {dish.description && (
          <p className="dish-description">{dish.description}</p>
        )}
        <span className="dish-price">
          PKR {Number(dish.price).toLocaleString()}
        </span>
      </div>
    </div>
  )
}

export default MenuCard
