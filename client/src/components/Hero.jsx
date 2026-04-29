import React from 'react'

const Hero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <p className="hero-subtitle">Authentic Italian Cuisine</p>
        <h1 className="hero-title">NAME</h1>
        <p className="hero-tagline">Where Fire Meets Flavour</p>
        <p className="hero-description">
          Where tradition meets innovation. Experience the art of fine dining with
          hand-crafted dishes inspired by the rich culinary heritage of Italy.
        </p>
        <a
          href="#reservations"
          className="hero-cta"
          onClick={(e) => { e.preventDefault(); scrollTo('reservations') }}
        >
          Reserve Your Table
        </a>
      </div>
    </section>
  )
}

export default Hero
