const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const authMiddleware = require('../middleware/auth');

// Profile analytics
router.get('/analytics/profile-views', authMiddleware, analyticsController.getProfileViews);

// Job analytics
router.get('/employer/analytics/job/:jobId', authMiddleware, analyticsController.getJobAnalytics);

module.exports = router;
