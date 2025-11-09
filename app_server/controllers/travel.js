// Controller for the travel page

const trips = [
  {
    code: 'T001',
    name: 'Island Escape',
    length: '7 days',
    price: '$1,499',
    image: '/images/beach.jpg',
    description: 'Relax on a private beach for seven days.'
  },
  {
    code: 'T002',
    name: 'Mountain Retreat',
    length: '5 days',
    price: '$999',
    image: '/images/mountain.jpg',
    description: 'Unplug and recharge in a peaceful mountain lodge.'
  },
  {
    code: 'T003',
    name: 'City Explorer',
    length: '3 days',
    price: '$499',
    image: '/images/city.jpg',
    description: 'Discover the culture and food of a vibrant city.'
  }
];

exports.travel = (req, res) => {
  res.render('travel', {
    title: 'Available Trips — Travlr Getaways',
    trips
  });
};
