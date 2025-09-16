// src/routes/jobRoutes.js
const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');
const authMiddleware = require('../middleware/auth');

// Search jobs
router.get('/search', jobController.searchJobs);

// Get job details
router.get('/:jobId', jobController.getJobDetails);

module.exports = router;
