import React from 'react'

const LOCATIONS = [
  {
    name: 'Lahore',
    subtitle: 'Gulberg II',
    address: '15-C, Main Boulevard, Gulberg II, Lahore, Pakistan',
    phone: '+92 00 0000 0000',
    email: 'lahore@name.pk',
    hours: 'Mon–Thu: 12pm – 11pm\nFri–Sat: 12pm – 12am\nSun: 1pm – 10pm',
  },
  {
    name: 'Islamabad',
    subtitle: 'F-6 Markaz',
    address: 'Shop 7, F-6 Markaz, Super Market, Islamabad, Pakistan',
    phone: '+92 00 0000 000',
    email: 'islamabad@name.pk',
    hours: 'Mon–Thu: 12pm – 11pm\nFri–Sat: 12pm – 12am\nSun: 1pm – 10pm',
  },
]

const Locations = () => (
  <section className="locations-section" id="locations">
    <div className="section-header">
      <p className="section-tag">Find Us</p>
      <h2 className="section-title">Our Locations</h2>
      <div className="section-divider"></div>
    </div>

    <div className="locations-grid">
      {LOCATIONS.map((loc, i) => (
        <div key={i} className="location-card">
          <h3 className="location-name">{loc.name}</h3>
          <p className="location-subtitle">{loc.subtitle}</p>

          <div className="location-detail">
            <i className="fas fa-map-marker-alt"></i>
            <span>{loc.address}</span>
          </div>

          <div className="location-detail">
            <i className="fas fa-phone"></i>
            <span>{loc.phone}</span>
          </div>

          <div className="location-detail">
            <i className="fas fa-envelope"></i>
            <span>{loc.email}</span>
          </div>

          <div className="location-detail">
            <i className="fas fa-clock"></i>
            <span style={{ whiteSpace: 'pre-line' }}>{loc.hours}</span>
          </div>
        </div>
      ))}
    </div>
  </section>
)

export default Locations
