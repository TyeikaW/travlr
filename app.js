// Load environment variables (JWT_SECRET, etc.)
require('dotenv').config();

// Load core modules
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var hbs = require('hbs');

// ✅ CONNECT TO MONGODB FIRST (registers schemas)
require('./app_api/models/db');

// Passport (auth) — MUST load AFTER models
var passport = require('passport');
require('./app_api/config/passport');

// Load MVC and API routes
var indexRouter = require('./app_server/routes/index');
var travelRouter = require('./app_server/routes/travel');
var apiRouter = require('./app_api/routes');

var app = express();

// View Engine Setup (Handlebars)
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// Register Handlebars partials and helpers
hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));
hbs.registerHelper('year', () => new Date().getFullYear());

// Middleware Setup
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Static files (CSS, images, client JS)
app.use(express.static(path.join(__dirname, 'public')));

// Initialize passport AFTER static middleware
app.use(passport.initialize());

// 🔐 CORS for Angular admin (http://localhost:4200 → http://localhost:3000/api)
app.use('/api', (req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:4200');

  // IMPORTANT: include Authorization for JWT Bearer tokens
  res.header(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept, Authorization'
  );

  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  next();
});

// Routes
app.use('/', indexRouter);
app.use('/travel', travelRouter);
app.use('/api', apiRouter);

// UnauthorizedError handler (required by Module 7 guide)
app.use((err, req, res, next) => {
  if (err.name === 'UnauthorizedError') {
    res.status(401).json({
      message: err.name + ': ' + err.message
    });
  } else {
    next(err);
  }
});

// Catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// Error handler
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
