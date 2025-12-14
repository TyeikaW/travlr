const mongoose = require('mongoose');
const User = mongoose.model('users');

/**
 * POST /api/register
 * Creates a new user and returns a JWT token
 */
const register = async (req, res) => {
  try {
    console.log('🔐 REGISTER BODY:', req.body);

    const { name, email, password } = req.body || {};

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'All fields required',
        required: ['name', 'email', 'password'],
        received: req.body || {}
      });
    }

    // Ensure JWT secret exists
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: 'JWT_SECRET is missing. Check your .env file.'
      });
    }

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim().toLowerCase();

    // Check for existing user
    const existing = await User.findOne({ email: cleanEmail }).exec();
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    // Create user (do NOT set temp hash/salt)
    const user = new User({
      name: cleanName,
      email: cleanEmail
    });

    user.setPassword(password);
    await user.save();

    const token = user.generateJWT();
    return res.status(201).json({ token });
  } catch (err) {
    console.log('❌ REGISTER ERROR:', err);

    // Duplicate key (race condition safety)
    if (err && err.code === 11000) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    return res.status(500).json({
      message: 'Registration failed',
      error: err.message,
      stack: err.stack
    });
  }
};

/**
 * POST /api/login
 * Validates user credentials and returns a JWT token
 */
const login = async (req, res) => {
  try {
    console.log('🔐 LOGIN BODY:', req.body);

    const { email, password } = req.body || {};

    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({
        message: 'All fields required',
        required: ['email', 'password'],
        received: req.body || {}
      });
    }

    // Ensure JWT secret exists
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: 'JWT_SECRET is missing. Check your .env file.'
      });
    }

    const cleanEmail = String(email).trim().toLowerCase();

    // Find user
    const user = await User.findOne({ email: cleanEmail }).exec();

    // Invalid credentials (do NOT reveal which part failed)
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Validate password (relies on your user.js model method)
    const ok = user.validPassword(password);
    if (!ok) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = user.generateJWT();
    return res.status(200).json({ token });
  } catch (err) {
    console.log('❌ LOGIN ERROR:', err);

    return res.status(500).json({
      message: 'Login failed',
      error: err.message,
      stack: err.stack
    });
  }
};

module.exports = { register, login };
