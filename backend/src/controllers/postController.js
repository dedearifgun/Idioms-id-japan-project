const Post = require('../models/postModel');

// Normalize list input into trimmed string array
function normalizeList(val) {
  if (Array.isArray(val)) return val.map(v => String(v).trim()).filter(Boolean);
  if (typeof val === 'string') return [String(val).trim()].filter(Boolean);
  return [];
}

const listPosts = async (req, res, next) => {
  try {
    const items = await Post.find({ status: 'published' }).sort({ createdAt: -1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
};

// Admin-only: list all posts including drafts
const listAllPosts = async (req, res, next) => {
  try {
    const items = await Post.find().sort({ createdAt: -1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
};

const createPost = async (req, res, next) => {
  try {
    const { title, content, tags, status, meanings, examples, synonyms, extraWords } = req.body || {};
    if (!title || !content) {
      res.status(400);
      return res.json({ message: 'Title dan content wajib' });
    }
    const normalizedStatus = (String(status || 'published').toLowerCase());
    if (!['draft', 'published'].includes(normalizedStatus)) {
      res.status(400);
      return res.json({ message: 'Status tidak valid (draft/published)' });
    }
    const m = normalizeList(meanings);
    const ex = normalizeList(examples);
    const syn = normalizeList(synonyms);
    const extra = normalizeList(extraWords);
    if (normalizedStatus === 'published' && m.length && ex.length < 1) {
      res.status(400);
      return res.json({ message: 'Example minimal 1 jika Meaning diisi' });
    }
    const payload = {
      title,
      content,
      tags: Array.isArray(tags) ? tags : [],
      author: req.user?._id,
      status: normalizedStatus,
      publishedAt: normalizedStatus === 'published' ? new Date() : undefined,
      meanings: m,
      examples: ex,
      synonyms: syn,
      extraWords: extra,
    };
    const created = await Post.create(payload);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

// Admin-only: update post
const updatePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, content, tags, status, meanings, examples, synonyms, extraWords } = req.body || {};

    const doc = await Post.findById(id);
    if (!doc) return res.status(404).json({ message: 'Post tidak ditemukan' });

    if (title !== undefined) doc.title = String(title);
    if (content !== undefined) doc.content = String(content);
    if (tags !== undefined) doc.tags = Array.isArray(tags) ? tags : [];
    if (meanings !== undefined) doc.meanings = normalizeList(meanings);
    if (examples !== undefined) doc.examples = normalizeList(examples);
    if (synonyms !== undefined) doc.synonyms = normalizeList(synonyms);
    if (extraWords !== undefined) doc.extraWords = normalizeList(extraWords);
    if (status !== undefined) {
      const normalizedStatus = String(status).toLowerCase();
      if (!['draft', 'published'].includes(normalizedStatus)) {
        return res.status(400).json({ message: 'Status tidak valid (draft/published)' });
      }
      // Transition rules for publishedAt
      if (doc.status !== normalizedStatus) {
        if (normalizedStatus === 'published' && !doc.publishedAt) {
          doc.publishedAt = new Date();
        }
        if (normalizedStatus === 'draft') {
          // keep publishedAt as-is or clear; choose to clear so drafts are not considered published
          doc.publishedAt = undefined;
        }
      }
      doc.status = normalizedStatus;
    }

    // Validate required pairing only when post is published
    if (doc.status === 'published' && Array.isArray(doc.meanings) && doc.meanings.length > 0) {
      if (!Array.isArray(doc.examples) || doc.examples.length < 1) {
        return res.status(400).json({ message: 'Example minimal 1 jika Meaning diisi' });
      }
    }

    await doc.save();
    res.json(doc);
  } catch (err) {
    next(err);
  }
};

// Admin-only: get post by id
const getPostById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const doc = await Post.findById(id).lean();
    if (!doc) return res.status(404).json({ message: 'Post tidak ditemukan' });
    res.json(doc);
  } catch (err) {
    next(err);
  }
};

// Admin-only: delete post
const deletePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Post.findByIdAndDelete(id);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
};

module.exports = { listPosts, listAllPosts, createPost, updatePost, getPostById, deletePost };