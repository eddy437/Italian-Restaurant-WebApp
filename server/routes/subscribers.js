const express = require('express');
const router = express.Router();
const {
  subscribe,
  getAllSubscribers,
  deleteSubscriber,
} = require('../controllers/subscriberController');
const { protect } = require('../middleware/auth');
const { validateSubscriber } = require('../middleware/validation');

router.post('/', validateSubscriber, subscribe);
router.get('/', protect, getAllSubscribers);
router.delete('/:id', protect, deleteSubscriber);

module.exports = router;
