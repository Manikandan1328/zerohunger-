const User = require('../models/User');
const Food = require('../models/Food');
const Request = require('../models/Request');

// @desc    Get all users (admin)
// @route   GET /api/users
// @access  Private/Admin
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ success: true, count: users.length, users });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get user profile
// @route   GET /api/users/:id
// @access  Public
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res) => {
  try {
    const { name, location, phone, avatar } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, location, phone, avatar },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ success: true, message: 'Profile updated successfully', user });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get dashboard stats for current user
// @route   GET /api/users/dashboard
// @access  Private
const getDashboard = async (req, res) => {
  try {
    const userId = req.user._id;
    const role = req.user.role;

    let stats = {};

    if (role === 'donor') {
      const totalDonations = await Food.countDocuments({ donorId: userId });
      const activeDonations = await Food.countDocuments({ donorId: userId, status: 'available' });
      const claimedDonations = await Food.countDocuments({ donorId: userId, status: 'claimed' });
      const pendingRequests = await Request.countDocuments({ donorId: userId, status: 'pending' });
      const recentDonations = await Food.find({ donorId: userId })
        .sort({ createdAt: -1 })
        .limit(5);

      stats = { totalDonations, activeDonations, claimedDonations, pendingRequests, recentDonations };
    } else if (role === 'receiver') {
      const totalRequests = await Request.countDocuments({ receiverId: userId });
      const acceptedRequests = await Request.countDocuments({ receiverId: userId, status: 'accepted' });
      const pendingRequests = await Request.countDocuments({ receiverId: userId, status: 'pending' });
      const recentRequests = await Request.find({ receiverId: userId })
        .populate('foodId', 'title quantity location')
        .sort({ createdAt: -1 })
        .limit(5);

      stats = { totalRequests, acceptedRequests, pendingRequests, recentRequests };
    } else if (role === 'volunteer') {
      const availableFood = await Food.countDocuments({ status: 'available' });
      const recentFood = await Food.find({ status: 'available' })
        .populate('donorId', 'name location')
        .sort({ createdAt: -1 })
        .limit(5);

      stats = { availableFood, recentFood };
    }

    res.json({ success: true, stats });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getUsers, getUserById, updateProfile, getDashboard };
