const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  instituteId: { type: mongoose.Schema.Types.ObjectId, ref: 'Institute', required: true },
  coordinatorId: { type: String, default: '' },
});

module.exports = mongoose.model('Department', departmentSchema);
