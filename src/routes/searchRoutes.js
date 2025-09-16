const express = require('express');
const router = express.Router();
const searchController = require('../controllers/searchController');
const authMiddleware = require('../middleware/auth');

// Search candidates (employer)
router.get('/employer/candidates/search', authMiddleware, searchController.searchCandidates);

module.exports = router;
