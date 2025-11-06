const mongoose = require('mongoose');

const PlacementSchema = new mongoose.Schema({
  company: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  role: {
    type: String,
    required: true
  },
  package: {
    type: String,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Placement', PlacementSchema);