const mongoose = require('mongoose');

const branchPlacementSchema = new mongoose.Schema({
  branch: { type: String, required: true },
  placed: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
});

const packageDistributionSchema = new mongoose.Schema({
  range: { type: String, required: true }, // e.g. "3-6 LPA"
  count: { type: Number, default: 0 },
});

const yearTrendSchema = new mongoose.Schema({
  year: { type: String, required: true },
  placed: { type: Number, default: 0 },
  highestPackage: { type: Number, default: 0 },
  averagePackage: { type: Number, default: 0 },
});

const placementStatsSchema = new mongoose.Schema(
  {
    academicYear: {
      type: String,
      required: true,
      unique: true,
      default: '2023-24',
    },
    totalStudents: { type: Number, default: 0 },
    totalPlaced: { type: Number, default: 0 },
    highestPackage: { type: Number, default: 0 }, // in LPA
    averagePackage: { type: Number, default: 0 }, // in LPA
    lowestPackage: { type: Number, default: 0 },
    companiesVisited: { type: Number, default: 0 },
    offersReceived: { type: Number, default: 0 },
    branchWise: [branchPlacementSchema],
    packageDistribution: [packageDistributionSchema],
    yearTrend: [yearTrendSchema],
    topRecruiters: [{ type: String }],
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PlacementStats', placementStatsSchema);
