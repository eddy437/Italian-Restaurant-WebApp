const { validationResult } = require('express-validator');
const mongoose = require('mongoose');
const Booking = require('../models/Booking');

const ALLOWED_BRANCHES = ['Lahore', 'Islamabad'];
const ALLOWED_STATUSES = ['pending', 'confirmed', 'completed'];

const createBooking = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { customerName, email, phone, branch, date, time, guests, specialRequests } = req.body;

    const booking = await Booking.create({
      customerName,
      email,
      phone,
      branch,
      date: new Date(date),
      time,
      guests: parseInt(guests, 10),
      specialRequests: specialRequests || '',
    });

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: booking,
    });
  } catch (err) {
    next(err);
  }
};

const getAllBookings = async (req, res, next) => {
  try {
    const filter = {};
    const branch = String(req.query.branch || '');
    const status = String(req.query.status || '');
    if (branch && ALLOWED_BRANCHES.includes(branch)) filter.branch = branch;
    if (status && ALLOWED_STATUSES.includes(status)) filter.status = status;
    if (req.query.date) {
      const start = new Date(String(req.query.date));
      start.setHours(0, 0, 0, 0);
      const end = new Date(String(req.query.date));
      end.setHours(23, 59, 59, 999);
      filter.date = { $gte: start, $lte: end };
    }

    const bookings = await Booking.find(filter).sort({ date: -1, createdAt: -1 });
    res.json({ success: true, count: bookings.length, data: bookings });
  } catch (err) {
    next(err);
  }
};

const getBookingById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid booking ID' });
    }
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    res.json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
};

const updateBooking = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid booking ID' });
    }
    const allowedUpdates = ['status', 'customerName', 'email', 'phone', 'branch', 'date', 'time', 'guests', 'specialRequests'];
    const updates = {};
    allowedUpdates.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const booking = await Booking.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    res.json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
};

const deleteBooking = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid booking ID' });
    }
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    res.json({ success: true, message: 'Booking deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { createBooking, getAllBookings, getBookingById, updateBooking, deleteBooking };
