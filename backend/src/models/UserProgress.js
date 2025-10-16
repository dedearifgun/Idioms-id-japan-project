const mongoose = require('mongoose');

const UserProgressSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    quizQuestion: { type: mongoose.Schema.Types.ObjectId, ref: 'QuizQuestion', required: true },
    selectedIndex: { type: Number },
    isCorrect: { type: Boolean, default: false },
    score: { type: Number, default: 0 },
    answeredAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

module.exports = mongoose.model('UserProgress', UserProgressSchema);