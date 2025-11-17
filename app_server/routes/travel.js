var express = require('express');
var router = express.Router();

// Load the travel controller
var ctrlTravel = require('../controllers/travel');

// Route for /travel
router.get('/', ctrlTravel.travel);

module.exports = router;
