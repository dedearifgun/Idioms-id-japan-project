const mongoose = require('mongoose');

const IdiomSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    meaning: { type: String, required: true },
    examples: [{ type: String }],
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'] },
    popularity: { type: Number, default: 0 },
    tags: [{ type: String }],
    origin: { type: String },
    synonyms: [{ type: String }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Idiom', IdiomSchema);