const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

// /api/trips – all trips + create trip
router
  .route('/trips')
  .get(tripsController.tripsList)
  .post(tripsController.tripsAddTrip);

// /api/trips/:tripCode – single trip by code (read, update, delete)
router
  .route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)
  .put(tripsController.tripsUpdateTrip)
  .delete(tripsController.tripsDeleteTrip);

module.exports = router;
