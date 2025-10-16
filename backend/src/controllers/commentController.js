const Comment = require('../models/commentModel');

const listComments = async (req, res, next) => {
  try {
    const items = await Comment.find().sort({ createdAt: -1 }).populate('post').lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
};

const createComment = async (req, res, next) => {
  try {
    const { postId, authorName, content } = req.body || {};
    if (!postId || !authorName || !content) {
      res.status(400);
      return res.json({ message: 'postId, authorName, dan content wajib' });
    }
    const created = await Comment.create({ post: postId, authorName, content, approved: true });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

const deleteComment = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Comment.findByIdAndDelete(id);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
};

module.exports = { listComments, createComment, deleteComment };