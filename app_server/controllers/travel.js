// Controller for the travel page (Module Three – dynamic JSON version)

var fs = require('fs');

// Read trips.json from the /data folder
var trips = JSON.parse(
  fs.readFileSync('./data/trips.json', 'utf8')
);

exports.travel = (req, res) => {
  res.render('travel', {
    title: 'Available Trips — Travlr Getaways',
    trips: trips
  });
};
