const express = require('express');
const router = express.Router();
const countryController = require('../controllers/countryController');

// Route for getting country info by code
router.get('/', countryController.getCountryByCode);

module.exports = router;
