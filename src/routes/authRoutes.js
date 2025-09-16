const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Job Seeker registration
router.post('/jobseeker/register', authController.registerJobSeeker);

// Employer registration
router.post('/employer/register', authController.registerEmployer);

// Login
router.post('/login', authController.login);

module.exports = router;
