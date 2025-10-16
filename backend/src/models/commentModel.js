const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
  {
    post: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true },
    authorName: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    approved: { type: Boolean, default: true },
  },
  { timestamps: true }
);

commentSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Comment', commentSchema);