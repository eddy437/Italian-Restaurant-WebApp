import React from 'react'

const STATS = [
  { number: '12+', label: 'Years Excellence' },
  { number: '500+', label: 'Dishes Crafted' },
  { number: '2', label: 'Prime Locations' },
  { number: '98%', label: 'Guest Satisfaction' },
]

const Ambiance = () => (
  <section className="ambiance-section" id="ambiance">
    <div className="section-header">
      <p className="section-tag">Our Story</p>
      <h2 className="section-title">An Experience Beyond Dining</h2>
      <div className="section-divider"></div>
    </div>

    <p className="ambiance-description">
      At Restaurant Name, we believe that a meal is more than sustenance — it is a memory.
      Our chefs bring together the finest locally sourced ingredients with
      time-honoured Italian techniques to create dishes that transcend the
      ordinary. Every plate tells a story of passion, precision, and love for
      the craft.
    </p>

    <div className="ambiance-stats">
      {STATS.map((stat, i) => (
        <div key={i} className="stat-item">
          <div className="stat-number">{stat.number}</div>
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  </section>
)

export default Ambiance
