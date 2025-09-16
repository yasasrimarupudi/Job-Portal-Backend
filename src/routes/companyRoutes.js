const express = require('express');
const router = express.Router();
const companyController = require('../controllers/companyController');
const authMiddleware = require('../middleware/auth');

// Get company info by ID
router.get('/companies/:companyId', companyController.getCompanyById);

// Post a review for a company
router.post('/companies/:companyId/reviews', authMiddleware, companyController.addReview);

module.exports = router;
