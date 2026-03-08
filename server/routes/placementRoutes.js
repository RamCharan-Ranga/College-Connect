const express = require('express');
const router = express.Router();
const { getStats, getLatestStats, upsertStats, deleteStats } = require('../controllers/placementController');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/adminOnly');

router.get('/', protect, getStats);
router.get('/latest', protect, getLatestStats);
router.post('/', protect, adminOnly, upsertStats);
router.delete('/:id', protect, adminOnly, deleteStats);

module.exports = router;
