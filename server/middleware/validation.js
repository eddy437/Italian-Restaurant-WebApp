const { body } = require('express-validator');

const validateLogin = [
  body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

const validateDish = [
  body('name').trim().notEmpty().withMessage('Dish name is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('category')
    .isIn([
      'caviar',
      'starters',
      'salads',
      'sandwiches',
      'soups',
      'small-plates',
      'pasta',
      'mains',
      'bar',
      'coffee',
      'desserts',
    ])
    .withMessage('Invalid category'),
  body('price')
    .isFloat({ min: 0 })
    .withMessage('Price must be a non-negative number'),
  body('tags').optional().isArray().withMessage('Tags must be an array'),
  body('featured').optional().isBoolean().withMessage('Featured must be a boolean'),
  body('available').optional().isBoolean().withMessage('Available must be a boolean'),
];

const validateBooking = [
  body('customerName').trim().notEmpty().withMessage('Customer name is required'),
  body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('phone').trim().notEmpty().withMessage('Phone number is required'),
  body('branch')
    .isIn(['Lahore', 'Islamabad'])
    .withMessage('Branch must be Lahore or Islamabad'),
  body('date').isISO8601().withMessage('Please provide a valid date'),
  body('time').trim().notEmpty().withMessage('Time is required'),
  body('guests')
    .isInt({ min: 1, max: 50 })
    .withMessage('Guests must be between 1 and 50'),
  body('specialRequests').optional().trim(),
];

const validateSubscriber = [
  body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
];

module.exports = { validateLogin, validateDish, validateBooking, validateSubscriber };
