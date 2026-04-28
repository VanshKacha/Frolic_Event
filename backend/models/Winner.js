const mongoose = require('mongoose');

const winnerSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  eventName: { type: String, default: '' },
  groupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', required: true },
  groupName: { type: String, default: '' },
  position: { type: Number, enum: [1, 2, 3], required: true },
  prize: { type: String, default: '' },
});

module.exports = mongoose.model('Winner', winnerSchema);
