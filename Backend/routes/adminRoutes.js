const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// Initialize admin (run once)
router.post('/init', adminController.initAdmin);

// Admin login
router.post('/login', adminController.loginAdmin);

// Get all admins (optional)
router.get('/', adminController.getAllAdmins);

module.exports = router;
