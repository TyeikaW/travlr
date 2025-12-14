const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const mongoose = require('mongoose');


// module.exports = mongoose.model('users', userSchema);
const User = mongoose.model('users');

passport.use(new LocalStrategy(
  {
    usernameField: 'email',   // we are using email instead of username
    passwordField: 'password' // post body field name
  },
  async (email, password, done) => {
    try {
      // Find user by email
      const user = await User.findOne({ email: email });

      // If user not found
      if (!user) {
        return done(null, false, { message: 'Incorrect email.' });
      }

      // Validate password using your userSchema method
      if (!user.validPassword(password)) {
        return done(null, false, { message: 'Incorrect password.' });
      }

      // Success
      return done(null, user);
    } catch (err) {
      return done(err);
    }
  }
));
