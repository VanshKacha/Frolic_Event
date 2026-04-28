const express = require('express');
const router = express.Router();
const Participant = require('../models/Participant');
const { verifyToken, adminOnly } = require('../middleware/auth');

// GET all — public
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.eventId) filter.eventId = req.query.eventId;
    if (req.query.instituteId) filter.instituteId = req.query.instituteId;
    if (req.query.groupId) filter.groupId = req.query.groupId;
    if (req.query.email) filter.email = req.query.email.toLowerCase();
    if (req.query.status) filter.status = req.query.status;
    const docs = await Participant.find(filter);
    res.json(docs);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// GET single — public
router.get('/:id', async (req, res) => {
  try {
    const doc = await Participant.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: 'Not found' });
    res.json(doc);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// POST — requires login
router.post('/', verifyToken, async (req, res) => {
  try {
    const doc = new Participant(req.body);
    const saved = await doc.save();
    res.status(201).json(saved);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

// PUT — requires login
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const updated = await Participant.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.json(updated);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

// DELETE — admin only
router.delete('/:id', verifyToken, adminOnly, async (req, res) => {
  try {
    const deleted = await Participant.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
