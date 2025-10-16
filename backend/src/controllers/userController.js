const User = require('../models/userModel');
const bcrypt = require('bcryptjs');

const listUsers = async (req, res, next) => {
  try {
    const items = await User.find().select('-passwordHash').lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, email, password, role } = req.body || {};
    const u = await User.findById(id);
    if (!u) return res.status(404).json({ message: 'User not found' });

    if (name !== undefined) u.name = String(name).trim();
    if (email !== undefined) u.email = String(email).trim().toLowerCase();
    if (role !== undefined) {
      const r = String(role).toLowerCase();
      if (!['user', 'admin'].includes(r)) return res.status(400).json({ message: 'Invalid role' });
      u.role = r;
    }
    if (password) {
      if (String(password).length < 6) return res.status(400).json({ message: 'Password minimal 6 karakter' });
      u.passwordHash = await bcrypt.hash(String(password), 10);
    }

    await u.save();
    const { passwordHash, ...safe } = u.toObject();
    res.json(safe);
  } catch (err) {
    // Handle duplicate email
    if (err && err.code === 11000) {
      return res.status(400).json({ message: 'Email telah digunakan' });
    }
    next(err);
  }
};

module.exports = { listUsers, deleteUser, updateUser };