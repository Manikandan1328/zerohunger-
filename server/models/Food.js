const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Food title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
      default: '',
    },
    category: {
      type: String,
      enum: ['cooked', 'raw', 'packaged', 'beverages', 'bakery', 'dairy', 'other'],
      default: 'other',
    },
    quantity: {
      type: String,
      required: [true, 'Quantity is required'],
      trim: true,
    },
    servings: {
      type: Number,
      default: 1,
      min: [1, 'Servings must be at least 1'],
    },
    expiryTime: {
      type: Date,
      required: [true, 'Expiry time is required'],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    donorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['available', 'requested', 'claimed', 'expired'],
      default: 'available',
    },
    image: {
      type: String,
      default: '',
    },
    allergens: {
      type: [String],
      default: [],
    },
    isVegetarian: {
      type: Boolean,
      default: false,
    },
    isVegan: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Auto-expire food items
foodSchema.pre('save', function (next) {
  if (this.expiryTime && new Date(this.expiryTime) < new Date()) {
    this.status = 'expired';
  }
  next();
});

// Index for search
foodSchema.index({ location: 'text', title: 'text', category: 1 });

module.exports = mongoose.model('Food', foodSchema);
