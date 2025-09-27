const express = require('express');
const router = express.Router();
const babyController = require('../controllers/babyController');

//  Signin 
router.post('/signin', babyController.signIn);

// CRUD routes for babies
router.get('/', babyController.getAllBabies);
router.post('/', babyController.addBaby);
router.put('/:id', babyController.updateBaby);
router.delete('/:id', babyController.deleteBaby);
router.get('/:id', babyController.getBabyById);

module.exports = router;
