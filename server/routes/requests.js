const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  createRequest,
  acceptRequest,
  rejectRequest,
  getMyRequests,
  getIncomingRequests,
} = require('../controllers/requestController');
const { protect } = require('../middleware/auth');

router.post(
  '/',
  protect,
  [body('foodId').notEmpty().withMessage('Food ID is required')],
  createRequest
);

router.get('/my', protect, getMyRequests);
router.get('/incoming', protect, getIncomingRequests);
router.put('/:id/accept', protect, acceptRequest);
router.put('/:id/reject', protect, rejectRequest);

module.exports = router;
