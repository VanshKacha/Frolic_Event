const mongoose = require('mongoose');

const participantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  enrollmentNumber: { type: String, required: true },
  instituteName: { type: String, default: '' },
  city: { type: String, default: '' },
  groupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', required: true },
  isLeader: { type: Boolean, default: false },
});

module.exports = mongoose.model('Participant', participantSchema);
