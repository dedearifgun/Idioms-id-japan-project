const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { listHomeSections, updateHomeSection } = require('../controllers/homeSectionController');

// Public: list home sections
router.get('/', listHomeSections);

// Admin: update specific section by order number (1..6)
router.put('/:order', protect, adminOnly, updateHomeSection);

module.exports = router;