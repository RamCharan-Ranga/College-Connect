const multer = require('multer');
const path = require('path');
const fs = require('fs');

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let folder = 'uploads/misc';
    if (file.fieldname === 'poster') folder = 'uploads/events';
    else if (file.fieldname === 'screenshots') folder = 'uploads/projects';
    else if (file.fieldname === 'file') folder = 'uploads/materials';
    else if (file.fieldname === 'avatar') folder = 'uploads/avatars';

    ensureDir(folder);
    cb(null, folder);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const imageTypes = /jpeg|jpg|png|gif|webp/;
  const docTypes = /pdf|doc|docx|ppt|pptx|xls|xlsx|txt/;

  const ext = path.extname(file.originalname).toLowerCase().replace('.', '');

  if (
    file.fieldname === 'poster' ||
    file.fieldname === 'screenshots' ||
    file.fieldname === 'avatar'
  ) {
    if (imageTypes.test(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed for this field'));
    }
  } else if (file.fieldname === 'file') {
    if (imageTypes.test(ext) || docTypes.test(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type for material'));
    }
  } else {
    cb(null, true);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
});

module.exports = upload;
