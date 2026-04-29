const { validationResult } = require('express-validator');
const mongoose = require('mongoose');
const Subscriber = require('../models/Subscriber');

const subscribe = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { email } = req.body;

    const existing = await Subscriber.findOne({ email: String(email) });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Email is already subscribed' });
    }

    const subscriber = await Subscriber.create({ email });

    res.status(201).json({
      success: true,
      message: 'Successfully subscribed to the newsletter',
      data: { email: subscriber.email, subscribedAt: subscriber.subscribedAt },
    });
  } catch (err) {
    next(err);
  }
};

const getAllSubscribers = async (req, res, next) => {
  try {
    const subscribers = await Subscriber.find().sort({ subscribedAt: -1 });
    res.json({ success: true, count: subscribers.length, data: subscribers });
  } catch (err) {
    next(err);
  }
};

const deleteSubscriber = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid subscriber ID' });
    }
    const subscriber = await Subscriber.findByIdAndDelete(req.params.id);
    if (!subscriber) {
      return res.status(404).json({ success: false, message: 'Subscriber not found' });
    }
    res.json({ success: true, message: 'Subscriber removed successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { subscribe, getAllSubscribers, deleteSubscriber };
