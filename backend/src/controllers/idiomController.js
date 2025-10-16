const mongoose = require('mongoose');
const Idiom = require('../models/idiomModel');
const offline = require('../utils/offlineStore');

const listIdioms = async (req, res, next) => {
  try {
    const dbReady = mongoose.connection && mongoose.connection.readyState === 1 && !global.DB_OFFLINE;
    if (!dbReady) {
      return res.json(offline.getIdioms());
    }
    const items = await Idiom.find().populate('category').lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
};

const searchIdioms = async (req, res, next) => {
  try {
    const { q = '', category, difficulty, sort = 'popularity' } = req.query;
    const dbReady = mongoose.connection && mongoose.connection.readyState === 1 && !global.DB_OFFLINE;
    if (!dbReady) {
      const items = offline.searchIdioms(q, { category, difficulty, sort });
      return res.json(items);
    }

    const filter = {};
    if (q) filter.title = new RegExp(q, 'i');
    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;

    const sortMap = {
      popularity: { popularity: -1 },
      title: { title: 1 },
      difficulty: { difficulty: 1 },
    };

    const items = await Idiom.find(filter).sort(sortMap[sort] || {}).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
};

const createIdiom = async (req, res, next) => {
  try {
    const created = await Idiom.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

module.exports = { listIdioms, searchIdioms, createIdiom };