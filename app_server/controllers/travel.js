
// Endpoint for the trips API
const tripsEndpoint = 'http://localhost:3000/api/trips';

// Options for the fetch call
const options = {
  method: 'GET',
  headers: {
    'Accept': 'application/json'
  }
};

// Async controller that calls the API and renders the travel view
exports.travel = async (req, res) => {
  try {
    // Call the REST API to retrieve all trips from MongoDB
    const response = await fetch(tripsEndpoint, options);

    // If the API did not return a success status, treat it as an error
    if (!response.ok) {
      throw new Error(`API responded with status ${response.status}`);
    }

    // Parse the JSON body from the API response
    const trips = await response.json();

    // Render the Handlebars template with the trips from the API
    res.render('travel', {
      title: 'Available Trips — Travlr Getaways',
      trips: trips
    });
  } catch (err) {
    // Log the error and return a 500 response if something goes wrong
    console.error('Error loading trips from API:', err);
    res
      .status(500)
      .send(`Error loading trips from API: ${err.message}`);
  }
};
