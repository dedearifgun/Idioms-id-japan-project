const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/userModel');

// POST /api/auth/login
// { identifier, password } OR { email, password }
const login = async (req, res, next) => {
  try {
    const { email, identifier, password } = req.body || {};
    const loginId = (identifier || email || '').trim();
    if (!loginId || !password) {
      res.status(400);
      return res.json({ message: 'Identifier and password are required' });
    }

    const loginIdLower = loginId.toLowerCase();
    let user = await User.findOne({ email: loginIdLower }).lean();
    if (!user) {
      // fallback: match by name (case-insensitive) to support username-style login
      const escapeRegExp = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const safe = escapeRegExp(loginId);
      user = await User.findOne({ name: new RegExp(`^${safe}$`, 'i') }).lean();
    }
    if (!user || !user.passwordHash) {
      res.status(401);
      return res.json({ message: 'Invalid credentials' });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      res.status(401);
      return res.json({ message: 'Invalid credentials' });
    }

    const secret = process.env.JWT_SECRET || 'dev-secret';
    const token = jwt.sign(
      { id: user._id, role: user.role, email: user.email },
      secret,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { login };