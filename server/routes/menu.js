const express = require('express');
const router = express.Router();
const {
  createDish,
  getAllDishes,
  getDishById,
  updateDish,
  deleteDish,
} = require('../controllers/menuController');
const { protect } = require('../middleware/auth');
const { uploadSingle } = require('../middleware/upload');
const { validateDish } = require('../middleware/validation');

router.get('/', getAllDishes);
router.get('/:id', getDishById);
router.post('/', protect, uploadSingle, validateDish, createDish);
router.put('/:id', protect, uploadSingle, updateDish);
router.delete('/:id', protect, deleteDish);

module.exports = router;
