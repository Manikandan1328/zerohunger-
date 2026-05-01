const { validationResult } = require('express-validator');
const Food = require('../models/Food');
const User = require('../models/User');

// @desc    Add food donation
// @route   POST /api/food
// @access  Private (donor)
const addFood = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const food = await Food.create({
      ...req.body,
      donorId: req.user._id,
    });

    // Increment donor's donation count
    await User.findByIdAndUpdate(req.user._id, { $inc: { donationsCount: 1 } });

    await food.populate('donorId', 'name email location phone');

    res.status(201).json({ success: true, message: 'Food donation added successfully', food });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error while adding food' });
  }
};

// @desc    Get all available food
// @route   GET /api/food
// @access  Public
const getFood = async (req, res) => {
  try {
    const { location, category, status, search, page = 1, limit = 12 } = req.query;

    const query = {};

    // Filter by status (default: available)
    query.status = status || 'available';

    // Filter expired items
    query.expiryTime = { $gt: new Date() };

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Food.countDocuments(query);

    const foods = await Food.find(query)
      .populate('donorId', 'name email location phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      success: true,
      count: foods.length,
      total,
      pages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      foods,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error while fetching food' });
  }
};

// @desc    Get single food item
// @route   GET /api/food/:id
// @access  Public
const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id).populate(
      'donorId',
      'name email location phone'
    );

    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found' });
    }

    res.json({ success: true, food });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Delete food item
// @route   DELETE /api/food/:id
// @access  Private (owner or admin)
const deleteFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found' });
    }

    // Check ownership
    if (food.donorId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this item' });
    }

    await food.deleteOne();

    res.json({ success: true, message: 'Food item deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get my food donations
// @route   GET /api/food/my/donations
// @access  Private
const getMyDonations = async (req, res) => {
  try {
    const foods = await Food.find({ donorId: req.user._id })
      .sort({ createdAt: -1 });

    res.json({ success: true, count: foods.length, foods });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { addFood, getFood, getFoodById, deleteFood, getMyDonations };
