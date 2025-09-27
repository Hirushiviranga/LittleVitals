const Medical = require('../models/MedicalRecord');

// Get all medical records for a baby
exports.getMedicalRecords = async (req, res) => {
  try {
    const records = await Medical.find({ baby: req.params.babyId }).populate('baby');
    res.json(records);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch medical records' });
  }
};

// Add a new medical record
exports.addMedicalRecord = async (req, res) => {
  try {
    const { clinicDay, medications, vaccinations, doctorRemarks } = req.body;
    const newRecord = new Medical({
      baby: req.params.babyId,
      clinicDay,
      medications: medications ? medications.split(',').map(m => ({ name: m.trim() })) : [],
      vaccinations: vaccinations ? vaccinations.split(',').map(v => ({ name: v.trim() })) : [],
      doctorRemarks: doctorRemarks ? doctorRemarks.split('||').map(r => ({ remark: r.trim() })) : []
    });
    await newRecord.save();
    res.json(newRecord);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add medical record' });
  }
};

// Update medical record
exports.updateMedicalRecord = async (req, res) => {
  try {
    const { clinicDay, medications, vaccinations, doctorRemarks } = req.body;
    const updated = await Medical.findByIdAndUpdate(
      req.params.id,
      {
        clinicDay,
        medications: medications ? medications.split(',').map(m => ({ name: m.trim() })) : [],
        vaccinations: vaccinations ? vaccinations.split(',').map(v => ({ name: v.trim() })) : [],
        doctorRemarks: doctorRemarks ? doctorRemarks.split('||').map(r => ({ remark: r.trim() })) : []
      },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update medical record' });
  }
};

// Delete medical record
exports.deleteMedicalRecord = async (req, res) => {
  try {
    await Medical.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete medical record' });
  }
};
