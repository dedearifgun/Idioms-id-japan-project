const mongoose = require('mongoose');
const HomeSection = require('../models/homeSectionModel');
const offline = require('../utils/offlineStore');

async function ensureDefaults() {
  const dbReady = mongoose.connection && mongoose.connection.readyState === 1 && !global.DB_OFFLINE;
  if (!dbReady) return; // skip defaults on offline mode
  const count = await HomeSection.countDocuments();
  if (count === 0) {
    const docs = [];
    for (let i = 1; i <= 6; i += 1) {
      docs.push({ order: i, title: `Section ${i}`, content: '' });
    }
    await HomeSection.insertMany(docs);
  }
}

const listHomeSections = async (req, res, next) => {
  try {
    const dbReady = mongoose.connection && mongoose.connection.readyState === 1 && !global.DB_OFFLINE;
    if (!dbReady) {
      return res.json(offline.getHomeSections());
    }
    await ensureDefaults();
    const items = await HomeSection.find().sort({ order: 1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
};

const updateHomeSection = async (req, res, next) => {
  try {
    const { order } = req.params;
    const { title, content, active } = req.body || {};
    const o = parseInt(order, 10);
    const doc = await HomeSection.findOneAndUpdate(
      { order: o },
      {
        $set: {
          ...(title !== undefined ? { title } : {}),
          ...(content !== undefined ? { content } : {}),
          ...(active !== undefined ? { active } : {}),
        },
      },
      { new: true, upsert: true }
    ).lean();
    res.json(doc);
  } catch (err) {
    next(err);
  }
};

module.exports = { listHomeSections, updateHomeSection };