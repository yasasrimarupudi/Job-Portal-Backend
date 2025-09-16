const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const authMiddleware = require('../middleware/auth');

// Apply for job
router.post('/jobs/:jobId/apply', authMiddleware, applicationController.applyJob);

// Get my applications
router.get('/applications', authMiddleware, applicationController.getMyApplications);

module.exports = router;
