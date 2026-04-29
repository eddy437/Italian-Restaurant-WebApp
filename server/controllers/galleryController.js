const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Gallery = require('../models/Gallery');

const deleteImageFile = (imagePath) => {
  if (!imagePath) return;
  const filename = path.basename(imagePath);
  if (!filename || filename === '.') return;
  const resolved = path.join(__dirname, '..', 'uploads', filename);
  if (fs.existsSync(resolved)) {
    fs.unlink(resolved, (err) => {
      if (err) console.error(`Failed to delete gallery image: ${err.message}`);
    });
  }
};

const uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No image file provided' });
    }

    const { title, category } = req.body;
    const image = `uploads/${req.file.filename}`;

    const entry = await Gallery.create({
      image,
      title: title || '',
      category: category || 'general',
    });

    res.status(201).json({ success: true, data: entry });
  } catch (err) {
    if (req.file) deleteImageFile(`uploads/${req.file.filename}`);
    next(err);
  }
};

const getAllImages = async (req, res, next) => {
  try {
    const images = await Gallery.find().sort({ createdAt: -1 });
    res.json({ success: true, count: images.length, data: images });
  } catch (err) {
    next(err);
  }
};

const deleteImage = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid image ID' });
    }
    const entry = await Gallery.findById(req.params.id);
    if (!entry) {
      return res.status(404).json({ success: false, message: 'Image not found' });
    }

    deleteImageFile(entry.image);
    await entry.deleteOne();

    res.json({ success: true, message: 'Image deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { uploadImage, getAllImages, deleteImage };
