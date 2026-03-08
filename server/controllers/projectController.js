const Project = require('../models/Project');

// @desc    Get all projects with search and filter
// @route   GET /api/projects
// @access  Private
const getProjects = async (req, res, next) => {
  try {
    const { search, branch, tech, page = 1, limit = 9 } = req.query;
    const query = {};

    if (search) {
      query.$text = { $search: search };
    }
    if (branch && branch !== 'All') query.branch = branch;
    if (tech) {
      query.techStack = { $in: [new RegExp(tech, 'i')] };
    }

    const total = await Project.countDocuments(query);
    const projects = await Project.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .populate('uploadedBy', 'name email');

    res.json({
      success: true,
      data: projects,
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

// @desc    Get single project
// @route   GET /api/projects/:id
// @access  Private
const getProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id).populate('uploadedBy', 'name email branch year');
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

// @desc    Create project
// @route   POST /api/projects
// @access  Private (students)
const createProject = async (req, res, next) => {
  try {
    const { title, description, githubLink, demoLink, techStack, studentName, branch, year } = req.body;

    const screenshots = req.files ? req.files.map((f) => `/${f.path.replace(/\\/g, '/')}`) : [];

    const parsedTech = Array.isArray(techStack) ? techStack : techStack?.split(',').map((t) => t.trim()).filter(Boolean) || [];

    const project = await Project.create({
      title,
      description,
      githubLink,
      demoLink,
      techStack: parsedTech,
      screenshots,
      studentName: studentName || req.user.name,
      branch: branch || req.user.branch,
      year: year || req.user.year,
      uploadedBy: req.user._id,
    });

    res.status(201).json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

// @desc    Update project (own project or admin)
// @route   PUT /api/projects/:id
// @access  Private
const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    if (project.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to update this project' });
    }

    const updates = { ...req.body };
    if (updates.techStack && typeof updates.techStack === 'string') {
      updates.techStack = updates.techStack.split(',').map((t) => t.trim()).filter(Boolean);
    }

    const updated = await Project.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    res.json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private (owner or admin)
const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    if (project.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this project' });
    }

    await Project.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Project deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProjects, getProject, createProject, updateProject, deleteProject };
