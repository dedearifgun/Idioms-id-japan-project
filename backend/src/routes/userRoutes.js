const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { listUsers, deleteUser, updateUser } = require('../controllers/userController');

router.get('/', protect, adminOnly, listUsers);
router.delete('/:id', protect, adminOnly, deleteUser);
router.put('/:id', protect, adminOnly, updateUser);

module.exports = router;