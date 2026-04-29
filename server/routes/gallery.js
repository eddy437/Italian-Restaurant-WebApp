const express = require('express');
const router = express.Router();
const { uploadImage, getAllImages, deleteImage } = require('../controllers/galleryController');
const { protect } = require('../middleware/auth');
const { uploadSingle } = require('../middleware/upload');

router.post('/', protect, uploadSingle, uploadImage);
router.get('/', getAllImages);
router.delete('/:id', protect, deleteImage);

module.exports = router;
