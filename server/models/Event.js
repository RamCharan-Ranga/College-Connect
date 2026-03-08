const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: 2000,
    },
    date: {
      type: Date,
      required: [true, 'Event date is required'],
    },
    venue: {
      type: String,
      default: 'BVRIT Campus',
    },
    poster: {
      type: String,
      default: '',
    },
    registrationLink: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      enum: ['Placement', 'Workshop', 'Cultural', 'Technical', 'Sports', 'Other'],
      default: 'Other',
    },
    isActive: { type: Boolean, default: true },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

eventSchema.index({ date: -1 });
eventSchema.index({ category: 1 });

module.exports = mongoose.model('Event', eventSchema);
