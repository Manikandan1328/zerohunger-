const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { addFood, getFood, getFoodById, deleteFood, getMyDonations } = require('../controllers/foodController');
const { protect } = require('../middleware/auth');

router.get('/', getFood);
router.get('/my/donations', protect, getMyDonations);
router.get('/:id', getFoodById);

router.post(
  '/',
  protect,
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('quantity').trim().notEmpty().withMessage('Quantity is required'),
    body('expiryTime').isISO8601().withMessage('Valid expiry time is required'),
    body('location').trim().notEmpty().withMessage('Location is required'),
    body('category')
      .optional()
      .isIn(['cooked', 'raw', 'packaged', 'beverages', 'bakery', 'dairy', 'other'])
      .withMessage('Invalid category'),
  ],
  addFood
);

router.delete('/:id', protect, deleteFood);

module.exports = router;
