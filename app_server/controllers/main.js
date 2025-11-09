// Controller for the main home page
exports.index = (req, res) => {
  res.render('index', { title: 'Travlr Getaways' });
};
