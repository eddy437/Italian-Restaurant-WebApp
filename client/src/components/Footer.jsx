import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

const Footer = () => {
  const [email, setEmail] = useState('')
  const [subStatus, setSubStatus] = useState('')

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSubscribe = async (e) => {
    e.preventDefault()
    if (!email.trim()) return

    try {
      await api.post('/subscribers', { email })
      setSubStatus('success')
      setEmail('')
    } catch (err) {
      setSubStatus('error')
    }
    setTimeout(() => setSubStatus(''), 4000)
  }

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">FUOCO</div>
          <p>
            Bringing the warmth and authenticity of Italian fire-cooking to
            Pakistan. Two locations, one passion — extraordinary food.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <a href="#hero" onClick={(e) => { e.preventDefault(); scrollTo('hero') }}>Home</a>
            </li>
            <li>
              <a href="#menu" onClick={(e) => { e.preventDefault(); scrollTo('menu') }}>Menu</a>
            </li>
            <li>
              <a href="#reservations" onClick={(e) => { e.preventDefault(); scrollTo('reservations') }}>
                Reservations
              </a>
            </li>
            <li>
              <a href="#ambiance" onClick={(e) => { e.preventDefault(); scrollTo('ambiance') }}>About</a>
            </li>
            <li>
              <Link to="/admin/login">Admin</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Locations</h4>
          <ul>
            <li>
              <a href="#locations" onClick={(e) => { e.preventDefault(); scrollTo('locations') }}>
                Lahore – Gulberg II
              </a>
            </li>
            <li>
              <a href="#locations" onClick={(e) => { e.preventDefault(); scrollTo('locations') }}>
                Islamabad – F-6 Markaz
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Newsletter</h4>
          <p style={{ fontSize: '0.82rem', color: 'rgba(253,248,239,0.55)', lineHeight: '1.6' }}>
            Get exclusive offers and menu updates.
          </p>
          <form onSubmit={handleSubscribe} className="newsletter-input-group">
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Join</button>
          </form>
          {subStatus === 'success' && (
            <p style={{ color: '#2e9e5b', fontSize: '0.78rem', marginTop: '0.5rem' }}>
              Subscribed successfully!
            </p>
          )}
          {subStatus === 'error' && (
            <p style={{ color: '#c94040', fontSize: '0.78rem', marginTop: '0.5rem' }}>
              Already subscribed or an error occurred.
            </p>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Name Restaurants. All rights reserved.</p>
        <p>Crafted with passion in Pakistan</p>
      </div>
    </footer>
  )
}

export default Footer
