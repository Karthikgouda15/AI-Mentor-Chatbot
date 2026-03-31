const multer = require('multer');
const path = require('path');
const fs = require('fs');

/**
 * Creates a multer disk storage engine for a given destination subfolder.
 * Designed to be modular so it can later be swapped out with cloud storage (e.g. Cloudinary).
 *
 * @param {string} subfolder - e.g. 'profiles' or 'chat'
 * @returns {multer.StorageEngine}
 */
const createDiskStorage = (subfolder) => {
  const dest = path.join(__dirname, '..', 'uploads', subfolder);

  // Ensure the directory exists at startup
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  return multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, dest),
    filename: (_req, file, cb) => {
      const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
      cb(null, uniqueName);
    },
  });
};

/**
 * Allowed MIME types for image uploads.
 */
const imageFilter = (_req, file, cb) => {
  const allowed = /jpeg|jpg|png|gif|webp/;
  const ext = allowed.test(path.extname(file.originalname).toLowerCase());
  const mime = allowed.test(file.mimetype);
  if (ext && mime) return cb(null, true);
  cb(new Error('Only image files (jpeg, jpg, png, gif, webp) are allowed.'));
};

/**
 * Allowed MIME types for general file uploads in chat.
 */
const fileFilter = (_req, file, cb) => {
  const blocked = /exe|bat|sh|cmd/;
  if (blocked.test(path.extname(file.originalname).toLowerCase())) {
    return cb(new Error('This file type is not permitted.'));
  }
  cb(null, true);
};

// Profile avatar uploader — images only, max 5 MB
const profileUploader = multer({
  storage: createDiskStorage('profiles'),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: imageFilter,
});

// Chat attachment uploader — any safe file, max 15 MB
const chatUploader = multer({
  storage: createDiskStorage('chat'),
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter: fileFilter,
});

module.exports = { profileUploader, chatUploader };
