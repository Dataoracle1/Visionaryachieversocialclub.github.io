const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  time: String,
  location: {
    type: String,
    required: true
  },
  eventType: {
    type: String,
    enum: ['meeting', 'workshop', 'gala', 'networking', 'other'],
    default: 'other'
  },
  capacity: Number,
  registeredMembers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member'
  }],
  status: {
    type: String,
    enum: ['upcoming', 'ongoing', 'completed', 'cancelled'],
    default: 'upcoming'
  },
  imageUrl: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Event', eventSchema);