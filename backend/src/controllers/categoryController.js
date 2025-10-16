const mongoose = require('mongoose');
const Category = require('../models/categoryModel');
const offline = require('../utils/offlineStore');

const getCategories = async (req, res, next) => {
  try {
    const dbReady = mongoose.connection && mongoose.connection.readyState === 1 && !global.DB_OFFLINE;
    if (!dbReady) {
      return res.json(offline.getCategories());
    }
    const items = await Category.find().lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
};

const getCategoryById = async (req, res, next) => {
  try {
    const dbReady = mongoose.connection && mongoose.connection.readyState === 1 && !global.DB_OFFLINE;
    if (!dbReady) {
      const item = offline.getCategoryById(req.params.id);
      if (!item) return res.status(404).json({ message: 'Not Found' });
      return res.json(item);
    }
    const item = await Category.findById(req.params.id).lean();
    if (!item) return res.status(404).json({ message: 'Not Found' });
    res.json(item);
  } catch (err) {
    next(err);
  }
};

const createCategory = async (req, res, next) => {
  try {
    const created = await Category.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

module.exports = { getCategories, getCategoryById, createCategory };