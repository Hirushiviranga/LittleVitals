const ClinicalData = require('../models/ClinicalData');
const Baby = require('../models/Baby');

//  Add clinical data
exports.addClinicalData = async (req, res) => {
  try {
    const { babyId, date, weight, height } = req.body;

    if (!babyId || !weight || !height) {
      return res.status(400).json({ error: 'Required fields are missing' });
    }

    // Check if baby exists
    const baby = await Baby.findById(babyId);
    if (!baby) {
      return res.status(404).json({ error: 'Baby not found' });
    }

    const clinicalData = new ClinicalData({
      baby: babyId,
      date: date || new Date(),
      weight,
      height,
    });

    await clinicalData.save();

    res.status(201).json({
      message: 'Clinical data added successfully',
      data: clinicalData,
    });
  } catch (error) {
    console.error(error);

    if (error.code === 11000) {
      return res
        .status(400)
        .json({ error: 'Clinical data for this date already exists' });
    }

    res.status(500).json({ error: 'Internal server error' });
  }
};

//  Get clinical data for a baby
exports.getClinicalData = async (req, res) => {
  try {
    const clinicalData = await ClinicalData.find({ baby: req.params.babyId })
      .populate('baby', 'name')
      .sort({ date: -1 });

    res.json(clinicalData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

//  Get growth data for charts
exports.getGrowthData = async (req, res) => {
  try {
    const growthData = await ClinicalData.find({ baby: req.params.babyId })
      .select('date weight height bmi')
      .sort({ date: 1 });

    res.json(growthData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

//  Update clinical data
exports.updateClinicalData = async (req, res) => {
  try {
    const { weight, height } = req.body;

    if (!weight || !height) {
      return res.status(400).json({ error: 'Weight and height are required' });
    }

    // Calculate BMI
    const bmi = weight / Math.pow(height / 100, 2);

    const clinicalData = await ClinicalData.findByIdAndUpdate(
      req.params.id,
      { weight, height, bmi },
      { new: true, runValidators: true }
    ).populate('baby', 'name');

    if (!clinicalData) {
      return res.status(404).json({ error: 'Clinical data not found' });
    }

    res.json({
      message: 'Clinical data updated successfully',
      data: clinicalData,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

//  Delete clinical data
exports.deleteClinicalData = async (req, res) => {
  try {
    const clinicalData = await ClinicalData.findByIdAndDelete(req.params.id);

    if (!clinicalData) {
      return res.status(404).json({ error: 'Clinical data not found' });
    }

    res.json({ message: 'Clinical data deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

