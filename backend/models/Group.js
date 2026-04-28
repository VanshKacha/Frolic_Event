const mongoose = require('mongoose');

const groupSchema = new mongoose.Schema({
  name: { type: String, required: true },
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  eventName: { type: String, default: '' },
  isPaymentDone: { type: Boolean, default: false },
  isPresent: { type: Boolean, default: false },
  leaderId: { type: String, default: '' },
  participantCount: { type: Number, default: 0 },
  createdAt: { type: String, default: () => new Date().toISOString() },
});

module.exports = mongoose.model('Group', groupSchema);
