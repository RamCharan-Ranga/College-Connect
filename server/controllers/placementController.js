const PlacementStats = require('../models/PlacementStats');

// @desc    Get placement stats (latest or by year)
// @route   GET /api/placement
// @access  Private
const getStats = async (req, res, next) => {
  try {
    const { year } = req.query;
    const query = year ? { academicYear: year } : {};

    const stats = await PlacementStats.find(query)
      .sort({ academicYear: -1 })
      .populate('updatedBy', 'name');

    res.json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};

// @desc    Get latest placement stats
// @route   GET /api/placement/latest
// @access  Private
const getLatestStats = async (req, res, next) => {
  try {
    const stats = await PlacementStats.findOne()
      .sort({ academicYear: -1 })
      .populate('updatedBy', 'name');

    if (!stats) {
      return res.status(404).json({ success: false, message: 'No placement data found' });
    }

    res.json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};

// @desc    Create or update placement stats
// @route   POST /api/placement
// @access  Admin
const upsertStats = async (req, res, next) => {
  try {
    const {
      academicYear,
      totalStudents,
      totalPlaced,
      highestPackage,
      averagePackage,
      lowestPackage,
      companiesVisited,
      offersReceived,
      branchWise,
      packageDistribution,
      yearTrend,
      topRecruiters,
    } = req.body;

    const statsData = {
      academicYear,
      totalStudents,
      totalPlaced,
      highestPackage,
      averagePackage,
      lowestPackage,
      companiesVisited,
      offersReceived,
      branchWise,
      packageDistribution,
      yearTrend,
      topRecruiters,
      updatedBy: req.user._id,
    };

    const stats = await PlacementStats.findOneAndUpdate(
      { academicYear },
      statsData,
      { new: true, upsert: true, runValidators: true }
    );

    res.json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete placement stats by ID
// @route   DELETE /api/placement/:id
// @access  Admin
const deleteStats = async (req, res, next) => {
  try {
    const stats = await PlacementStats.findByIdAndDelete(req.params.id);
    if (!stats) {
      return res.status(404).json({ success: false, message: 'Stats not found' });
    }
    res.json({ success: true, message: 'Placement stats deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats, getLatestStats, upsertStats, deleteStats };
