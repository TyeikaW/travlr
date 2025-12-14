const mongoose = require('mongoose');
const readLine = require('readline');

// Use DB_HOST if set, otherwise default to localhost
const host = process.env.DB_HOST || '127.0.0.1';
const dbURI = `mongodb://${host}/travlr`;

// Connect to MongoDB with a slight delay
const connect = () => {
  setTimeout(() => {
    mongoose.connect(dbURI, {
      // connection options could go here if needed
    });
  }, 1000);
};

// Log connection events
mongoose.connection.on('connected', () => {
  console.log(`Mongoose connected to ${dbURI}`);
});

mongoose.connection.on('error', err => {
  console.log('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});

// Windows-specific workaround to handle Ctrl+C cleanly
if (process.platform === 'win32') {
  const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  rl.on('SIGINT', () => {
    process.emit('SIGINT');
  });
}

// Graceful shutdown helper
const gracefulShutdown = (msg) => {
  mongoose.connection.close(() => {
    console.log(`Mongoose disconnected through ${msg}`);
  });
};

// Nodemon restart
process.once('SIGUSR2', () => {
  gracefulShutdown('nodemon restart');
  process.kill(process.pid, 'SIGUSR2');
});

// App termination (Ctrl+C)
process.on('SIGINT', () => {
  gracefulShutdown('app termination');
  process.exit(0);
});

// Container or host shutdown
process.on('SIGTERM', () => {
  gracefulShutdown('app shutdown');
  process.exit(0);
});

// Make the initial connection
connect();

// Register Mongoose schemas/models
require('./travlr'); // Trip schema
require('./user');   // User schema (Module 7 auth)

module.exports = mongoose;
