const Baby = require('../models/Baby');
const ClinicalData = require('../models/ClinicalData');
const MedicalRecord = require('../models/MedicalRecord');
const MealRecord = require('../models/mealrecord');


// ------------------------------
// Add a new baby
// ------------------------------
exports.addBaby = async (req, res) => {
  try {
    console.log('Incoming baby data:', req.body);

    const {
      name,
      indexNumber,
      motherName,
      fatherName,
      dob,
      gender,
      birthWeight,
      birthHeight,
      mobileNumber,
      email,
      password
    } = req.body;

    if (!name || !dob || !indexNumber || !password) {
      return res.status(400).json({ error: 'Required fields are missing' });
    }

    const existingBaby = await Baby.findOne({ indexNumber });
    if (existingBaby) {
      return res.status(400).json({ error: 'Index number already exists' });
    }

    const baby = new Baby({
      name,
      indexNumber,
      motherName,
      fatherName,
      dob: new Date(dob),
      gender,
      birthWeight: birthWeight ? Number(birthWeight) : undefined,
      birthHeight: birthHeight ? Number(birthHeight) : undefined,
      mobileNumber,
      email: email || null,
      password
    });

    await baby.save();

    const { password: _, ...babyData } = baby.toObject();
    res.status(201).json({ message: 'Baby added successfully', baby: babyData });

  } catch (error) {
    console.error('Error in addBaby:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
};

// ------------------------------
// Get all babies
// ------------------------------
exports.getAllBabies = async (req, res) => {
  try {
    const babies = await Baby.find().select('-password').sort({ name: 1 });
    res.json(babies);
  } catch (error) {
    console.error('Error in getAllBabies:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// ------------------------------
// Get baby by ID
// ------------------------------
exports.getBabyById = async (req, res) => {
  try {
    const baby = await Baby.findById(req.params.id).select('-password');
    if (!baby) return res.status(404).json({ error: 'Baby not found' });
    res.json(baby);
  } catch (error) {
    console.error('Error in getBabyById:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// ------------------------------
// Update baby
// ------------------------------
exports.updateBaby = async (req, res) => {
  try {
    const updatedFields = req.body;

    if (updatedFields.indexNumber) {
      const existingBaby = await Baby.findOne({
        indexNumber: updatedFields.indexNumber,
        _id: { $ne: req.params.id }
      });
      if (existingBaby) {
        return res.status(400).json({ error: 'Index number already exists' });
      }
    }

    if (updatedFields.dob) updatedFields.dob = new Date(updatedFields.dob);
    if (updatedFields.birthWeight) updatedFields.birthWeight = Number(updatedFields.birthWeight);
    if (updatedFields.birthHeight) updatedFields.birthHeight = Number(updatedFields.birthHeight);

    const baby = await Baby.findByIdAndUpdate(req.params.id, updatedFields, {
      new: true,
      runValidators: true
    }).select('-password');

    if (!baby) return res.status(404).json({ error: 'Baby not found' });

    res.json({ message: 'Baby updated successfully', baby });
  } catch (error) {
    console.error('Error in updateBaby:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// ------------------------------
// Delete baby
// ------------------------------
exports.deleteBaby = async (req, res) => {
  try {
    const baby = await Baby.findByIdAndDelete(req.params.id);
    if (!baby) return res.status(404).json({ error: 'Baby not found' });

    await ClinicalData.deleteMany({ baby: req.params.id });
    await MedicalRecord.deleteMany({ baby: req.params.id });
    await MealRecord.deleteMany({ baby: req.params.id });

    res.json({ message: 'Baby deleted successfully' });
  } catch (error) {
    console.error('Error in deleteBaby:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Baby Sign In
exports.signIn = async (req, res) => {
  try {
    const { indexNumber, password } = req.body;

    if (!indexNumber || !password) {
      return res.status(400).json({ message: "Index number and password are required" });
    }

    const baby = await Baby.findOne({ indexNumber });

    if (!baby) {
      return res.status(400).json({ message: "Invalid index number or password" });
    }

    if (password !== baby.password) {
      return res.status(400).json({ message: "Invalid index number or password" });
    }

    //  Send a cleaner response
    res.status(200).json({
      message: "Sign in successful",
      babyId: baby._id,
      name: baby.name,
      indexNumber: baby.indexNumber
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
