const express = require('express');
const router = express.Router();
const savedJobsController = require('../controllers/savedJobsController');
const authMiddleware = require('../middleware/auth');

// Save a job
router.post('/jobs/:jobId/save', authMiddleware, savedJobsController.saveJob);

// Get all saved jobs for the user
router.get('/saved-jobs', authMiddleware, savedJobsController.getSavedJobs);

// Remove a saved job
router.delete('/jobs/:jobId/save', authMiddleware, savedJobsController.removeSavedJob);

module.exports = router;
