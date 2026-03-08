const express = require('express');
const router = express.Router();
const { getEvents, getEvent, createEvent, updateEvent, deleteEvent } = require('../controllers/eventController');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/adminOnly');
const upload = require('../middleware/upload');

router.get('/', protect, getEvents);
router.get('/:id', protect, getEvent);
router.post('/', protect, adminOnly, upload.single('poster'), createEvent);
router.put('/:id', protect, adminOnly, upload.single('poster'), updateEvent);
router.delete('/:id', protect, adminOnly, deleteEvent);

module.exports = router;
