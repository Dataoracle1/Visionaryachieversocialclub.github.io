const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: true
  },
  profession: {
    type: String,
    required: true
  },
  company: String,
  dateOfBirth: Date,
  address: String,
  membershipStatus: {
    type: String,
    enum: ['pending', 'active', 'inactive', 'suspended'],
    default: 'pending'
  },
  membershipType: {
    type: String,
    enum: ['student', 'professional'],
    required: true
  },
  joinDate: {
    type: Date,
    default: Date.now
  },
  paymentStatus: {
    type: String,
    enum: ['unpaid', 'paid', 'partial'],
    default: 'unpaid'
  },
  amountPaid: {
    type: Number,
    default: 0
  },
  profileImage: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Member', memberSchema);