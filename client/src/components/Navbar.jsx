import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <Link to="/" className="navbar-logo">Name</Link>

        <ul className="navbar-links">
          <li>
            <a href="#menu" onClick={(e) => { e.preventDefault(); scrollTo('menu') }}>Menu</a>
          </li>
          <li>
            <a href="#ambiance" onClick={(e) => { e.preventDefault(); scrollTo('ambiance') }}>About</a>
          </li>
          <li>
            <a href="#locations" onClick={(e) => { e.preventDefault(); scrollTo('locations') }}>Locations</a>
          </li>
          <li>
            <a href="#reservations" onClick={(e) => { e.preventDefault(); scrollTo('reservations') }}>Reservations</a>
          </li>
        </ul>

        <a
          href="#reservations"
          className="navbar-reserve"
          onClick={(e) => { e.preventDefault(); scrollTo('reservations') }}
        >
          Reserve Table
        </a>

        <button
          className="hamburger"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        <button
          className="hamburger"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
          style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}
        >
          <span style={{ transform: 'rotate(45deg) translate(4px, 4px)' }}></span>
          <span style={{ opacity: 0 }}></span>
          <span style={{ transform: 'rotate(-45deg) translate(4px, -4px)' }}></span>
        </button>
        <a href="#menu" onClick={(e) => { e.preventDefault(); scrollTo('menu') }}>Menu</a>
        <a href="#ambiance" onClick={(e) => { e.preventDefault(); scrollTo('ambiance') }}>About</a>
        <a href="#locations" onClick={(e) => { e.preventDefault(); scrollTo('locations') }}>Locations</a>
        <a href="#reservations" onClick={(e) => { e.preventDefault(); scrollTo('reservations') }}>Reservations</a>
      </div>
    </>
  )
}

export default Navbar
