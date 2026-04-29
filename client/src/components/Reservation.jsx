import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { createBooking } from '../services/bookingService'

const TIME_SLOTS = [
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00',
  '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00',
]

const ALERT_BASE_STYLE = {
  maxWidth: '720px',
  margin: '0 auto 1.5rem',
  padding: '1rem 1.5rem',
  textAlign: 'center',
  fontSize: '0.9rem',
}

const Reservation = () => {
  const [success, setSuccess] = useState(false)
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()

  const onSubmit = async (data) => {
    setServerError('')
    try {
      await createBooking(data)
      setSuccess(true)
      reset()
      setTimeout(() => setSuccess(false), 6000)
    } catch (err) {
      setServerError(
        err.response?.data?.message || 'Failed to submit reservation. Please try again.'
      )
    }
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <section className="reservation-section" id="reservations">
      <div className="section-header">
        <p className="section-tag">Book a Table</p>
        <h2 className="section-title">Make a Reservation</h2>
        <div className="section-divider"></div>
      </div>

      {success && (
        <div
          style={{
            ...ALERT_BASE_STYLE,
            background: 'rgba(46, 158, 91, 0.08)',
            border: '1px solid rgba(46, 158, 91, 0.3)',
            color: '#1e7a45',
          }}
        >
          Your reservation has been received! We will confirm shortly.
        </div>
      )}

      {serverError && (
        <div
          style={{
            ...ALERT_BASE_STYLE,
            background: 'rgba(201, 64, 64, 0.08)',
            border: '1px solid rgba(201, 64, 64, 0.3)',
            color: '#c94040',
          }}
        >
          {serverError}
        </div>
      )}

      <form className="reservation-form" onSubmit={handleSubmit(onSubmit)}>
        <div className="form-grid">
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              placeholder="Your name"
              {...register('customerName', { required: 'Name is required' })}
            />
            {errors.customerName && (
              <span style={{ color: '#c94040', fontSize: '0.75rem' }}>
                {errors.customerName.message}
              </span>
            )}
          </div>

          <div className="form-group">
            <label>Email Address *</label>
            <input
              type="email"
              placeholder="your@email.com"
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email address' },
              })}
            />
            {errors.email && (
              <span style={{ color: '#c94040', fontSize: '0.75rem' }}>
                {errors.email.message}
              </span>
            )}
          </div>

          <div className="form-group">
            <label>Phone Number *</label>
            <input
              type="tel"
              placeholder="+92 300 0000000"
              {...register('phone', { required: 'Phone number is required' })}
            />
            {errors.phone && (
              <span style={{ color: '#c94040', fontSize: '0.75rem' }}>
                {errors.phone.message}
              </span>
            )}
          </div>

          <div className="form-group">
            <label>Branch *</label>
            <select {...register('branch', { required: 'Please select a branch' })}>
              <option value="">Select Location</option>
              <option value="Lahore">Lahore – Gulberg II</option>
              <option value="Islamabad">Islamabad – F-6 Markaz</option>
            </select>
            {errors.branch && (
              <span style={{ color: '#c94040', fontSize: '0.75rem' }}>
                {errors.branch.message}
              </span>
            )}
          </div>

          <div className="form-group">
            <label>Date *</label>
            <input
              type="date"
              min={today}
              {...register('date', { required: 'Date is required' })}
            />
            {errors.date && (
              <span style={{ color: '#c94040', fontSize: '0.75rem' }}>
                {errors.date.message}
              </span>
            )}
          </div>

          <div className="form-group">
            <label>Time *</label>
            <select {...register('time', { required: 'Time is required' })}>
              <option value="">Select Time</option>
              {TIME_SLOTS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            {errors.time && (
              <span style={{ color: '#c94040', fontSize: '0.75rem' }}>
                {errors.time.message}
              </span>
            )}
          </div>

          <div className="form-group">
            <label>Number of Guests *</label>
            <select {...register('guests', { required: 'Please select number of guests' })}>
              <option value="">Select guests</option>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
              <option value="10+">10+ Guests (Private Event)</option>
            </select>
            {errors.guests && (
              <span style={{ color: '#c94040', fontSize: '0.75rem' }}>
                {errors.guests.message}
              </span>
            )}
          </div>

          <div className="form-group full-width">
            <label>Special Requests</label>
            <textarea
              placeholder="Dietary requirements, occasion details, seating preferences..."
              rows={4}
              {...register('specialRequests')}
            />
          </div>
        </div>

        <button type="submit" className="submit-btn" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Confirm Reservation'}
        </button>
      </form>
    </section>
  )
}

export default Reservation
