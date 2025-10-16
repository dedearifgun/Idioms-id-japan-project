const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { listComments, createComment, deleteComment } = require('../controllers/commentController');

router.get('/', protect, adminOnly, listComments);
router.post('/', createComment);
router.delete('/:id', protect, adminOnly, deleteComment);

module.exports = router;