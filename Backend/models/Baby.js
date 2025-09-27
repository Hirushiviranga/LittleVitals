const mongoose = require('mongoose');


const babySchema = new mongoose.Schema({
  name: { type: String, required: true },
  indexNumber: { type: String, required: true, unique: true }, // unique indexNumber
  motherName: { type: String },
  fatherName: { type: String },
  dob: { type: Date, required: true },
  gender: { type: String, enum: ['Male', 'Female'], default: 'Male' },
  birthWeight: { type: Number },
  birthHeight: { type: Number },
  mobileNumber: { type: String },
  email: { type: String, sparse: true }, // optional, unique only if provided
  password: { type: String, required: true }
}, { timestamps: true });


// Virtual for age
babySchema.virtual('age').get(function() {
  const today = new Date();
  const birthDate = new Date(this.dob);
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
  return age;
});

module.exports = mongoose.model('Baby', babySchema);

