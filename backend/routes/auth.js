const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { verifyToken } = require('../middleware/auth');

const JWT_SECRET = process.env.JWT_SECRET || 'frolic_jwt_secret_key_2024';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

function generateToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }
    const user = new User({ name, email, phone, password, role: 'user' });
    const saved = await user.save();
    const userPayload = { id: saved._id, name: saved.name, email: saved.email, phone: saved.phone, role: saved.role, isActive: saved.isActive };
    const token = generateToken({ id: saved._id, email: saved.email, role: saved.role });
    res.status(201).json({ success: true, message: 'Account created successfully!', token, user: userPayload });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Admin hardcoded login
    if (email === 'admin@gmail.com' && password === 'admin@123') {
      const adminPayload = { _id: 'admin-001', name: 'Admin User', email: 'admin@gmail.com', phone: '9999999999', role: 'admin', isActive: true };
      const token = generateToken({ id: 'admin-001', email: 'admin@gmail.com', role: 'admin' });
      return res.json({ success: true, token, user: adminPayload });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || user.password !== password) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const userPayload = { id: user._id, name: user.name, email: user.email, phone: user.phone, role: user.role, isActive: user.isActive };
    const token = generateToken({ id: user._id, email: user.email, role: user.role });
    res.json({ success: true, token, user: userPayload });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/auth/me — verify token & return current user
router.get('/me', verifyToken, async (req, res) => {
  try {
    if (req.user.id === 'admin-001') {
      return res.json({ _id: 'admin-001', name: 'Admin User', email: 'admin@gmail.com', phone: '9999999999', role: 'admin', isActive: true });
    }
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ id: user._id, name: user.name, email: user.email, phone: user.phone, role: user.role, isActive: user.isActive });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
