const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { listIdioms, searchIdioms, createIdiom } = require('../controllers/idiomController');

// Public endpoints
router.get('/', listIdioms);
router.get('/search', searchIdioms);

// Admin-only creation
router.post('/', protect, adminOnly, createIdiom);

module.exports = router;