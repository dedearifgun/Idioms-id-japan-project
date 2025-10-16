const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    meanings: [{ type: String, trim: true }],
    examples: [{ type: String, trim: true }],
    extraWords: [{ type: String, trim: true }],
    synonyms: [{ type: String, trim: true }],
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    tags: [{ type: String }],
    publishedAt: { type: Date },
  },
  { timestamps: true }
);

postSchema.index({ createdAt: -1 });
postSchema.index({ title: 'text', content: 'text' });

module.exports = mongoose.model('Post', postSchema);