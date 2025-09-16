const express = require('express');
const router = express.Router();
const employerController = require('../controllers/employerController');
const authMiddleware = require('../middleware/auth');

// Post a job
router.post('/jobs', authMiddleware, employerController.createJob);

// Get posted jobs
router.get('/jobs', authMiddleware, employerController.getPostedJobs);

// Get job applications
router.get('/jobs/:jobId/applications', authMiddleware, employerController.getJobApplications);

// Update application status
router.put('/applications/:applicationId/status', authMiddleware, employerController.updateApplicationStatus);

// Search candidates by skills and experience
router.get('/candidates/search', authMiddleware, employerController.searchCandidates);

module.exports = router;
