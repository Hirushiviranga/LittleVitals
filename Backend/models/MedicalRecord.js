const mongoose = require('mongoose');

const medicalRecordSchema = new mongoose.Schema({
  baby: { type: mongoose.Schema.Types.ObjectId, ref: 'Baby', required: true },
  clinicDay: { type: Date, default: Date.now },
  medications: [{ name: String }],
  vaccinations: [{ name: String }],
  doctorRemarks: [{ remark: String }]
}, { timestamps: true });

module.exports = mongoose.model('Medical', medicalRecordSchema); 
