const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: 150,
    },
    subject: {
      type: String,
      required: [true, 'Subject is required'],
      trim: true,
    },
    branch: {
      type: String,
      enum: ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'IT', 'AIDS', 'AIML', 'All'],
      required: true,
    },
    semester: {
      type: Number,
      min: 1,
      max: 8,
      required: true,
    },
    type: {
      type: String,
      enum: ['Notes', 'Question Paper', 'Lab Manual', 'Reference Book', 'Assignment', 'Other'],
      default: 'Notes',
    },
    fileUrl: {
      type: String,
      required: [true, 'File is required'],
    },
    fileName: {
      type: String,
      default: '',
    },
    fileSize: {
      type: Number,
      default: 0,
    },
    downloads: { type: Number, default: 0 },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

materialSchema.index({ branch: 1, semester: 1 });
materialSchema.index({ subject: 1 });
materialSchema.index({ title: 'text', subject: 'text' });

module.exports = mongoose.model('Material', materialSchema);
