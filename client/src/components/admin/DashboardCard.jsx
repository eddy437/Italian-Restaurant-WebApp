import React from 'react'

const DashboardCard = ({ title, value, icon }) => (
  <div className="stat-card">
    <div className="stat-card-icon">
      <i className={icon}></i>
    </div>
    <div className="stat-card-info">
      <h3>{value}</h3>
      <p>{title}</p>
    </div>
  </div>
)

export default DashboardCard
