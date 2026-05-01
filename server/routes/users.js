const express = require('express');
const router = express.Router();
const { getUsers, getUserById, updateProfile, getDashboard } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, authorize('admin'), getUsers);
router.get('/dashboard', protect, getDashboard);
router.put('/profile', protect, updateProfile);
router.get('/:id', getUserById);

module.exports = router;
