const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Admin login
router.post('/admin/login', authController.adminLogin);

// Baby login
router.post('/baby/login', authController.babyLogin);

module.exports = router;