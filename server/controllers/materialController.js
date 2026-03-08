const Material = require('../models/Material');
const path = require('path');

// @desc    Get all materials with filters
// @route   GET /api/materials
// @access  Private
const getMaterials = async (req, res, next) => {
  try {
    const { search, branch, semester, type, subject, page = 1, limit = 12 } = req.query;
    const query = {};

    if (branch && branch !== 'All') query.branch = branch;
    if (semester) query.semester = parseInt(semester);
    if (type && type !== 'All') query.type = type;
    if (subject) query.subject = new RegExp(subject, 'i');
    if (search) {
      query.$or = [
        { title: new RegExp(search, 'i') },
        { subject: new RegExp(search, 'i') },
      ];
    }

    const total = await Material.countDocuments(query);
    const materials = await Material.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .populate('uploadedBy', 'name');

    res.json({
      success: true,
      data: materials,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single material
// @route   GET /api/materials/:id
// @access  Private
const getMaterial = async (req, res, next) => {
  try {
    const material = await Material.findById(req.params.id).populate('uploadedBy', 'name');
    if (!material) {
      return res.status(404).json({ success: false, message: 'Material not found' });
    }
    res.json({ success: true, data: material });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload study material (admin only)
// @route   POST /api/materials
// @access  Admin
const createMaterial = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a file' });
    }

    const { title, subject, branch, semester, type } = req.body;

    const material = await Material.create({
      title,
      subject,
      branch,
      semester: parseInt(semester),
      type: type || 'Notes',
      fileUrl: `/${req.file.path.replace(/\\/g, '/')}`,
      fileName: req.file.originalname,
      fileSize: req.file.size,
      uploadedBy: req.user._id,
    });

    res.status(201).json({ success: true, data: material });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete material
// @route   DELETE /api/materials/:id
// @access  Admin
const deleteMaterial = async (req, res, next) => {
  try {
    const material = await Material.findByIdAndDelete(req.params.id);
    if (!material) {
      return res.status(404).json({ success: false, message: 'Material not found' });
    }
    res.json({ success: true, message: 'Material deleted' });
  } catch (error) {
    next(error);
  }
};

// @desc    Track download count
// @route   POST /api/materials/:id/download
// @access  Private
const trackDownload = async (req, res, next) => {
  try {
    await Material.findByIdAndUpdate(req.params.id, { $inc: { downloads: 1 } });
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMaterials, getMaterial, createMaterial, deleteMaterial, trackDownload };
