const mongoose = require('mongoose');

const instituteSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  coordinatorId: { type: String, default: '' },
  createdAt: { type: String, default: () => new Date().toISOString() },
});

module.exports = mongoose.model('Institute', instituteSchema);
