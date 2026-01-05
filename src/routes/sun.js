const express = require('express');
const router = express.Router();
const sunController = require('../controllers/sunController');

router.get('/', sunController.getSunInfo);

module.exports = router;
