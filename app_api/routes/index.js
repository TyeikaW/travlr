const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

/*
 * JWT AUTHENTICATION MIDDLEWARE
 * Protects admin-only routes (add/update/delete)
 */
function authenticateJWT(req, res, next) {
  const authHeader = req.headers['authorization']; // safer access than req.headers.authorization

  // No Authorization header
  if (!authHeader) {
    return res.status(401).json({ message: 'Missing Authorization header' });
  }

  // Expect header format: "Bearer <token>"
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({ message: 'Invalid Authorization format. Use: Bearer <token>' });
  }

  const token = parts[1];
  if (!token) {
    return res.status(401).json({ message: 'Missing token' });
  }

  // Verify token
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }

    // Attach decoded user info to request
    req.user = decoded;
    next();
  });
}

/*
 * AUTHENTICATION ROUTES
 * User registration and login
 */

// POST /api/register
router.post('/register', (req, res) => {
  // TEMP DEBUG (leave until everything works)
  console.log('✅ HIT POST /api/register');
  console.log('✅ BODY:', req.body);
  return authController.register(req, res);
});

// POST /api/login
router.post('/login', (req, res) => {
  // TEMP DEBUG (leave until everything works)
  console.log('✅ HIT POST /api/login');
  console.log('✅ BODY:', req.body);
  return authController.login(req, res);
});

/*
 * TRIP ROUTES
 * Read operations are public
 * Write operations are protected
 */

// /api/trips – list trips (public) + add trip (protected)
router
  .route('/trips')
  .get(tripsController.tripsList)
  .post(authenticateJWT, tripsController.tripsAddTrip);

// /api/trips/:tripCode – read (public), update/delete (protected)
router
  .route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)
  .put(authenticateJWT, tripsController.tripsUpdateTrip)
  .delete(authenticateJWT, tripsController.tripsDeleteTrip);

module.exports = router;
