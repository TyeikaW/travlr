// app_api/controllers/trips.js
const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// GET /api/trips – return all trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find({}).exec(); // Mongoose FIND
    return res.status(200).json(trips);
  } catch (err) {
    console.error('Error fetching trips list:', err);
    return res
      .status(500)
      .json({ message: 'Error fetching trips list', error: err.message });
  }
};

// GET /api/trips/:tripCode – return a single trip by code
const tripsFindByCode = async (req, res) => {
  const tripCode = req.params.tripCode;

  if (!tripCode) {
    return res
      .status(400)
      .json({ message: 'Trip code parameter (tripCode) is required' });
  }

  try {
    const trip = await Trip.findOne({ code: tripCode }).exec(); // Mongoose FIND

    if (!trip) {
      return res
        .status(404)
        .json({ message: `Trip with code ${tripCode} not found` });
    }

    return res.status(200).json(trip);
  } catch (err) {
    console.error('Error fetching trip by code:', err);
    return res
      .status(500)
      .json({ message: 'Error fetching trip', error: err.message });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode
};
