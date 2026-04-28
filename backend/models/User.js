const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, default: '' },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'coordinator', 'user'], default: 'user' },
  isActive: { type: Boolean, default: true },
});

module.exports = mongoose.model('User', userSchema);
