const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const authMiddleware = require('../middleware/auth');

// Profile routes
router.get('/profile', authMiddleware, profileController.getProfile);
router.put('/profile', authMiddleware, profileController.updateProfile);

// Resume routes
router.post('/profile/resume/upload', authMiddleware, profileController.uploadResume);

// Experience routes
router.post('/profile/experience', authMiddleware, profileController.addExperience);
router.get('/profile/experience/:id', authMiddleware, profileController.getExperienceById);
router.delete('/profile/experience/:id', authMiddleware, profileController.deleteExperienceById);

module.exports = router;
