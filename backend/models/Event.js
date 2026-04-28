const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  name: { type: String, required: true },
  tagline: { type: String, default: '' },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  departmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
  instituteName: { type: String, default: '' },
  departmentName: { type: String, default: '' },
  fees: { type: Number, default: 0 },
  prize: { type: String, default: '' },
  minParticipants: { type: Number, default: 1 },
  maxParticipants: { type: Number, default: 4 },
  location: { type: String, default: '' },
  maxGroups: { type: Number, default: 50 },
  eventDate: { type: String, required: true },
  status: { type: String, enum: ['upcoming', 'live', 'completed'], default: 'upcoming' },
  coordinatorId: { type: String, default: '' },
});

module.exports = mongoose.model('Event', eventSchema);
