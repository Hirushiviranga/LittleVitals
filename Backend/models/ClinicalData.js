const mongoose = require('mongoose');

const clinicalDataSchema = new mongoose.Schema({
  baby: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Baby',
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  weight: {
    type: Number,
    required: true
  },
  height: {
    type: Number,
    required: true
  },
  bmi: {
    type: Number,
    required: false
  }
}, {
  timestamps: true
});

// Calculate BMI before saving
clinicalDataSchema.pre('save', function(next) {
  if (this.isModified('weight') || this.isModified('height')) {
    // BMI = weight (kg) / (height (m))^2
    this.bmi = this.weight / Math.pow(this.height / 100, 2);
  }
  next();
});

// Compound index to ensure one record per baby per day
clinicalDataSchema.index({ baby: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('ClinicalData', clinicalDataSchema);