import React, { useEffect, useState } from 'react'
import { getAllDishes } from '../services/menuService'
import MenuCard from './MenuCard'

const formatTitle = (category) =>
  category
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')

const MenuSection = ({ category }) => {
  const [dishes, setDishes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    getAllDishes({ category, available: true })
      .then((data) => {
        if (!cancelled) {
          setDishes(Array.isArray(data) ? data : [])
          setLoading(false)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Failed to load dishes')
          setLoading(false)
        }
      })

    return () => { cancelled = true }
  }, [category])

  const sectionId = `menu-${category.toLowerCase().replace(/[\s&/]+/g, '-')}`

  return (
    <section className="menu-section" id={sectionId}>
      <div className="section-header">
        <p className="section-tag">Our Selection</p>
        <h2 className="section-title">{formatTitle(category)}</h2>
        <div className="section-divider"></div>
      </div>

      {loading ? (
        <div className="loading-spinner">
          <div className="spinner"></div>
        </div>
      ) : error ? (
        <div className="empty-state"><p>{error}</p></div>
      ) : dishes.length === 0 ? (
        <div className="empty-state">
          <p>No dishes available in this category</p>
        </div>
      ) : (
        <div className="menu-grid">
          {dishes.map((dish) => (
            <MenuCard key={dish._id} dish={dish} />
          ))}
        </div>
      )}
    </section>
  )
}

export default MenuSection
