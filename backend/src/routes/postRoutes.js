const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { listPosts, listAllPosts, createPost, updatePost, getPostById, deletePost } = require('../controllers/postController');

router.get('/', listPosts);
router.post('/', protect, adminOnly, createPost);
router.get('/admin', protect, adminOnly, listAllPosts);
router.put('/:id', protect, adminOnly, updatePost);
router.get('/:id', protect, adminOnly, getPostById);
router.delete('/:id', protect, adminOnly, deletePost);

module.exports = router;