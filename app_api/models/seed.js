const fs = require('fs');
const path = require('path');

// Initialize the database connection
const mongoose = require('./db');
const Trip = require('./travlr');

// Build path to the trips.json file
const tripsFilePath = path.join(__dirname, '..', '..', 'data', 'trips.json');

// Read and parse the JSON file
const tripsData = JSON.parse(fs.readFileSync(tripsFilePath, 'utf8'));

const seedTrips = async () => {
  try {
    console.log('Removing existing trips from database...');
    await Trip.deleteMany({});

    console.log(`Inserting ${tripsData.length} trips from trips.json...`);
    await Trip.insertMany(tripsData);

    console.log('Seeding complete.');
  } catch (err) {
    console.error('Error seeding trips collection:', err);
  } finally {
    // Close connection when done
    mongoose.connection.close();
  }
};

seedTrips();
