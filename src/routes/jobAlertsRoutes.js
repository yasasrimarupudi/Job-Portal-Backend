const express = require('express');
const router = express.Router();
const jobAlertsController = require('../controllers/jobAlertsController');
const authMiddleware = require('../middleware/auth');

// Create a job alert
router.post('/job-alerts', authMiddleware, jobAlertsController.createJobAlert);

// Get job alerts for the user
router.get('/job-alerts', authMiddleware, jobAlertsController.getJobAlerts);

module.exports = router;
