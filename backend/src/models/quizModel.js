const mongoose = require('mongoose');

const QuizQuestionSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    options: { type: [String], validate: v => Array.isArray(v) && v.length >= 2 },
    correctIndex: { type: Number, required: true },
    explanation: { type: String },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'easy' },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    idiom: { type: mongoose.Schema.Types.ObjectId, ref: 'Idiom' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('QuizQuestion', QuizQuestionSchema);