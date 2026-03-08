const express = require('express');
const router = express.Router();
const { getMaterials, getMaterial, createMaterial, deleteMaterial, trackDownload } = require('../controllers/materialController');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/adminOnly');
const upload = require('../middleware/upload');

router.get('/', protect, getMaterials);
router.get('/:id', protect, getMaterial);
router.post('/', protect, adminOnly, upload.single('file'), createMaterial);
router.delete('/:id', protect, adminOnly, deleteMaterial);
router.post('/:id/download', protect, trackDownload);

module.exports = router;
