const fs = require('fs');
const path = require('path');
const { validationResult } = require('express-validator');
const mongoose = require('mongoose');
const Dish = require('../models/Dish');

const ALLOWED_CATEGORIES = ['caviar', 'starters', 'salads', 'sandwiches', 'soups', 'small-plates', 'pasta', 'risotto', 'mains', 'bar', 'coffee', 'desserts'];

const deleteImageFile = (imagePath) => {
  if (!imagePath) return;
  // Use only the basename to guarantee no path traversal
  const filename = path.basename(imagePath);
  if (!filename || filename === '.') return;
  const resolved = path.join(__dirname, '..', 'uploads', filename);
  if (fs.existsSync(resolved)) {
    fs.unlink(resolved, (err) => {
      if (err) console.error(`Failed to delete image: ${err.message}`);
    });
  }
};

const createDish = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      if (req.file) deleteImageFile(`uploads/${req.file.filename}`);
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, description, category, price, tags, featured, available } = req.body;
    const image = req.file ? `uploads/${req.file.filename}` : null;

    const dish = await Dish.create({
      name,
      description,
      category,
      price: parseFloat(price),
      tags: tags ? (Array.isArray(tags) ? tags : JSON.parse(tags)) : [],
      featured: featured === 'true' || featured === true,
      available: available !== 'false' && available !== false,
      image,
    });

    res.status(201).json({ success: true, data: dish });
  } catch (err) {
    if (req.file) deleteImageFile(`uploads/${req.file.filename}`);
    next(err);
  }
};

const getAllDishes = async (req, res, next) => {
  try {
    const filter = {};
    const category = String(req.query.category || '');
    if (category && ALLOWED_CATEGORIES.includes(category)) filter.category = category;
    if (req.query.featured !== undefined) filter.featured = req.query.featured === 'true';
    if (req.query.available !== undefined) filter.available = req.query.available === 'true';

    const dishes = await Dish.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: dishes.length, data: dishes });
  } catch (err) {
    next(err);
  }
};

const getDishById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid dish ID' });
    }
    const dish = await Dish.findById(req.params.id);
    if (!dish) {
      return res.status(404).json({ success: false, message: 'Dish not found' });
    }
    res.json({ success: true, data: dish });
  } catch (err) {
    next(err);
  }
};

const updateDish = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      if (req.file) deleteImageFile(`uploads/${req.file.filename}`);
      return res.status(400).json({ success: false, message: 'Invalid dish ID' });
    }
    const dish = await Dish.findById(req.params.id);
    if (!dish) {
      if (req.file) deleteImageFile(`uploads/${req.file.filename}`);
      return res.status(404).json({ success: false, message: 'Dish not found' });
    }

    const { name, description, category, price, tags, featured, available } = req.body;
    const updates = {};

    if (name !== undefined) updates.name = name;
    if (description !== undefined) updates.description = description;
    if (category !== undefined) updates.category = category;
    if (price !== undefined) updates.price = parseFloat(price);
    if (tags !== undefined) updates.tags = Array.isArray(tags) ? tags : JSON.parse(tags);
    if (featured !== undefined) updates.featured = featured === 'true' || featured === true;
    if (available !== undefined) updates.available = available !== 'false' && available !== false;

    if (req.file) {
      if (dish.image) deleteImageFile(dish.image);
      updates.image = `uploads/${req.file.filename}`;
    }

    const updated = await Dish.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    res.json({ success: true, data: updated });
  } catch (err) {
    if (req.file) deleteImageFile(`uploads/${req.file.filename}`);
    next(err);
  }
};

const deleteDish = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid dish ID' });
    }
    const dish = await Dish.findById(req.params.id);
    if (!dish) {
      return res.status(404).json({ success: false, message: 'Dish not found' });
    }

    if (dish.image) deleteImageFile(dish.image);
    await dish.deleteOne();

    res.json({ success: true, message: 'Dish deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { createDish, getAllDishes, getDishById, updateDish, deleteDish };
