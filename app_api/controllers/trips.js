
const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// GET /api/trips – return all trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find({}).exec();
    return res.status(200).json(trips);
  } catch (err) {
    console.error('Error fetching trips list:', err);
    return res
      .status(500)
      .json({ message: 'Error fetching trips list', error: err.message });
  }
};

// GET /api/trips/:tripCode – return one trip (as array) by code
const tripsFindByCode = async (req, res) => {
  const tripCode = req.params.tripCode;

  if (!tripCode) {
    return res
      .status(400)
      .json({ message: 'Trip code parameter (tripCode) is required' });
  }

  try {
    const trip = await Trip.find({ code: tripCode }).exec();

    if (!trip || trip.length === 0) {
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

// POST /api/trips – create a new trip
const tripsAddTrip = async (req, res) => {
  try {
    const trip = await Trip.create(req.body);
    return res.status(201).json(trip);
  } catch (err) {
    console.error('Error creating trip:', err);
    return res
      .status(400)
      .json({ message: 'Error creating trip', error: err.message });
  }
};

// PUT /api/trips/:tripCode – update an existing trip
const tripsUpdateTrip = async (req, res) => {
  const tripCode = req.params.tripCode;

  if (!tripCode) {
    return res
      .status(400)
      .json({ message: 'Trip code parameter (tripCode) is required' });
  }

  try {
    const updatedTrip = await Trip.findOneAndUpdate(
      { code: tripCode },
      req.body,
      { new: true }
    ).exec();

    if (!updatedTrip) {
      return res
        .status(404)
        .json({ message: `Trip with code ${tripCode} not found` });
    }

    return res.status(201).json(updatedTrip);
  } catch (err) {
    console.error('Error updating trip:', err);
    return res
      .status(400)
      .json({ message: 'Error updating trip', error: err.message });
  }
};

// DELETE /api/trips/:tripCode – delete a trip
const tripsDeleteTrip = async (req, res) => {
  const tripCode = req.params.tripCode;

  if (!tripCode) {
    return res
      .status(400)
      .json({ message: 'Trip code parameter (tripCode) is required' });
  }

  try {
    const deletedTrip = await Trip.findOneAndDelete({ code: tripCode }).exec();

    if (!deletedTrip) {
      return res
        .status(404)
        .json({ message: `Trip with code ${tripCode} not found` });
    }

    // 204 No Content – successful delete, no body
    return res.status(204).json(null);
  } catch (err) {
    console.error('Error deleting trip:', err);
    return res
      .status(400)
      .json({ message: 'Error deleting trip', error: err.message });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};
