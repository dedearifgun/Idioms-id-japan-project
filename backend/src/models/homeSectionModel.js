const mongoose = require('mongoose');

const homeSectionSchema = new mongoose.Schema(
  {
    order: { type: Number, required: true, min: 1 },
    title: { type: String, default: '' },
    content: { type: String, default: '' },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

homeSectionSchema.index({ order: 1 }, { unique: true });

module.exports = mongoose.model('HomeSection', homeSectionSchema);