const Food = require('../models/Food');
const User = require('../models/User');
const Request = require('../models/Request');

// @desc    Get platform impact stats
// @route   GET /api/stats
// @access  Public
const getStats = async (req, res) => {
  try {
    const totalDonors = await User.countDocuments({ role: 'donor' });
    const totalReceivers = await User.countDocuments({ role: 'receiver' });
    const totalVolunteers = await User.countDocuments({ role: 'volunteer' });
    const totalUsers = await User.countDocuments();

    const totalFoodItems = await Food.countDocuments();
    const availableFood = await Food.countDocuments({ status: 'available' });
    const claimedFood = await Food.countDocuments({ status: 'claimed' });

    const totalRequests = await Request.countDocuments();
    const acceptedRequests = await Request.countDocuments({ status: 'accepted' });

    // Estimate meals saved (each claimed food = avg 4 servings)
    const mealsSaved = claimedFood * 4;

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalDonors,
        totalReceivers,
        totalVolunteers,
        totalFoodItems,
        availableFood,
        claimedFood,
        totalRequests,
        acceptedRequests,
        mealsSaved,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getStats };
