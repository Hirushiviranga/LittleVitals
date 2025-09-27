const express = require('express');
const router = express.Router();
const medicalController = require('../controllers/medicalrecordcontroller');

// CRUD routes
router.get('/babies/:babyId/medical', medicalController.getMedicalRecords);
router.post('/babies/:babyId/medical', medicalController.addMedicalRecord);
router.put('/medical/:id', medicalController.updateMedicalRecord);
router.delete('/medical/:id', medicalController.deleteMedicalRecord);

module.exports = router;

