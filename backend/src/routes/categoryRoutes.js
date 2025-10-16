const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { getCategories, getCategoryById, createCategory } = require('../controllers/categoryController');

// Public category read endpoints
router.get('/', getCategories);
router.get('/:id', getCategoryById);

// Admin-only category creation
router.post('/', protect, adminOnly, createCategory);

module.exports = router;