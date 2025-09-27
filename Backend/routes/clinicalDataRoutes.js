const express = require('express');
const router = express.Router();
const clinicalDataController = require('../controllers/clinicalDataController');

// Add clinical data
router.post('/', clinicalDataController.addClinicalData);

// Get clinical data for a baby
router.get('/:babyId', clinicalDataController.getClinicalData);

// Get growth data for charts
router.get('/:babyId/growth', clinicalDataController.getGrowthData);

// Update clinical data
router.put('/:id', clinicalDataController.updateClinicalData);

// Delete clinical data
router.delete('/:id', clinicalDataController.deleteClinicalData);

module.exports = router;

