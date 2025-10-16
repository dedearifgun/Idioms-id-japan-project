const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String },
    icon: { type: String },
    color: { type: String },
    idiomCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Category', CategorySchema);