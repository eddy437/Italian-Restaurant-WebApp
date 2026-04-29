const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(__dirname, '..', process.env.UPLOAD_PATH || 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    // Strip separators; keep extension without dot, then re-add it
    const ext = path.extname(file.originalname).toLowerCase().replace(/[^a-z0-9]/g, '');
    const base = path.basename(file.originalname, path.extname(file.originalname))
      .replace(/[^a-zA-Z0-9\-_]/g, '_')
      .slice(0, 64);
    const filename = ext ? `${Date.now()}-${base}.${ext}` : `${Date.now()}-${base}`;
    cb(null, filename);
  },
});

const fileFilter = (_req, file, cb) => {
  const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only jpg, jpeg, png, and webp images are allowed'), false);
  }
};

const limits = {
  fileSize: parseInt(process.env.MAX_FILE_SIZE, 10) || 5 * 1024 * 1024,
};

const upload = multer({ storage, fileFilter, limits });

const uploadSingle = upload.single('image');
const uploadMultiple = upload.array('images', 10);

module.exports = { uploadSingle, uploadMultiple };
