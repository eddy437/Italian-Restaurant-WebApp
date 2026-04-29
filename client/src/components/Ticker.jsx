import React from 'react'

const ITEMS = [
  'Fine Dining Experience',
  'Fresh Ingredients Daily',
  'Award Winning Chef',
  'Private Dining Available',
  'Now Open in Islamabad',
]

const Ticker = () => {
  // Duplicate items for seamless infinite scroll
  const repeated = [...ITEMS, ...ITEMS]

  return (
    <div className="ticker-wrapper">
      <div className="ticker-content">
        {repeated.map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  )
}

export default Ticker
