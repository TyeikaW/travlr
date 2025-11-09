const express = require('express');
const router = express.Router();

const mainController = require('../controllers/main');
const travelController = require('../controllers/travel');

// Home page
router.get('/', mainController.index);

// Travel page
router.get('/travel', travelController.travel);

module.exports = router;
