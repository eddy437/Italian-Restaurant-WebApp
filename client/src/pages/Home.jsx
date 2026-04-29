import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Ticker from '../components/Ticker'
import MenuSection from '../components/MenuSection'
import Ambiance from '../components/Ambiance'
import Locations from '../components/Locations'
import Reservation from '../components/Reservation'
import Footer from '../components/Footer'
import { CATEGORIES } from '../context/MenuContext'

const Home = () => (
  <div>
    <Navbar />
    <Hero />
    <Ticker />

    <div id="menu">
      {CATEGORIES.map((category) => (
        <MenuSection key={category} category={category} />
      ))}
    </div>

    <Ambiance />
    <Locations />
    <Reservation />
    <Footer />

    <a
      href="https://wa.me/920000000000"
      className="whatsapp-btn"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <i className="fab fa-whatsapp"></i>
    </a>
  </div>
)

export default Home
