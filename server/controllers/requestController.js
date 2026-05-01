const { validationResult } = require('express-validator');
const Request = require('../models/Request');
const Food = require('../models/Food');
const User = require('../models/User');

// @desc    Create food request
// @route   POST /api/request
// @access  Private
const createRequest = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const { foodId, message, pickupTime } = req.body;

    const food = await Food.findById(foodId);
    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found' });
    }

    if (food.status !== 'available') {
      return res.status(400).json({ success: false, message: 'This food item is no longer available' });
    }

    // Check if user already requested this food
    const existingRequest = await Request.findOne({
      foodId,
      receiverId: req.user._id,
      status: { $in: ['pending', 'accepted'] },
    });

    if (existingRequest) {
      return res.status(400).json({ success: false, message: 'You have already requested this food item' });
    }

    const request = await Request.create({
      foodId,
      receiverId: req.user._id,
      donorId: food.donorId,
      message,
      pickupTime,
    });

    // Update food status to requested
    await Food.findByIdAndUpdate(foodId, { status: 'requested' });

    // Increment receiver's request count
    await User.findByIdAndUpdate(req.user._id, { $inc: { requestsCount: 1 } });

    await request.populate([
      { path: 'foodId', select: 'title quantity location expiryTime' },
      { path: 'receiverId', select: 'name email phone' },
      { path: 'donorId', select: 'name email phone' },
    ]);

    res.status(201).json({ success: true, message: 'Food request submitted successfully', request });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error while creating request' });
  }
};

// @desc    Accept food request
// @route   PUT /api/request/:id/accept
// @access  Private (donor)
const acceptRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    if (request.donorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ success: false, message: 'Request is no longer pending' });
    }

    request.status = 'accepted';
    await request.save();

    // Update food status to claimed
    await Food.findByIdAndUpdate(request.foodId, { status: 'claimed' });

    // Reject all other pending requests for this food
    await Request.updateMany(
      { foodId: request.foodId, _id: { $ne: request._id }, status: 'pending' },
      { status: 'rejected' }
    );

    await request.populate([
      { path: 'foodId', select: 'title quantity location' },
      { path: 'receiverId', select: 'name email phone' },
    ]);

    res.json({ success: true, message: 'Request accepted successfully', request });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Reject food request
// @route   PUT /api/request/:id/reject
// @access  Private (donor)
const rejectRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    if (request.donorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ success: false, message: 'Request is no longer pending' });
    }

    request.status = 'rejected';
    await request.save();

    // Revert food status to available
    await Food.findByIdAndUpdate(request.foodId, { status: 'available' });

    res.json({ success: true, message: 'Request rejected', request });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get my requests (as receiver)
// @route   GET /api/request/my
// @access  Private
const getMyRequests = async (req, res) => {
  try {
    const requests = await Request.find({ receiverId: req.user._id })
      .populate('foodId', 'title quantity location expiryTime image category')
      .populate('donorId', 'name email phone location')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: requests.length, requests });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get incoming requests (as donor)
// @route   GET /api/request/incoming
// @access  Private
const getIncomingRequests = async (req, res) => {
  try {
    const requests = await Request.find({ donorId: req.user._id })
      .populate('foodId', 'title quantity location expiryTime image category')
      .populate('receiverId', 'name email phone location')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: requests.length, requests });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { createRequest, acceptRequest, rejectRequest, getMyRequests, getIncomingRequests };
